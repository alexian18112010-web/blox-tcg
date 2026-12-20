/* Blox TCG — serveur local : comptes, boosters, boutique et duels en ligne.
   Lance-le avec : bun tcg/server.js
   Il sert le jeu sur http://127.0.0.1:8124/tcg/ et l'API sur /api/*. */

import path from "node:path";
import fs from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const TCGEngine = require("./engine.js");
const { TCG_CARDS, TCG_ADMIN_CARDS, TCG_BY_ID, TCG_RARITIES, TCG_VARIANTS, TCG_CARD_PRICE, TCG_SERIES } = require("./data.js");

const ROOT = path.resolve(import.meta.dir);
const INDEX_FILE = path.join(ROOT, "index.html");
const DATA_DIR = path.join(ROOT, ".data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const SESSIONS_FILE = path.join(DATA_DIR, "sessions.json");
const BACKUP_DIR = path.join(DATA_DIR, "backups");
const BACKUP_KEEP = 72;
const ADMIN_LOG_KEEP = 500;
const ADMIN_LOG_VIEW = 100;
const PORT = Number(process.env.PORT) || 8124;
const HOST = process.env.HOST || "127.0.0.1";

fs.mkdirSync(DATA_DIR, { recursive: true });

/* Version de la page : le numéro « ?v= » d'index.html. Les clients déjà
   ouverts la comparent à la leur pour afficher « Nouvelle version » et
   actualiser la page après chaque mise à jour. */
const versionCache = { mtime: -1, version: "" };
function appVersion() {
  try {
    const stat = fs.statSync(INDEX_FILE);
    if (stat.mtimeMs !== versionCache.mtime) {
      const html = fs.readFileSync(INDEX_FILE, "utf8");
      const match = html.match(/app\.js\?v=(\d+)/) || html.match(/\?v=(\d+)/);
      versionCache.mtime = stat.mtimeMs;
      versionCache.version = match ? match[1] : "";
    }
  } catch (error) {
    /* fichier illisible : on garde la dernière version connue */
  }
  return versionCache.version;
}

const STARTER_CARDS = [
  "adopt-me",
  "epic-minigames",
  "jailbreak",
  "pet-simulator-99",
  "natural-disaster",
  "rainbow-friends"
];
const STARTER_TEAM = ["adopt-me", "jailbreak", "rainbow-friends"];
const START_COINS = 350;

function copiesOf(account, id) {
  const bag = account && account.copies ? account.copies[id] : null;
  return bag && typeof bag === "object" ? bag : {};
}

function versionCount(account, id, variant) {
  return Number(copiesOf(account, id)[variant || "base"]) || 0;
}

function bestVersion(account, id) {
  const bag = copiesOf(account, id);
  let best = "";
  let rank = 0;
  Object.keys(bag).forEach((key) => {
    if (!(Number(bag[key]) > 0)) return;
    const value = key === "base" ? 0 : (TCG_VARIANTS[key] && TCG_VARIANTS[key].rank) || 0;
    if (value > rank) {
      rank = value;
      best = key;
    }
  });
  if (!best && Number(bag.base) > 0) best = "base";
  return best;
}

function activeVersion(account, id) {
  const wanted = account && account.active ? account.active[id] : "";
  if (wanted && versionCount(account, id, wanted) > 0) return wanted;
  return bestVersion(account, id);
}

function activeMap(account) {
  const map = {};
  for (const id of account.owned || []) map[id] = activeVersion(account, id);
  return map;
}

function sellPrice(card, variant) {
  const base = TCG_CARD_PRICE[card.rarity] || 5;
  const meta = variant && TCG_VARIANTS[variant];
  const factor = (meta && meta.sell) || 1;
  return Math.max(5, Math.round((base * factor) / 5) * 5);
}

function cardWithVariant(account, id) {
  const card = TCG_BY_ID[id];
  if (!card) return null;
  const variant = account ? activeVersion(account, id) : "";
  if (!variant || variant === "base" || !TCG_VARIANTS[variant]) return card;
  return Object.assign({}, card, { variant, bonus: TCG_VARIANTS[variant].bonus || null });
}

const RARITY_ORDER = { commune: 1, rare: 2, epique: 3, legendaire: 4, mythique: 5, promo: 6, admin: 7 };

/* ---------------- titres de profil ---------------- */

/* Cartes publiques d'un compte : les cartes Admin restent hors classement,
   hors totaux et hors profils publics. */
function cardsOf(account) {
  return (Array.isArray(account.owned) ? account.owned : []).filter((id) => TCG_BY_ID[id] && !TCG_BY_ID[id].adminOnly);
}

function rarityCount(account, rarity) {
  return cardsOf(account).filter((id) => TCG_BY_ID[id] && TCG_BY_ID[id].rarity === rarity).length;
}

function mythicCount(account) {
  return rarityCount(account, "mythique");
}

function seriesCount(account, seriesId) {
  return cardsOf(account).filter((id) => TCG_BY_ID[id] && (TCG_BY_ID[id].series || 1) === seriesId).length;
}

const SERIES_TOTAL = TCG_SERIES[1].total + TCG_SERIES[2].total;

const PROMO_TOTAL = TCG_CARDS.filter((card) => card.rarity === "promo").length;
const STAFF_HOW = "Réservé au staff";
const ADMIN_BEAT_TITLE = "tombeur-kaboubois";
const ROIFURET_BEAT_TITLE = "tombeur-roifuret";
/* Compte roifuret : identifié par son identifiant stable, le pseudo peut changer. */
const ROIFURET_ACCOUNT_ID = "b28b0f06-782a-49a2-a8e6-3f01335abe4b";

const TITLES = [
  /* progression de base */
  { id: "rookie", name: "Nouveau joueur", how: "Crée ton compte", test: () => true },
  { id: "collectionneur", name: "Collectionneur", how: "Possède 50 cartes", test: (a) => cardsOf(a).length >= 50 },
  { id: "duelliste", name: "Duelliste", how: "Gagne 10 duels", test: (a) => (Number(a.pvpWins) || 0) >= 10 },
  { id: "gladiateur", name: "Gladiateur", how: "Gagne 25 duels", test: (a) => (Number(a.pvpWins) || 0) >= 25 },
  { id: "veteran", name: "Vétéran", how: "Gagne 50 combats solo", test: (a) => (Number(a.wins) || 0) >= 50 },
  { id: "mytho", name: "Chasseur de mythes", how: "Possède 5 cartes mythiques", test: (a) => mythicCount(a) >= 5 },
  { id: "banquier", name: "Banquier", how: "Garde 2 000 tix", test: (a) => (Number(a.coins) || 0) >= 2000 },
  { id: "fidele", name: "Fidèle", how: "Ouvre 30 boosters", test: (a) => (Number(a.packsOpened) || 0) >= 30 },

  /* collection */
  { id: "curieux", name: "Curieux", how: "Possède 10 cartes", test: (a) => cardsOf(a).length >= 10 },
  { id: "explorateur", name: "Explorateur", how: "Possède 25 cartes", test: (a) => cardsOf(a).length >= 25 },
  { id: "archiviste", name: "Archiviste", how: "Possède 75 cartes", test: (a) => cardsOf(a).length >= 75 },
  { id: "centurion", name: "Centurion", how: "Possède 100 cartes", test: (a) => cardsOf(a).length >= 100 },
  { id: "quasi-complet", name: "Quasi complet", how: "Possède 120 cartes", test: (a) => cardsOf(a).length >= 120 },
  { id: "chasseur-rares", name: "Chasseur de rares", how: "Possède 20 cartes rares", test: (a) => rarityCount(a, "rare") >= 20 },
  { id: "collectionneur-epique", name: "Collectionneur épique", how: "Possède 10 cartes épiques", test: (a) => rarityCount(a, "epique") >= 10 },
  { id: "chasseur-legendes", name: "Chasseur de légendes", how: "Possède 10 cartes légendaires", test: (a) => rarityCount(a, "legendaire") >= 10 },
  { id: "tueur-mythes", name: "Tueur de mythes", how: "Possède 1 carte mythique", test: (a) => mythicCount(a) >= 1 },
  { id: "titan", name: "Titan", how: "Possède 10 cartes mythiques", test: (a) => mythicCount(a) >= 10 },

  /* séries : un seul grand titre pour les deux séries complètes */
  {
    id: "legende-series",
    name: "Légende des séries",
    how: "Possède toutes les cartes des Séries 1 et 2 (" + TCG_SERIES[1].total + " + " + TCG_SERIES[2].total + ")",
    count: (a) => Math.min(seriesCount(a, 1), TCG_SERIES[1].total) + Math.min(seriesCount(a, 2), TCG_SERIES[2].total),
    target: SERIES_TOTAL,
    special: true
  },
  { id: "promos-og", name: "Gardien des promos", how: "Possède les " + PROMO_TOTAL + " cartes promo OG", count: (a) => rarityCount(a, "promo"), target: PROMO_TOTAL },

  /* combats */
  { id: "premier-sang", name: "Premier sang", how: "Gagne 1 duel", test: (a) => (Number(a.pvpWins) || 0) >= 1 },
  { id: "bretteur", name: "Bretteur", how: "Gagne 5 duels", test: (a) => (Number(a.pvpWins) || 0) >= 5 },
  { id: "champion", name: "Champion", how: "Gagne 50 duels", test: (a) => (Number(a.pvpWins) || 0) >= 50 },
  { id: "invaincu", name: "Invaincu", how: "Gagne 10 duels sans en perdre un", test: (a) => (Number(a.pvpWins) || 0) >= 10 && (Number(a.pvpLosses) || 0) === 0 },
  { id: ADMIN_BEAT_TITLE, name: "Kill the admin", how: "Bats un administrateur en duel en ligne", test: (a) => (Number(a.adminWins) || 0) >= 1 },
  { id: ROIFURET_BEAT_TITLE, name: "Tueur de roifuret", how: "Bats roifuret en duel en ligne", test: (a) => (Number(a.roifuretWins) || 0) >= 1 },
  { id: "combattant", name: "Combattant", how: "Gagne 10 combats solo", test: (a) => (Number(a.wins) || 0) >= 10 },
  { id: "soldat", name: "Soldat", how: "Gagne 25 combats solo", test: (a) => (Number(a.wins) || 0) >= 25 },
  { id: "marathonien", name: "Marathonien", how: "Termine 200 combats solo", test: (a) => (Number(a.wins) || 0) + (Number(a.losses) || 0) >= 200 },

  /* économie et boosters */
  { id: "econome", name: "Économe", how: "Garde 500 tix", test: (a) => (Number(a.coins) || 0) >= 500 },
  { id: "fortune", name: "Fortuné", how: "Garde 5 000 tix", test: (a) => (Number(a.coins) || 0) >= 5000 },
  { id: "magnat", name: "Magnat", how: "Garde 10 000 tix", test: (a) => (Number(a.coins) || 0) >= 10000 },
  { id: "ouvreur", name: "Ouvreur", how: "Ouvre 1 booster", test: (a) => (Number(a.packsOpened) || 0) >= 1 },
  { id: "habitue", name: "Habitué", how: "Ouvre 10 boosters", test: (a) => (Number(a.packsOpened) || 0) >= 10 },
  { id: "accro", name: "Accro aux boosters", how: "Ouvre 50 boosters", test: (a) => (Number(a.packsOpened) || 0) >= 50 },
  { id: "reserve-pleine", name: "Réserve pleine", how: "Garde 6 boosters prêts", test: (a) => (Number(a.boosters) || 0) >= MAX_BOOSTERS },
  { id: "fidele-lobby", name: "Vétéran du lobby", how: "Compte créé depuis 7 jours", test: (a) => Date.now() - new Date(a.createdAt).getTime() >= 7 * 24 * 60 * 60 * 1000 },

  /* staff : un seul titre staff, réservé et affiché uniquement pour le staff */
  { id: "staff", name: "Staff", how: STAFF_HOW, staff: true, test: (a) => isAdmin(a) }
];

function titleInfo(id) {
  return TITLES.find((title) => title.id === id) || null;
}

function titleMet(title, account) {
  if (!title || !account) return false;
  if (typeof title.count === "function") return title.count(account) >= title.target;
  return typeof title.test === "function" ? !!title.test(account) : false;
}

function titleUnlocked(account, id) {
  return titleMet(titleInfo(id), account);
}

function titleLabel(account) {
  const id = account && account.title;
  if (!id || !titleUnlocked(account, id)) return "";
  return titleInfo(id).name;
}

/* Les titres staff n'apparaissent que pour le staff. */
function titleList(account) {
  return TITLES.filter((title) => !title.staff || isAdmin(account)).map((title) => {
    const hasCount = typeof title.count === "function";
    const have = hasCount && account ? Math.max(0, Number(title.count(account)) || 0) : 0;
    return {
      id: title.id,
      name: title.name,
      how: title.how,
      staff: !!title.staff,
      special: !!title.special,
      unlocked: titleMet(title, account),
      progress: hasCount ? Math.min(title.target, have) + " / " + title.target : ""
    };
  });
}

/* Le classement se fait sur le nombre de cartes possédées ; les duels gagnés,
   puis les victoires solo départagent les égalités. L'argent ne compte pas. */
function rankedUsers() {
  return Object.values(db.users)
    .filter((account) => !isBanned(account))
    .sort(
      (a, b) =>
        cardsOf(b).length - cardsOf(a).length ||
        (Number(b.pvpWins) || 0) - (Number(a.pvpWins) || 0) ||
        (Number(b.wins) || 0) - (Number(a.wins) || 0) ||
        String(a.name).localeCompare(String(b.name), "fr")
    );
}

const MAX_BOOSTERS = 6;
const BOOSTER_INTERVAL = 60 * 60 * 1000;
const SKIP_COST = 200;
/* God pack : 1 booster sur 3 500 (5 légendaires ou mythiques + 1 promo). */
const GOD_PACK_DENOM = 3500;
/* Pack ×10 : 10 boosters ouverts d'un coup pour 3 000 tix. */
const BUNDLE_COUNT = 10;
const BUNDLE_COST = 3000;
/* « Tout ouvrir » : toute la réserve gratuite d'un coup, 30 boosters maximum par clic. */
const OPEN_ALL_MAX = 30;

function formatTix(value) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

/* Deux boosters, un par série : même réserve de six boosters gratuits (un
   toutes les heures). Chaque booster tire uniquement dans sa série. */
const PACKS = [
  {
    id: "lobby",
    series: 1,
    name: "Booster Série 1 · Lobby",
    tagline: "Six cartes de la Série 1 (avec les promos OG), une rare minimum, et une chance de god pack.",
    count: 6,
    guarantee: "rare",
    accent: "#2F4BFF",
    odds: { commune: 54.5, rare: 30, epique: 12, legendaire: 2.6, mythique: 0.4, promo: 0.5 }
  },
  {
    id: "serie2",
    series: 2,
    name: "Booster Série 2",
    tagline: "Six cartes de la Série 2 (250 nouvelles cartes), une rare minimum, et une chance de god pack.",
    count: 6,
    guarantee: "rare",
    accent: "#7C3AED",
    odds: { commune: 55, rare: 29, epique: 11.5, legendaire: 3.5, mythique: 1 }
  }
];

function packById(id) {
  return PACKS.find((pack) => pack.id === id) || PACKS[0];
}

function packPool(pack) {
  return TCG_CARDS.filter((card) => (card.series || 1) === pack.series);
}

function packGodText(pack) {
  return pack.series === 1 ? "5 légendaires ou mythiques + 1 carte promo" : "5 légendaires ou mythiques + 1 carte mythique";
}

/* Récompenses des combats solo selon la difficulté choisie. */
const SOLO_DIFFICULTIES = {
  facile: { win: 20, lose: 5 },
  normal: { win: 40, lose: 12 },
  difficile: { win: 90, lose: 25 },
  impossible: { win: 250, lose: 40 },
  admin: { win: 250, lose: 40 }
};
const PVP_WIN = 75;
const PVP_LOSS = 25;
const SOLO_COOLDOWN = 5000;

/* ---------------- quêtes journalières ---------------- */

/* Trois quêtes par jour (heure de Paris). Elles se terminent en ouvrant des
   boosters ou en gagnant un combat, et se récupèrent contre des tix. */
const QUEST_DEFS = [
  { id: "boosters2", label: "Ouvre 2 boosters", key: "opens", target: 2, reward: 80 },
  { id: "combat1", label: "Gagne 1 combat (solo ou duel)", key: "wins", target: 1, reward: 100 },
  { id: "serie2-1", label: "Ouvre 1 booster Série 2", key: "s2", target: 1, reward: 120 }
];
const PARIS_DAY = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" });

function questDay() {
  return PARIS_DAY.format(new Date());
}

function ensureQuests(user) {
  const day = questDay();
  let quests = user.quests;
  if (!quests || typeof quests !== "object" || Array.isArray(quests) || quests.day !== day) {
    quests = { day, opens: 0, wins: 0, s2: 0, claimed: {} };
    user.quests = quests;
    return quests;
  }
  for (const key of ["opens", "wins", "s2"]) {
    const value = Number(quests[key]);
    if (!Number.isFinite(value) || value < 0) quests[key] = 0;
  }
  if (!quests.claimed || typeof quests.claimed !== "object" || Array.isArray(quests.claimed)) quests.claimed = {};
  return quests;
}

function bumpQuest(user, key, amount) {
  const quests = ensureQuests(user);
  if (key !== "opens" && key !== "wins" && key !== "s2") return quests;
  quests[key] = Math.min(9999, (Number(quests[key]) || 0) + (Number(amount) || 1));
  return quests;
}

function questsView(user) {
  const quests = ensureQuests(user);
  return {
    day: quests.day,
    items: QUEST_DEFS.map((def) => {
      const raw = Math.max(0, Number(quests[def.key]) || 0);
      const done = raw >= def.target;
      const claimed = !!(quests.claimed && quests.claimed[def.id]);
      return {
        id: def.id,
        label: def.label,
        progress: Math.min(def.target, raw),
        target: def.target,
        reward: def.reward,
        done,
        claimed,
        canClaim: done && !claimed
      };
    })
  };
}

/* ---------------- stockage ---------------- */

let db = { users: {} };
let dbBlocked = false;
let sessions = {};
let saving = Promise.resolve();

async function ensureFiles() {
  await Bun.write(path.join(DATA_DIR, ".gitkeep"), "");
  try {
    const raw = await Bun.file(USERS_FILE).json();
    if (raw && raw.users && typeof raw.users === "object" && !Array.isArray(raw.users)) {
      db = raw;
    } else if (fs.existsSync(USERS_FILE)) {
      /* Fichier présent mais inutilisable : on garde une copie brute et on
         bloque les écritures pour ne pas écraser les comptes. */
      dbBlocked = true;
      preserveUnreadableUsers();
      db = { users: {} };
    }
  } catch (error) {
    /* Fichier illisible : on garde une copie brute avant de repartir à vide. */
    if (fs.existsSync(USERS_FILE)) {
      dbBlocked = true;
      preserveUnreadableUsers();
    }
    db = { users: {} };
  }
  /* Copie de secours avant toute migration des comptes. */
  await writeBackup();
  if (!db.site || typeof db.site !== "object") db.site = { maintenance: false, updatedAt: 0, updatedBy: "" };
  if (typeof db.site.maintenance !== "boolean") db.site.maintenance = false;
  if (!Array.isArray(db.adminLog)) db.adminLog = [];
  try {
    const raw = await Bun.file(SESSIONS_FILE).json();
    if (raw && typeof raw === "object") sessions = raw;
  } catch (error) {
    sessions = {};
  }
  for (const token of Object.keys(sessions)) {
    if (!db.users[sessions[token]]) delete sessions[token];
  }
  let migrated = false;
  if (db.adminLog.length > ADMIN_LOG_KEEP) {
    db.adminLog = db.adminLog.slice(-ADMIN_LOG_KEEP);
    migrated = true;
  }
  for (const account of Object.values(db.users)) {
    if (typeof account.boosters !== "number") {
      account.boosters = MAX_BOOSTERS;
      migrated = true;
    }
    if (!Number.isFinite(account.nextBoosterAt)) {
      account.nextBoosterAt = Date.now() + BOOSTER_INTERVAL;
      migrated = true;
    }
    if ("freePacks" in account) {
      delete account.freePacks;
      migrated = true;
    }
    if (typeof account.title !== "string") {
      account.title = "";
      migrated = true;
    } else if (account.title && !titleUnlocked(account, account.title)) {
      account.title = "";
      migrated = true;
    }
    if (!account.copies || typeof account.copies !== "object" || Array.isArray(account.copies)) {
      const legacyDupes = account.dupes && typeof account.dupes === "object" ? account.dupes : {};
      const legacyVariants = account.variants && typeof account.variants === "object" ? account.variants : {};
      const copies = {};
      for (const id of Array.isArray(account.owned) ? account.owned : []) {
        const bag = {};
        const variant = legacyVariants[id];
        const extra = Number(legacyDupes[id]) || 0;
        if (variant && TCG_VARIANTS[variant]) bag[variant] = 1;
        else bag.base = 1;
        if (extra > 0) bag.base = (bag.base || 0) + extra;
        copies[id] = bag;
      }
      account.copies = copies;
      delete account.dupes;
      delete account.variants;
      migrated = true;
    }
    if (!account.active || typeof account.active !== "object" || Array.isArray(account.active)) {
      account.active = {};
      migrated = true;
    }
    /* Les comptes administrateur reçoivent les cartes Admin exclusives. */
    if (grantAdminCards(account)) migrated = true;
    /* Nettoyage : cartes inconnues ou en double dans la liste, équipe invalide. */
    const ownedList = Array.isArray(account.owned) ? account.owned : [];
    const cleanOwned = [];
    const seenOwned = new Set();
    for (const id of ownedList) {
      if (TCG_BY_ID[id] && !seenOwned.has(id)) {
        seenOwned.add(id);
        cleanOwned.push(id);
      }
    }
    if (!Array.isArray(account.owned) || cleanOwned.length !== ownedList.length) {
      account.owned = cleanOwned;
      migrated = true;
    }
    if (account.copies && typeof account.copies === "object") {
      for (const id of Object.keys(account.copies)) {
        if (!TCG_BY_ID[id]) {
          delete account.copies[id];
          migrated = true;
        }
      }
    }
    if (account.active && typeof account.active === "object") {
      for (const id of Object.keys(account.active)) {
        if (!seenOwned.has(id)) {
          delete account.active[id];
          migrated = true;
        }
      }
    }
    if (Array.isArray(account.team)) {
      const cleanTeam = [];
      for (const id of account.team) {
        if (seenOwned.has(id) && !cleanTeam.includes(id)) cleanTeam.push(id);
      }
      const nextTeam = cleanTeam.slice(0, 3);
      if (nextTeam.length !== account.team.length || nextTeam.some((id, index) => id !== account.team[index])) {
        account.team = nextTeam;
        migrated = true;
      }
    }
    if ("packsBySeries" in account) {
      delete account.packsBySeries;
      migrated = true;
    }
  }
  if (migrated) await saveDb();
}

function saveDb() {
  if (dbBlocked) {
    console.error("Sauvegarde refusée : users.json était illisible au démarrage. Répare le fichier puis relance le serveur.");
    return Promise.reject(new Error("Sauvegarde des comptes impossible : users.json illisible."));
  }
  const data = JSON.stringify(db);
  /* Écriture atomique : fichier temporaire puis renommage. Un crash pendant
     l'écriture ne peut plus laisser un users.json à moitié écrit. */
  saving = saving.catch(() => {}).then(async () => {
    const tmp = USERS_FILE + ".tmp";
    await Bun.write(tmp, data);
    await fs.promises.rename(tmp, USERS_FILE);
  });
  return saving;
}

function saveSessions() {
  const data = JSON.stringify(sessions);
  return Bun.write(SESSIONS_FILE, data);
}

/* ---------------- sauvegardes automatiques ---------------- */

function backupStamp() {
  return new Date().toISOString().replace(/\.\d+Z$/, "").replace(/[-:]/g, "").replace("T", "-");
}

/* Un users.json illisible est copié dans backups/ pour ne rien perdre. */
function preserveUnreadableUsers() {
  try {
    if (!fs.existsSync(USERS_FILE)) return;
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const target = path.join(BACKUP_DIR, "users-illisible-" + backupStamp() + ".json");
    fs.copyFileSync(USERS_FILE, target);
    console.error("users.json illisible : copie conservée dans " + target);
  } catch (error) {
    console.error("Impossible de copier users.json illisible :", error && error.message ? error.message : error);
  }
}

function backupFileList() {
  try {
    return fs.readdirSync(BACKUP_DIR).filter((name) => /^users-\d{8}-\d{6}\.json$/.test(name)).sort();
  } catch (error) {
    return [];
  }
}

function backupInfo() {
  const files = backupFileList();
  if (!files.length) return { count: 0, lastAt: 0 };
  let lastAt = 0;
  try {
    lastAt = fs.statSync(path.join(BACKUP_DIR, files[files.length - 1])).mtimeMs;
  } catch (error) {
    lastAt = 0;
  }
  return { count: files.length, lastAt };
}

/* Copie les comptes dans .data/backups/ et ne garde que les 72 plus récentes. */
async function writeBackup() {
  try {
    if (!db || !db.users || !Object.keys(db.users).length) return null;
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const name = "users-" + backupStamp() + ".json";
    await Bun.write(path.join(BACKUP_DIR, name), JSON.stringify(db, null, 1));
    const files = backupFileList();
    for (let i = 0; i < files.length - BACKUP_KEEP; i += 1) {
      try {
        fs.unlinkSync(path.join(BACKUP_DIR, files[i]));
      } catch (error) {
        /* fichier déjà retiré */
      }
    }
    return name;
  } catch (error) {
    console.error("Sauvegarde automatique impossible :", error && error.message ? error.message : error);
    return null;
  }
}

function findByToken(token) {
  const userId = token ? sessions[token] : null;
  return userId ? db.users[userId] || null : null;
}

function findByName(name) {
  const key = String(name).toLowerCase();
  return Object.values(db.users).find((user) => user.name.toLowerCase() === key) || null;
}

const ADMIN_NAMES = ["kaboubois", "kendo341"];

function isAdmin(user) {
  return !!user && ADMIN_NAMES.includes(String(user.name).toLowerCase());
}

function isRoifuret(account) {
  return !!account && account.id === ROIFURET_ACCOUNT_ID;
}

function isBanned(account) {
  return !!(account && account.banned && !isAdmin(account));
}

/* Cartes exclusives aux comptes administrateur : ajoutées à leur collection,
   jamais aux boosters ni aux comptes joueurs. */
function grantAdminCards(account) {
  if (!account || !isAdmin(account)) return false;
  let changed = false;
  if (!Array.isArray(account.owned)) account.owned = [];
  if (!account.copies || typeof account.copies !== "object" || Array.isArray(account.copies)) account.copies = {};
  for (const card of TCG_ADMIN_CARDS) {
    if (!account.owned.includes(card.id)) {
      account.owned.push(card.id);
      changed = true;
    }
    const bag = account.copies[card.id] || (account.copies[card.id] = {});
    if (!(Number(bag.base) > 0)) {
      bag.base = 1;
      changed = true;
    }
  }
  return changed;
}

/* ---------------- maintenance du site ---------------- */

function siteConfig() {
  if (!db.site || typeof db.site !== "object") db.site = { maintenance: false, updatedAt: 0, updatedBy: "" };
  if (typeof db.site.maintenance !== "boolean") db.site.maintenance = false;
  return {
    maintenance: !!db.site.maintenance,
    updatedAt: Number(db.site.updatedAt) || 0,
    updatedBy: db.site.updatedBy || ""
  };
}

function maintenanceOn() {
  return siteConfig().maintenance;
}

function adminRow(account) {
  return {
    id: account.id,
    name: account.name,
    coins: Number(account.coins) || 0,
    boosters: Number(account.boosters) || 0,
    cards: cardsOf(account).length,
    wins: Number(account.wins) || 0,
    losses: Number(account.losses) || 0,
    pvpWins: Number(account.pvpWins) || 0,
    pvpLosses: Number(account.pvpLosses) || 0,
    packsOpened: Number(account.packsOpened) || 0,
    gifts: Array.isArray(account.gifts) ? account.gifts.length : 0,
    createdAt: account.createdAt,
    banned: !!account.banned,
    bannedAt: Number(account.bannedAt) || 0,
    bannedBy: account.bannedBy || "",
    admin: isAdmin(account),
    title: account.title && titleInfo(account.title) ? account.title : "",
    titleName: titleLabel(account)
  };
}

function addGift(account, tix, boosters, from, message) {
  if (!Array.isArray(account.gifts)) account.gifts = [];
  const gift = {
    id: crypto.randomUUID(),
    tix: Math.max(0, Math.trunc(Number(tix) || 0)),
    boosters: Math.max(0, Math.trunc(Number(boosters) || 0)),
    from: String(from || "admin"),
    at: Date.now()
  };
  const note = String(message || "").trim().slice(0, 200);
  if (note) gift.message = note;
  account.gifts.push(gift);
}

/* ---------------- journal des actions administrateur ---------------- */

/* Ajoute une ligne au journal (500 entrées gardées). La sauvegarde des comptes
   écrit le journal en même temps que le reste. */
function logAdmin(admin, action, details) {
  if (!Array.isArray(db.adminLog)) db.adminLog = [];
  const entry = Object.assign(
    {},
    details && typeof details === "object" ? details : {},
    {
      id: crypto.randomUUID(),
      at: Date.now(),
      by: admin && admin.name ? admin.name : "admin",
      action: String(action || "")
    }
  );
  db.adminLog.push(entry);
  if (db.adminLog.length > ADMIN_LOG_KEEP) db.adminLog.splice(0, db.adminLog.length - ADMIN_LOG_KEEP);
  return entry;
}

/* Entrées valides du journal (un objet avec une action). */
function adminLogEntries() {
  const list = Array.isArray(db.adminLog) ? db.adminLog : [];
  return list.filter((e) => e && typeof e === "object" && typeof e.action === "string");
}

/* Les 100 dernières actions, de la plus récente à la plus ancienne. */
function adminLogView() {
  return adminLogEntries()
    .slice(-ADMIN_LOG_VIEW)
    .reverse()
    .map((e) => ({
      id: String(e.id || ""),
      at: Number(e.at) || 0,
      by: String(e.by || ""),
      action: e.action,
      target: e.target != null ? String(e.target) : "",
      tix: Math.max(0, Math.trunc(Number(e.tix) || 0)),
      boosters: Math.max(0, Math.trunc(Number(e.boosters) || 0)),
      askedTix: Math.max(0, Math.trunc(Number(e.askedTix) || 0)),
      askedBoosters: Math.max(0, Math.trunc(Number(e.askedBoosters) || 0)),
      count: Math.max(0, Math.trunc(Number(e.count) || 0)),
      message: String(e.message || "").slice(0, 200),
      on: e.on === true
    }));
}

function adminLogCount() {
  return adminLogEntries().length;
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    coins: user.coins,
    owned: user.owned.slice(),
    copies: Object.assign({}, user.copies || {}),
    active: activeMap(user),
    team: user.team.slice(),
    boosters: user.boosters,
    nextBoosterAt: user.nextBoosterAt,
    maxBoosters: MAX_BOOSTERS,
    wins: user.wins,
    losses: user.losses,
    pvpWins: user.pvpWins,
    pvpLosses: user.pvpLosses,
    packsOpened: user.packsOpened,
    gifts: Array.isArray(user.gifts) ? user.gifts.length : 0,
    createdAt: user.createdAt,
    title: user.title && titleInfo(user.title) ? user.title : "",
    titleName: titleLabel(user),
    titles: titleList(user),
    quests: questsView(user),
    admin: isAdmin(user)
  };
}

function newToken() {
  return crypto.randomUUID().replace(/-/g, "") + crypto.randomUUID().replace(/-/g, "");
}

/* ---------------- boosters ---------------- */

function refreshBoosters(user) {
  const now = Date.now();
  let changed = false;
  if (typeof user.boosters !== "number") {
    user.boosters = MAX_BOOSTERS;
    changed = true;
  }
  if (!Number.isFinite(user.nextBoosterAt)) {
    user.nextBoosterAt = now + BOOSTER_INTERVAL;
    changed = true;
  }
  /* La réserve est limitée à six boosters (gratuits ou achetés) : on ajoute
     seulement les boosters gratuits tant qu'il reste de la place. */
  while (user.boosters < MAX_BOOSTERS && now >= user.nextBoosterAt) {
    user.boosters += 1;
    user.nextBoosterAt += BOOSTER_INTERVAL;
    changed = true;
  }
  return changed;
}

/* Boutique : 200 tix pour recevoir tout de suite le booster en attente. */
function skipBoosterWait(user) {
  refreshBoosters(user);
  if (user.boosters >= MAX_BOOSTERS) {
    return { error: "Ta réserve de boosters est déjà pleine." };
  }
  if (user.coins < SKIP_COST) {
    return { error: "Il te faut " + SKIP_COST + " tix pour passer le temps." };
  }
  user.coins -= SKIP_COST;
  user.boosters += 1;
  user.nextBoosterAt = Date.now() + BOOSTER_INTERVAL;
  return { ok: true };
}

function boosterWaitLabel(user) {
  const wait = Math.max(0, (user.nextBoosterAt || 0) - Date.now());
  const minutes = Math.max(1, Math.ceil(wait / 60000));
  return minutes + " min";
}

function chooseRarity(odds) {
  const entries = Object.entries(odds).filter(([, chance]) => chance > 0);
  const total = entries.reduce((sum, [, chance]) => sum + chance, 0);
  let roll = Math.random() * total;
  for (const [rarity, chance] of entries) {
    roll -= chance;
    if (roll <= 0) return rarity;
  }
  return entries[entries.length - 1][0];
}

function pickCard(pack, rarity, chosen) {
  const all = packPool(pack);
  let pool = all.filter((card) => card.rarity === rarity && !chosen.has(card.id));
  if (!pool.length) pool = all.filter((card) => card.rarity === rarity);
  if (!pool.length) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

/* Finition d'une carte : rien la plupart du temps, sinon Water, Fire,
   Diamond ou Rainbow. La variante change l'aspect, pas les statistiques. */
function rollVariant() {
  let roll = Math.random() * 100;
  for (const key of Object.keys(TCG_VARIANTS)) {
    roll -= TCG_VARIANTS[key].chance || 0;
    if (roll <= 0) return key;
  }
  return "";
}

function rollPack(pack) {
  const chosen = new Set();
  const cards = [];
  for (let i = 0; i < pack.count; i += 1) {
    const rarity = chooseRarity(pack.odds);
    const card = pickCard(pack, rarity, chosen);
    if (!card) continue;
    chosen.add(card.id);
    cards.push(card);
  }
  const floor = RARITY_ORDER[pack.guarantee];
  if (!cards.some((card) => RARITY_ORDER[card.rarity] >= floor)) {
    const pool = packPool(pack).filter((card) => RARITY_ORDER[card.rarity] >= floor);
    if (pool.length) cards[cards.length - 1] = pool[Math.floor(Math.random() * pool.length)];
  }
  return cards;
}

/* God pack : 5 cartes légendaires ou mythiques (60 % légendaire, 40 %
   mythique) et 1 carte bonus, sans doublon d'id dans le booster. La carte
   bonus est une promo dans la Série 1 et une mythique dans la Série 2. */
function rollGodPack(pack) {
  const chosen = new Set();
  const cards = [];
  for (let i = 0; i < 5; i += 1) {
    const rarity = Math.random() < 0.6 ? "legendaire" : "mythique";
    const card = pickCard(pack, rarity, chosen);
    if (!card) continue;
    chosen.add(card.id);
    cards.push(card);
  }
  const bonus = pickCard(pack, pack.series === 1 ? "promo" : "mythique", chosen);
  if (bonus) cards.push(bonus);
  return cards;
}

/* Tire les cartes d'un booster et les ajoute à la collection. Ne touche ni à
   la réserve gratuite ni au minuteur : c'est l'appelant qui les gère.
   Chaque booster ouvert a 1 chance sur 3 500 d'être un god pack. */
function grantPack(user, pack) {
  const god = Math.random() < 1 / GOD_PACK_DENOM;
  const cards = god ? rollGodPack(pack) : rollPack(pack);
  const owned = new Set(user.owned);
  if (!user.copies || typeof user.copies !== "object") user.copies = {};
  if (!user.active || typeof user.active !== "object") user.active = {};

  /* Chaque exemplaire garde sa finition. Un doublon reste dans la collection
     et se revend à la main, depuis la fiche de la carte. */
  const result = cards.map((card) => {
    const variant = rollVariant();
    const key = variant || "base";
    const isNew = !owned.has(card.id);
    const bag = user.copies[card.id] || (user.copies[card.id] = {});
    const before = Number(bag[key]) || 0;
    bag[key] = before + 1;
    if (isNew) {
      owned.add(card.id);
      user.owned.push(card.id);
    }
    if (!user.active[card.id] || versionCount(user, card.id, user.active[card.id]) < 1) {
      user.active[card.id] = bestVersion(user, card.id);
    }
    return {
      id: card.id,
      isNew,
      variant,
      copies: bag[key],
      newVersion: !isNew && before === 0
    };
  });

  user.packsOpened = (Number(user.packsOpened) || 0) + 1;
  bumpQuest(user, "opens", 1);
  if (pack.series === 2) bumpQuest(user, "s2", 1);
  return { cards: result, god };
}

function openPack(user, pack) {
  refreshBoosters(user);
  if (user.boosters < 1) {
    return { error: "Ton prochain booster arrive dans " + boosterWaitLabel(user) + "." };
  }

  const wasFull = user.boosters >= MAX_BOOSTERS;
  user.boosters -= 1;
  if (wasFull) user.nextBoosterAt = Date.now() + BOOSTER_INTERVAL;

  const granted = grantPack(user, pack);
  return { cards: granted.cards, god: granted.god, user: publicUser(user) };
}

function packCatalog() {
  return PACKS.map((pack) => ({
    id: pack.id,
    series: pack.series,
    seriesCode: TCG_SERIES[pack.series].code,
    seriesName: TCG_SERIES[pack.series].name,
    total: packPool(pack).length,
    godText: packGodText(pack),
    name: pack.name,
    tagline: pack.tagline,
    count: pack.count,
    guarantee: pack.guarantee,
    accent: pack.accent,
    odds: Object.entries(pack.odds).map(([rarity, chance]) => ({
      rarity,
      label: TCG_RARITIES[rarity].name,
      color: TCG_RARITIES[rarity].color,
      chance
    }))
  }));
}

/* ---------------- duels en ligne ---------------- */

const rooms = new Map();
const userRoom = new Map();
const clients = new Map();

function sendTo(userId, message) {
  const ws = clients.get(userId);
  if (!ws) return;
  try {
    ws.send(JSON.stringify(message));
  } catch (error) {
    /* socket fermé */
  }
}

function onlineCount() {
  return clients.size;
}

function notifyOnline() {
  const count = onlineCount();
  for (const ws of clients.values()) {
    try {
      ws.send(JSON.stringify({ type: "online", count }));
    } catch (error) {
      /* socket fermé */
    }
  }
}

/* Une seule carte par nom de jeu dans une équipe (base et promo incompatibles). */
function teamNamesUnique(team) {
  const names = new Set(team.map((id) => String(TCG_BY_ID[id].name).trim().toLowerCase()));
  return names.size === team.length;
}

function validTeam(user, team) {
  if (!Array.isArray(team) || team.length !== 3) return false;
  if (new Set(team).size !== 3) return false;
  if (!team.every((id) => TCG_BY_ID[id] && user.owned.includes(id))) return false;
  return teamNamesUnique(team);
}

function otherSide(side) {
  return side === "player" ? "ai" : "player";
}

function leaveRoom(userId, notify) {
  const code = userRoom.get(userId);
  if (!code) return;
  const room = rooms.get(code);
  userRoom.delete(userId);
  if (!room) return;
  rooms.delete(code);
  if (room.guestId) {
    userRoom.delete(room.hostId === userId ? room.guestId : room.hostId);
    const otherId = room.hostId === userId ? room.guestId : room.hostId;
    if (otherId) {
      sendTo(otherId, {
        type: "pvp:left",
        message: room.status === "playing" ? "L'adversaire a quitté le duel." : "L'adversaire a annulé la recherche."
      });
    }
  }
  if (notify) {
    sendTo(userId, { type: "pvp:left", message: "" });
  }
}

function startRoom(room) {
  const host = db.users[room.hostId];
  const guest = db.users[room.guestId];
  if (!host || !guest) {
    leaveRoom(room.hostId, true);
    return;
  }
  const hostIsPlayer = Math.random() < 0.5;
  const player = hostIsPlayer ? host : guest;
  const opponent = hostIsPlayer ? guest : host;
  const playerTeam = player.id === host.id ? room.hostTeam : room.guestTeam;
  const opponentTeam = player.id === host.id ? room.guestTeam : room.hostTeam;
  const battle = TCGEngine.createBattle(
    playerTeam.map((id) => cardWithVariant(player, id)).filter(Boolean),
    opponentTeam.map((id) => cardWithVariant(opponent, id)).filter(Boolean),
    { aiName: opponent.name }
  );
  battle.player.name = player.name;
  battle.ai.name = opponent.name;

  room.status = "playing";
  room.battle = battle;
  room.playerId = player.id;
  room.aiId = opponent.id;
  room.sides = {};
  room.sides[player.id] = "player";
  room.sides[opponent.id] = "ai";

  const base = {
    type: "pvp:start",
    code: room.code,
    state: battle,
    names: { player: player.name, ai: opponent.name }
  };
  sendTo(player.id, { ...base, mySide: "player", opponent: opponent.name });
  sendTo(opponent.id, { ...base, mySide: "ai", opponent: player.name });
}

function roomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  for (let attempt = 0; attempt < 30; attempt += 1) {
    let candidate = "";
    for (let i = 0; i < 4; i += 1) candidate += alphabet[Math.floor(Math.random() * alphabet.length)];
    if (!rooms.has(candidate)) return candidate;
  }
  return "";
}

function handlePvpMessage(ws, msg) {
  const userId = ws.data.userId;
  const user = db.users[userId];
  if (!user) return;
  if (isBanned(user)) {
    sendTo(userId, { type: "pvp:error", message: "Ton compte est banni." });
    return;
  }
  if (maintenanceOn() && !isAdmin(user)) {
    sendTo(userId, { type: "pvp:error", message: "Le site est en maintenance. Reviens bientôt !" });
    return;
  }

  /* Un seul bouton : on rejoint une recherche ouverte, sinon on en ouvre une. */
  if (msg.type === "pvp:quick") {
    if (!validTeam(user, msg.team)) {
      sendTo(userId, { type: "pvp:error", message: "Ton équipe doit contenir trois cartes que tu possèdes, avec trois noms différents." });
      return;
    }
    if (userRoom.has(userId)) {
      const current = rooms.get(userRoom.get(userId));
      if (current && current.status === "waiting") {
        sendTo(userId, { type: "pvp:queue", code: current.code });
        return;
      }
      sendTo(userId, { type: "pvp:error", message: "Tu as déjà un duel en cours." });
      return;
    }
    let waiting = null;
    for (const candidate of rooms.values()) {
      if (candidate.quick && candidate.status === "waiting" && candidate.hostId !== userId) {
        waiting = candidate;
        break;
      }
    }
    if (waiting) {
      waiting.guestId = userId;
      waiting.guestTeam = msg.team.slice();
      userRoom.set(userId, waiting.code);
      startRoom(waiting);
      return;
    }
    const code = roomCode();
    if (!code) {
      sendTo(userId, { type: "pvp:error", message: "Trop de recherches ouvertes. Réessaie." });
      return;
    }
    const room = {
      code,
      hostId: userId,
      guestId: null,
      hostTeam: msg.team.slice(),
      guestTeam: null,
      status: "waiting",
      battle: null,
      createdAt: Date.now(),
      quick: true
    };
    rooms.set(code, room);
    userRoom.set(userId, code);
    sendTo(userId, { type: "pvp:queue", code });
    return;
  }

  if (msg.type === "pvp:action") {
    const code = userRoom.get(userId);
    const room = code ? rooms.get(code) : null;
    if (!room || room.status !== "playing") {
      sendTo(userId, { type: "pvp:error", message: "Le duel n'est plus en cours." });
      return;
    }
    const side = room.sides[userId];
    if (!side) return;
    if (room.battle.side !== side) {
      sendTo(userId, { type: "pvp:error", message: "Ce n'est pas ton tour.", state: room.battle });
      return;
    }
    const before = room.battle;
    const events = TCGEngine.applyAction(before, msg.action);
    if (!events.length) {
      sendTo(userId, { type: "pvp:error", message: "Cette action n'est pas possible.", state: before });
      return;
    }
    const battle = room.battle;

    if (!battle.over) {
      const payload = { type: "pvp:update", state: battle, events, side: battle.side };
      sendTo(room.hostId, payload);
      if (room.guestId) sendTo(room.guestId, payload);
      return;
    }

    const winnerId = battle.winner === "player" ? room.playerId : room.aiId;
    const participants = [db.users[room.hostId], room.guestId ? db.users[room.guestId] : null].filter(Boolean);
    const rewards = {};
    participants.forEach((participant) => {
      const won = participant.id === winnerId;
      const reward = won ? PVP_WIN : PVP_LOSS;
      const foe = participants.find((other) => other.id !== participant.id) || null;
      participant.coins += reward;
      let titleWon = "";
      if (won) {
        participant.pvpWins += 1;
        bumpQuest(participant, "wins", 1);
        /* Battre un administrateur en duel débloque le titre « Kill the admin ». */
        if (foe && isAdmin(foe)) {
          const already = titleUnlocked(participant, ADMIN_BEAT_TITLE);
          participant.adminWins = (Number(participant.adminWins) || 0) + 1;
          if (!already) titleWon = titleInfo(ADMIN_BEAT_TITLE).name;
        }
        /* Battre roifuret en duel débloque le titre « Tueur de roifuret ». */
        if (foe && isRoifuret(foe)) {
          const already = titleUnlocked(participant, ROIFURET_BEAT_TITLE);
          participant.roifuretWins = (Number(participant.roifuretWins) || 0) + 1;
          if (!already) titleWon = titleInfo(ROIFURET_BEAT_TITLE).name;
        }
      } else {
        participant.pvpLosses += 1;
      }
      rewards[participant.id] = { won, reward, titleWon };
    });

    participants.forEach((participant) => {
      const info = rewards[participant.id];
      sendTo(participant.id, {
        type: "pvp:end",
        code: room.code,
        state: battle,
        events,
        won: info.won,
        reward: info.reward,
        titleWon: info.titleWon || "",
        user: publicUser(participant),
        opponent: participant.id === room.hostId ? (db.users[room.guestId] || {}).name : (db.users[room.hostId] || {}).name
      });
    });

    userRoom.delete(room.hostId);
    if (room.guestId) userRoom.delete(room.guestId);
    rooms.delete(room.code);
    saveDb().catch((error) => {
      console.error("Sauvegarde PvP impossible :", error && error.message ? error.message : error);
    });
    return;
  }

  if (msg.type === "pvp:leave") {
    leaveRoom(userId, true);
    return;
  }
}

/* ---------------- HTTP ---------------- */

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon"
};

function json(value, status) {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  };
  const version = appVersion();
  if (version) headers["x-app-version"] = version;
  return new Response(JSON.stringify(value), { status: status || 200, headers });
}

async function readBody(request) {
  try {
    return await request.json();
  } catch (error) {
    return null;
  }
}

function authUser(request) {
  const header = request.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  return { user: findByToken(token), token };
}

async function handleApi(request, url) {
  const { user, token } = authUser(request);

  /* Un compte banni est bloqué partout, sauf pour se déconnecter. */
  if (user && isBanned(user)) {
    if (request.method === "POST" && url.pathname === "/api/logout") {
      if (token && sessions[token]) {
        delete sessions[token];
        await saveSessions();
      }
      return json({ ok: true });
    }
    return json({ error: "Ton compte est banni. Contacte l'administrateur.", banned: true }, 403);
  }

  if (user && isAdmin(user) && grantAdminCards(user)) await saveDb();
  if (user && refreshBoosters(user)) await saveDb();

  if (request.method === "GET" && url.pathname === "/api/site") {
    return json({ site: siteConfig(), version: appVersion() || undefined });
  }

  /* Maintenance : seuls l'administrateur (et sa connexion) gardent l'accès.
     Les joueurs reçoivent une erreur 503 et voient la page de maintenance. */
  if (maintenanceOn() && !isAdmin(user)) {
    const allowed = request.method === "POST" && (url.pathname === "/api/login" || url.pathname === "/api/logout");
    if (!allowed) {
      return json({ error: "Le site est en maintenance. Reviens bientôt !", maintenance: true, site: siteConfig() }, 503);
    }
  }

  if (request.method === "GET" && url.pathname === "/api/packs") {
    return json({ packs: packCatalog(), rarity: TCG_RARITIES, maxBoosters: MAX_BOOSTERS, boosterInterval: BOOSTER_INTERVAL, skipCost: SKIP_COST, bundleCount: BUNDLE_COUNT, bundleCost: BUNDLE_COST, openAllMax: OPEN_ALL_MAX, godPack: GOD_PACK_DENOM, site: siteConfig() });
  }

  if (request.method === "POST" && url.pathname === "/api/signup") {
    const body = await readBody(request);
    if (!body) return json({ error: "Requête invalide." }, 400);
    const name = String(body.name || "").trim();
    const password = String(body.password || "");
    if (!/^[A-Za-z0-9_]{3,16}$/.test(name)) {
      return json({ error: "Le pseudo doit faire 3 à 16 lettres, chiffres ou _" }, 400);
    }
    if (password.length < 4 || password.length > 72) {
      return json({ error: "Le mot de passe doit faire 4 à 72 caractères." }, 400);
    }
    if (findByName(name)) return json({ error: "Ce pseudo est déjà pris." }, 409);

    const hash = await Bun.password.hash(password);
    const account = {
      id: crypto.randomUUID(),
      name,
      password: hash,
      coins: START_COINS,
      owned: STARTER_CARDS.slice(),
      copies: Object.fromEntries(STARTER_CARDS.map((id) => [id, { base: 1 }])),
      active: {},
      team: STARTER_TEAM.slice(),
      boosters: MAX_BOOSTERS,
      nextBoosterAt: Date.now() + BOOSTER_INTERVAL,
      wins: 0,
      losses: 0,
      pvpWins: 0,
      pvpLosses: 0,
      adminWins: 0,
      roifuretWins: 0,
      packsOpened: 0,
      quests: { day: questDay(), opens: 0, wins: 0, s2: 0, claimed: {} },
      title: "",
      banned: false,
      bannedAt: 0,
      bannedBy: "",
      createdAt: new Date().toISOString(),
      lastSoloAt: 0
    };
    if (isAdmin(account)) grantAdminCards(account);
    db.users[account.id] = account;
    const session = newToken();
    sessions[session] = account.id;
    await saveDb();
    await saveSessions();
    return json({ token: session, user: publicUser(account) });
  }

  if (request.method === "POST" && url.pathname === "/api/login") {
    const body = await readBody(request);
    if (!body) return json({ error: "Requête invalide." }, 400);
    const account = findByName(String(body.name || "").trim());
    const password = String(body.password || "");
    if (!account) return json({ error: "Pseudo ou mot de passe incorrect." }, 401);
    const valid = await Bun.password.verify(password, account.password);
    if (!valid) return json({ error: "Pseudo ou mot de passe incorrect." }, 401);
    if (isBanned(account)) {
      return json({ error: "Ce compte est banni. Contacte l'administrateur.", banned: true }, 403);
    }
    if (maintenanceOn() && !isAdmin(account)) {
      return json({ error: "Le site est en maintenance. Reviens bientôt !", maintenance: true }, 503);
    }
    if (grantAdminCards(account)) await saveDb();
    if (refreshBoosters(account)) await saveDb();
    const session = newToken();
    sessions[session] = account.id;
    await saveSessions();
    return json({ token: session, user: publicUser(account) });
  }

  if (request.method === "POST" && url.pathname === "/api/logout") {
    if (token && sessions[token]) {
      delete sessions[token];
      await saveSessions();
    }
    return json({ ok: true });
  }

  if (request.method === "GET" && url.pathname === "/api/me") {
    if (!user) return json({ error: "Session expirée. Reconnecte-toi." }, 401);
    return json({ user: publicUser(user), packs: packCatalog(), maxBoosters: MAX_BOOSTERS, boosterInterval: BOOSTER_INTERVAL, skipCost: SKIP_COST, bundleCount: BUNDLE_COUNT, bundleCost: BUNDLE_COST, openAllMax: OPEN_ALL_MAX, godPack: GOD_PACK_DENOM, site: siteConfig() });
  }

  if (request.method === "POST" && url.pathname === "/api/team") {
    if (!user) return json({ error: "Connecte-toi pour changer d'équipe." }, 401);
    const body = await readBody(request);
    const team = body && Array.isArray(body.team) ? body.team : null;
    if (!team || team.length !== 3 || new Set(team).size !== 3) {
      return json({ error: "Une équipe, c'est exactement trois cartes." }, 400);
    }
    if (!team.every((id) => TCG_BY_ID[id] && user.owned.includes(id))) {
      return json({ error: "Tu ne possèdes pas toutes ces cartes." }, 400);
    }
    /* Deux cartes du même nom (base et promo d'un même jeu) sont interdites. */
    if (!teamNamesUnique(team)) {
      return json({ error: "Une équipe ne peut pas avoir deux cartes avec le même nom." }, 400);
    }
    user.team = team.slice();
    await saveDb();
    return json({ user: publicUser(user) });
  }

  if (request.method === "POST" && url.pathname === "/api/shop/skip") {
    if (!user) return json({ error: "Connecte-toi pour utiliser la boutique." }, 401);
    const result = skipBoosterWait(user);
    if (result.error) return json({ error: result.error, user: publicUser(user), cost: SKIP_COST }, 400);
    await saveDb();
    return json({ user: publicUser(user), cost: SKIP_COST });
  }

  if (request.method === "POST" && url.pathname === "/api/packs/open") {
    if (!user) return json({ error: "Connecte-toi pour ouvrir un booster." }, 401);
    const body = await readBody(request);
    const pack = packById(body && body.pack);
    const result = openPack(user, pack);
    if (result.error) return json({ error: result.error, user: publicUser(user) }, 400);
    await saveDb();
    return json(Object.assign({ pack: pack.id }, result));
  }

  /* « Tout ouvrir » : ouvre toute la réserve gratuite (ou payée avec des tix)
     d'un coup, sans rien payer, dans la série choisie. 30 boosters maximum par
     clic ; le reste de la réserve s'ouvre au clic suivant. */
  if (request.method === "POST" && url.pathname === "/api/packs/open-all") {
    if (!user) return json({ error: "Connecte-toi pour ouvrir tes boosters." }, 401);
    const body = await readBody(request);
    const pack = packById(body && body.pack);
    refreshBoosters(user);
    const available = Math.max(0, Math.floor(Number(user.boosters) || 0));
    if (available < 1) {
      return json({ error: "Ton prochain booster arrive dans " + boosterWaitLabel(user) + ".", user: publicUser(user) }, 400);
    }
    const count = Math.min(available, OPEN_ALL_MAX);
    const wasFull = available >= MAX_BOOSTERS;
    user.boosters = available - count;
    if (wasFull) user.nextBoosterAt = Date.now() + BOOSTER_INTERVAL;
    const packs = [];
    for (let i = 0; i < count; i += 1) packs.push(grantPack(user, pack));
    await saveDb();
    return json({ packs, pack: pack.id, user: publicUser(user), opened: count, remaining: user.boosters });
  }

  /* Achat d'un booster avec des tix : il s'ajoute à la réserve s'il reste de
     la place (six boosters maximum) et s'ouvre plus tard. Le minuteur du
     booster gratuit ne change pas. */
  if (request.method === "POST" && url.pathname === "/api/packs/buy") {
    if (!user) return json({ error: "Connecte-toi pour acheter un booster." }, 401);
    const cost = SKIP_COST;
    refreshBoosters(user);
    if ((Number(user.boosters) || 0) >= MAX_BOOSTERS) {
      return json({ error: "Ta réserve est pleine (" + MAX_BOOSTERS + " boosters). Ouvre-en un avant d'en acheter un autre.", user: publicUser(user), cost, full: true }, 400);
    }
    if ((Number(user.coins) || 0) < cost) {
      return json({ error: "Il te faut " + formatTix(cost) + " tix pour acheter un booster.", user: publicUser(user), cost }, 400);
    }
    user.coins = (Number(user.coins) || 0) - cost;
    user.boosters = (Number(user.boosters) || 0) + 1;
    await saveDb();
    return json({ user: publicUser(user), paid: cost });
  }

  /* Pack ×10 : 10 boosters ouverts tout de suite pour 3 000 tix. Chaque
     booster a sa propre chance de god pack et remplit la collection. */
  if (request.method === "POST" && url.pathname === "/api/packs/bundle") {
    if (!user) return json({ error: "Connecte-toi pour ouvrir le pack ×10." }, 401);
    const body = await readBody(request);
    const pack = packById(body && body.pack);
    refreshBoosters(user);
    if ((Number(user.coins) || 0) < BUNDLE_COST) {
      return json({ error: "Il te faut " + formatTix(BUNDLE_COST) + " tix pour ouvrir " + BUNDLE_COUNT + " boosters.", user: publicUser(user), cost: BUNDLE_COST }, 400);
    }
    user.coins = (Number(user.coins) || 0) - BUNDLE_COST;
    const packs = [];
    for (let i = 0; i < BUNDLE_COUNT; i += 1) {
      packs.push(grantPack(user, pack));
    }
    await saveDb();
    return json({ packs, pack: pack.id, user: publicUser(user), paid: BUNDLE_COST });
  }

  if (request.method === "POST" && url.pathname === "/api/solo") {
    if (!user) return json({ error: "Connecte-toi pour jouer." }, 401);
    const body = await readBody(request);
    if (!body || typeof body.win !== "boolean") return json({ error: "Résultat invalide." }, 400);
    const difficulty = String(body.difficulty || "normal");
    const table = Object.prototype.hasOwnProperty.call(SOLO_DIFFICULTIES, difficulty) ? SOLO_DIFFICULTIES[difficulty] : null;
    if (!table) return json({ error: "Difficulté inconnue." }, 400);
    const now = Date.now();
    if (now - (user.lastSoloAt || 0) < SOLO_COOLDOWN) {
      return json({ user: publicUser(user), reward: 0, cooldown: true, difficulty });
    }
    user.lastSoloAt = now;
    const reward = body.win ? table.win : table.lose;
    user.coins += reward;
    if (body.win) {
      user.wins = (Number(user.wins) || 0) + 1;
      bumpQuest(user, "wins", 1);
    } else user.losses = (Number(user.losses) || 0) + 1;
    await saveDb();
    return json({ user: publicUser(user), reward, difficulty });
  }

  if (request.method === "POST" && url.pathname === "/api/quests/claim") {
    if (!user) return json({ error: "Connecte-toi pour récupérer ta récompense." }, 401);
    const body = await readBody(request);
    const id = String((body && body.id) || "");
    const def = QUEST_DEFS.find((quest) => quest.id === id);
    if (!def) return json({ error: "Quête inconnue." }, 400);
    const quests = ensureQuests(user);
    const progress = Number(quests[def.key]) || 0;
    if (progress < def.target) return json({ error: "Cette quête n'est pas encore terminée.", user: publicUser(user) }, 400);
    if (quests.claimed[def.id]) return json({ error: "Récompense déjà récupérée.", user: publicUser(user) }, 400);
    quests.claimed[def.id] = true;
    user.coins = (Number(user.coins) || 0) + def.reward;
    await saveDb();
    return json({ ok: true, quest: def.id, reward: def.reward, user: publicUser(user) });
  }

  if (request.method === "POST" && url.pathname === "/api/profile/title") {
    if (!user) return json({ error: "Connecte-toi pour choisir un titre." }, 401);
    const body = await readBody(request);
    const id = body && body.title != null ? String(body.title) : "";
    if (id && !titleInfo(id)) return json({ error: "Ce titre n'existe pas." }, 400);
    if (id && !titleUnlocked(user, id)) return json({ error: "Ce titre n'est pas encore débloqué." }, 400);
    user.title = id;
    await saveDb();
    return json({ user: publicUser(user) });
  }

  if (request.method === "POST" && url.pathname === "/api/cards/variant") {
    if (!user) return json({ error: "Connecte-toi pour changer de version." }, 401);
    const body = await readBody(request);
    const id = String((body && body.card) || "");
    const card = TCG_BY_ID[id];
    if (!card) return json({ error: "Carte inconnue." }, 404);
    const variant = String((body && body.variant) || "") || "base";
    if (variant !== "base" && !TCG_VARIANTS[variant]) return json({ error: "Finition inconnue." }, 400);
    if (versionCount(user, id, variant) < 1) return json({ error: "Tu ne possèdes pas cette version." }, 400);
    user.active[id] = variant;
    await saveDb();
    return json({ user: publicUser(user) });
  }

  /* Vente d'un doublon : seulement s'il reste une autre copie de la même version. */
  if (request.method === "POST" && url.pathname === "/api/cards/sell") {
    if (!user) return json({ error: "Connecte-toi pour vendre une carte." }, 401);
    const body = await readBody(request);
    const id = String((body && body.card) || "");
    const card = TCG_BY_ID[id];
    if (!card) return json({ error: "Carte inconnue." }, 404);
    if (card.adminOnly) return json({ error: "Les cartes Admin ne se vendent pas.", user: publicUser(user) }, 400);
    const variant = String((body && body.variant) || "") || "base";
    const bag = copiesOf(user, id);
    if ((Number(bag[variant]) || 0) < 2) {
      return json({ error: "Cette version n'a pas de doublon à vendre." }, 400);
    }
    const price = sellPrice(card, variant);
    bag[variant] = (Number(bag[variant]) || 0) - 1;
    if (!bag[variant]) delete bag[variant];
    user.coins = (Number(user.coins) || 0) + price;
    await saveDb();
    return json({ user: publicUser(user), price, left: versionCount(user, id, variant) });
  }

  /* Vente de la seule copie d'une version : la carte quitte la collection
     (ainsi que l'équipe, la version active et les titres devenus invalides).
     Le client n'envoie la demande qu'après deux confirmations. */
  if (request.method === "POST" && url.pathname === "/api/cards/sell-last") {
    if (!user) return json({ error: "Connecte-toi pour vendre une carte." }, 401);
    const body = await readBody(request);
    if (!body || body.confirm !== true) {
      return json({ error: "Confirme la vente de ta seule copie." }, 400);
    }
    const id = String(body.card || "");
    const card = TCG_BY_ID[id];
    if (!card) return json({ error: "Carte inconnue." }, 404);
    if (card.adminOnly) return json({ error: "Les cartes Admin ne se vendent pas.", user: publicUser(user) }, 400);
    const variant = String(body.variant || "") || "base";
    if (variant !== "base" && !TCG_VARIANTS[variant]) return json({ error: "Finition inconnue." }, 400);
    const bag = copiesOf(user, id);
    const count = Number(bag[variant]) || 0;
    if (count < 1) return json({ error: "Tu ne possèdes pas cette version.", user: publicUser(user) }, 400);
    if (count > 1) return json({ error: "Cette version a un doublon : vends un doublon.", user: publicUser(user) }, 400);
    const price = sellPrice(card, variant);
    delete bag[variant];
    const left = Object.keys(bag).filter((key) => (Number(bag[key]) || 0) > 0).length;
    const soldOut = left === 0;
    const inTeam = Array.isArray(user.team) && user.team.indexOf(id) !== -1;
    if (soldOut) {
      delete user.copies[id];
      user.owned = (Array.isArray(user.owned) ? user.owned : []).filter((ownedId) => ownedId !== id);
      if (user.active && typeof user.active === "object") delete user.active[id];
      if (inTeam) user.team = user.team.filter((teamId) => teamId !== id);
      if (user.title && !titleUnlocked(user, user.title)) user.title = "";
    } else if (user.active && user.active[id] === variant) {
      user.active[id] = bestVersion(user, id);
    }
    user.coins = (Number(user.coins) || 0) + price;
    await saveDb();
    return json({ user: publicUser(user), price, soldOut, removedFromTeam: soldOut && inTeam });
  }

  /* Vente de tous les doublons : garde une copie de chaque version possédée. */
  if (request.method === "POST" && url.pathname === "/api/cards/sell-all") {
    if (!user) return json({ error: "Connecte-toi pour vendre une carte." }, 401);
    let sold = 0;
    let total = 0;
    Object.keys(user.copies || {}).forEach((id) => {
      const card = TCG_BY_ID[id];
      const bag = user.copies[id];
      if (!card || !bag || typeof bag !== "object" || card.adminOnly) return;
      Object.keys(bag).forEach((variant) => {
        const count = Number(bag[variant]) || 0;
        if (count < 2) return;
        const extra = count - 1;
        bag[variant] = 1;
        sold += extra;
        total += extra * sellPrice(card, variant);
      });
    });
    if (!sold) return json({ error: "Aucun doublon à vendre." }, 400);
    user.coins = (Number(user.coins) || 0) + total;
    await saveDb();
    return json({ user: publicUser(user), sold, total });
  }

  if (request.method === "GET" && url.pathname.startsWith("/api/players/")) {
    let wanted = "";
    try {
      wanted = decodeURIComponent(url.pathname.slice("/api/players/".length));
    } catch (error) {
      return json({ error: "Joueur introuvable." }, 404);
    }
    if (!wanted) return json({ error: "Joueur introuvable." }, 404);
    const account = findByName(wanted);
    if (!account || isBanned(account)) return json({ error: "Joueur introuvable." }, 404);
    const list = rankedUsers();
    const rank = list.indexOf(account) + 1;
    const publicOwned = cardsOf(account);
    const rarities = {};
    publicOwned.forEach((id) => {
      const card = TCG_BY_ID[id];
      if (!card) return;
      rarities[card.rarity] = (rarities[card.rarity] || 0) + 1;
    });
    return json({
      player: {
        name: account.name,
        title: account.title || "",
        titleName: titleLabel(account),
        wins: Number(account.wins) || 0,
        losses: Number(account.losses) || 0,
        pvpWins: Number(account.pvpWins) || 0,
        pvpLosses: Number(account.pvpLosses) || 0,
        cards: publicOwned.length,
        coins: Number(account.coins) || 0,
        packsOpened: Number(account.packsOpened) || 0,
        createdAt: account.createdAt,
        rank,
        total: list.length,
        rarities,
        team: (Array.isArray(account.team) ? account.team : []).filter((id) => TCG_BY_ID[id])
      }
    });
  }

  if (request.method === "GET" && url.pathname === "/api/leaderboard") {
    const ranked = rankedUsers();
    const top = ranked
      .slice(0, 50)
      .map((account) => ({
        name: account.name,
        coins: Number(account.coins) || 0,
        cards: cardsOf(account).length,
        wins: Number(account.wins) || 0,
        losses: Number(account.losses) || 0,
        pvpWins: Number(account.pvpWins) || 0,
        pvpLosses: Number(account.pvpLosses) || 0,
        createdAt: account.createdAt,
        title: account.title && titleInfo(account.title) ? account.title : "",
        titleName: titleLabel(account)
      }));
    return json({ top, online: clients.size, total: ranked.length });
  }

  /* ---------------- cadeaux ---------------- */

  /* Envoi de tix entre joueurs : le montant part du solde de l'expéditeur et
     arrive tout de suite dans celui du joueur choisi. */
  if (request.method === "POST" && url.pathname === "/api/tix/send") {
    if (!user) return json({ error: "Connecte-toi pour envoyer des tix." }, 401);
    const body = await readBody(request);
    if (!body) return json({ error: "Requête invalide." }, 400);
    const name = String(body.name || "").trim();
    const amount = Math.trunc(Number(body.amount) || 0);
    if (!name) return json({ error: "Choisis un joueur." }, 400);
    if (!Number.isFinite(amount) || amount < 1) return json({ error: "Indique un montant positif." }, 400);
    if (amount > 1000000) return json({ error: "Maximum 1 000 000 tix par envoi." }, 400);
    const target = findByName(name);
    if (!target || isBanned(target)) return json({ error: "Joueur introuvable." }, 404);
    if (target.id === user.id) return json({ error: "Tu ne peux pas t'envoyer des tix." }, 400);
    const balance = Number(user.coins) || 0;
    if (balance < amount) return json({ error: "Tu n'as pas assez de tix.", user: publicUser(user) }, 400);
    user.coins = balance - amount;
    target.coins = (Number(target.coins) || 0) + amount;
    await saveDb();
    return json({ user: publicUser(user), sent: amount, to: target.name });
  }

  if (request.method === "GET" && url.pathname === "/api/gifts") {
    if (!user) return json({ error: "Connecte-toi." }, 401);
    return json({ gifts: (user.gifts || []).map((gift) => ({ ...gift })) });
  }

  if (request.method === "POST" && url.pathname === "/api/gifts/open") {
    if (!user) return json({ error: "Connecte-toi." }, 401);
    const body = await readBody(request);
    if (!body) return json({ error: "Requête invalide." }, 400);
    if (refreshBoosters(user)) await saveDb();
    const list = Array.isArray(user.gifts) ? user.gifts : [];
    const all = body.all === true;
    const id = String(body.id || "");
    const targets = all ? list.slice() : list.filter((gift) => gift.id === id);
    if (!targets.length) return json({ error: "Cadeau introuvable." }, 404);
    /* La réserve est plafonnée à six boosters : les boosters en trop restent
       dans le cadeau jusqu'à ce que le joueur ouvre un booster. */
    let tix = 0;
    let boosters = 0;
    let room = Math.max(0, MAX_BOOSTERS - (Number(user.boosters) || 0));
    let left = 0;
    const kept = new Map();
    for (const gift of targets) {
      const giftTix = Math.max(0, Number(gift.tix) || 0);
      const giftBoosters = Math.max(0, Number(gift.boosters) || 0);
      const take = Math.min(giftBoosters, room);
      const rest = giftBoosters - take;
      if (giftTix <= 0 && take <= 0 && rest > 0) {
        left += rest;
        kept.set(gift.id, Object.assign({}, gift, { tix: 0, boosters: rest }));
        continue;
      }
      user.coins = Math.max(0, (Number(user.coins) || 0) + giftTix);
      user.boosters = (Number(user.boosters) || 0) + take;
      room -= take;
      tix += giftTix;
      boosters += take;
      left += rest;
      if (rest > 0) kept.set(gift.id, Object.assign({}, gift, { tix: 0, boosters: rest }));
    }
    if (!tix && !boosters && left > 0) {
      return json({ error: "Ta réserve est pleine (" + MAX_BOOSTERS + " boosters). Ouvre-en un pour recevoir les boosters en cadeau.", user: publicUser(user), full: true }, 400);
    }
    const nextGifts = [];
    for (const gift of list) {
      if (kept.has(gift.id)) nextGifts.push(kept.get(gift.id));
      else if (targets.indexOf(gift) === -1) nextGifts.push(gift);
    }
    const opened = targets.filter((gift) => !kept.has(gift.id)).length;
    user.gifts = nextGifts;
    await saveDb();
    return json({
      user: publicUser(user),
      opened,
      granted: { tix, boosters },
      left,
      gifts: (user.gifts || []).map((gift) => ({ ...gift }))
    });
  }

  /* ---------------- administration (administrateurs uniquement) ---------------- */

  if (request.method === "GET" && url.pathname === "/api/admin") {
    if (!user) return json({ error: "Connecte-toi." }, 401);
    if (!isAdmin(user)) return json({ error: "Accès réservé à l'administrateur." }, 403);
    const users = Object.values(db.users)
      .map(adminRow)
      .sort((a, b) => b.coins - a.coins || String(a.name).localeCompare(String(b.name), "fr"));
    const totals = users.reduce(
      (acc, row) => {
        acc.coins += row.coins;
        acc.cards += row.cards;
        acc.pvpWins += row.pvpWins;
        acc.pvpLosses += row.pvpLosses;
        acc.wins += row.wins;
        acc.losses += row.losses;
        return acc;
      },
      { coins: 0, cards: 0, pvpWins: 0, pvpLosses: 0, wins: 0, losses: 0 }
    );
    totals.players = users.length;
    totals.banned = users.filter((row) => row.banned).length;
    totals.maxBoosters = MAX_BOOSTERS;
    return json({ users, totals, online: clients.size, site: siteConfig(), backups: backupInfo(), log: adminLogView(), logCount: adminLogCount() });
  }

  /* Export complet des comptes (sauvegarde manuelle), réservé à l'admin. */
  if (request.method === "GET" && url.pathname === "/api/admin/export") {
    if (!user) return json({ error: "Connecte-toi." }, 401);
    if (!isAdmin(user)) return json({ error: "Accès réservé à l'administrateur." }, 403);
    logAdmin(user, "export", {});
    await saveDb().catch(() => {});
    const stamp = questDay().replace(/-/g, "");
    return new Response(JSON.stringify(db, null, 2), {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "content-disposition": 'attachment; filename="blox-tcg-comptes-' + stamp + '.json"',
        "cache-control": "no-store"
      }
    });
  }

  if (request.method === "POST" && url.pathname === "/api/admin/grant") {
    if (!user) return json({ error: "Connecte-toi." }, 401);
    if (!isAdmin(user)) return json({ error: "Accès réservé à l'administrateur." }, 403);
    const body = await readBody(request);
    if (!body) return json({ error: "Requête invalide." }, 400);
    const tix = Math.trunc(Number(body.tix) || 0);
    const boosters = Math.trunc(Number(body.boosters) || 0);
    const message = String(body.message || "").trim().slice(0, 200);
    if (tix < 0 || boosters < 0) return json({ error: "Indique des nombres positifs." }, 400);
    if (!tix && !boosters) return json({ error: "Choisis des tix ou des boosters." }, 400);
    if (tix > 100000) return json({ error: "Maximum 100 000 tix par envoi." }, 400);
    if (boosters > 100) return json({ error: "Maximum 100 boosters par envoi." }, 400);
    if (body.all === true) {
      let count = 0;
      for (const account of Object.values(db.users)) {
        addGift(account, tix, boosters, user.name, message);
        count += 1;
      }
      logAdmin(user, "grant-all", { count, tix, boosters, message });
      await saveDb();
      return json({ all: true, gift: true, count, tix, boosters });
    }
    const target = findByName(String(body.name || "").trim());
    if (!target) return json({ error: "Joueur introuvable." }, 404);
    addGift(target, tix, boosters, user.name, message);
    logAdmin(user, "grant", { target: target.name, tix, boosters, message });
    await saveDb();
    return json({ gift: true, user: adminRow(target) });
  }

  /* Bannir/débannir un compte ou retirer des tix et des boosters. */
  if (request.method === "POST" && url.pathname === "/api/admin/account") {
    if (!user) return json({ error: "Connecte-toi." }, 401);
    if (!isAdmin(user)) return json({ error: "Accès réservé à l'administrateur." }, 403);
    const body = await readBody(request);
    if (!body) return json({ error: "Requête invalide." }, 400);
    const target = findByName(String(body.name || "").trim());
    if (!target) return json({ error: "Joueur introuvable." }, 404);
    const action = String(body.action || "");

    if (action === "ban" || action === "unban") {
      if (isAdmin(target)) return json({ error: "Impossible de bannir le compte administrateur." }, 400);
      if (action === "ban") {
        target.banned = true;
        target.bannedAt = Date.now();
        target.bannedBy = user.name;
        let removedSessions = 0;
        for (const [sessionToken, ownerId] of Object.entries(sessions)) {
          if (ownerId === target.id) {
            delete sessions[sessionToken];
            removedSessions += 1;
          }
        }
        if (removedSessions) await saveSessions();
        leaveRoom(target.id, false);
        const socket = clients.get(target.id);
        if (socket) {
          try {
            sendTo(target.id, { type: "pvp:error", message: "Ton compte est banni." });
            socket.close(4003, "Compte banni");
          } catch (error) {
            /* socket déjà fermée */
          }
        }
      } else {
        target.banned = false;
        target.bannedAt = 0;
        target.bannedBy = "";
      }
      logAdmin(user, action === "ban" ? "ban" : "unban", { target: target.name });
      await saveDb();
      return json({ action, user: adminRow(target) });
    }

    if (action === "deduct") {
      const tix = Math.max(0, Math.trunc(Number(body.tix) || 0));
      const boosters = Math.max(0, Math.trunc(Number(body.boosters) || 0));
      if (!tix && !boosters) return json({ error: "Choisis des tix ou des boosters à retirer." }, 400);
      if (tix > 100000) return json({ error: "Maximum 100 000 tix retirés par action." }, 400);
      if (boosters > 100) return json({ error: "Maximum 100 boosters retirés par action." }, 400);
      const coinsBefore = Number(target.coins) || 0;
      const boostersBefore = Number(target.boosters) || 0;
      target.coins = Math.max(0, coinsBefore - tix);
      target.boosters = Math.max(0, boostersBefore - boosters);
      const removed = { tix: coinsBefore - target.coins, boosters: boostersBefore - target.boosters };
      logAdmin(user, "deduct", { target: target.name, tix: removed.tix, boosters: removed.boosters, askedTix: tix, askedBoosters: boosters });
      await saveDb();
      return json({ action, user: adminRow(target), removed, requested: { tix, boosters } });
    }

    return json({ error: "Action inconnue." }, 400);
  }

  if (request.method === "POST" && url.pathname === "/api/admin/maintenance") {
    if (!user) return json({ error: "Connecte-toi." }, 401);
    if (!isAdmin(user)) return json({ error: "Accès réservé à l'administrateur." }, 403);
    const body = await readBody(request);
    if (!body || typeof body.maintenance !== "boolean") return json({ error: "Requête invalide." }, 400);
    db.site = { maintenance: body.maintenance, updatedAt: Date.now(), updatedBy: user.name };
    logAdmin(user, "maintenance", { on: body.maintenance });
    await saveDb();
    if (body.maintenance) {
      for (const [userId, socket] of clients) {
        const account = db.users[userId];
        if (account && !isAdmin(account)) {
          try {
            sendTo(userId, { type: "pvp:error", message: "Le site est en maintenance. Reviens bientôt !" });
            socket.close(4001, "Maintenance");
          } catch (error) {
            /* socket déjà fermée */
          }
        }
      }
    }
    return json({ site: siteConfig() });
  }

  return json({ error: "Route inconnue." }, 404);
}

const TEXT_EXT = { ".html": 1, ".js": 1, ".css": 1, ".svg": 1, ".json": 1 };
const gzipCache = new Map();

function gzipBody(target, file) {
  const key = target + ":" + file.lastModified + ":" + file.size;
  const cached = gzipCache.get(key);
  if (cached) return cached;
  let buf;
  try {
    buf = Bun.gzipSync(new Uint8Array(fs.readFileSync(target)));
  } catch {
    return null;
  }
  if (gzipCache.size > 80) gzipCache.clear();
  gzipCache.set(key, buf);
  return buf;
}

function serveStatic(url, request) {
  if (url.pathname === "/" ) {
    return Response.redirect("/tcg/", 302);
  }
  if (url.pathname === "/tcg") {
    return Response.redirect("/tcg/", 302);
  }
  if (!url.pathname.startsWith("/tcg/")) {
    return new Response("Introuvable.", { status: 404 });
  }
  let relative = "";
  try {
    relative = decodeURIComponent(url.pathname.slice("/tcg/".length));
  } catch (error) {
    return new Response("Introuvable.", { status: 404 });
  }
  if (!relative) {
    const file = Bun.file(path.join(ROOT, "index.html"));
    return new Response(file, { headers: { "content-type": MIME[".html"], "cache-control": "no-cache" } });
  }
  if (relative.startsWith(".") || relative.includes("/.") || relative === "server.js" || relative.endsWith(".json")) {
    return new Response("Introuvable.", { status: 404 });
  }
  const target = path.resolve(ROOT, relative);
  if (!target.startsWith(ROOT + path.sep)) {
    return new Response("Introuvable.", { status: 404 });
  }
  const file = Bun.file(target);
  if (!file.size) return new Response("Introuvable.", { status: 404 });
  const ext = path.extname(target).toLowerCase();
  const headers = {
    "content-type": MIME[ext] || "application/octet-stream",
    "cache-control": TEXT_EXT[ext] ? "no-cache" : "public, max-age=86400",
    "vary": "accept-encoding",
    "x-content-type-options": "nosniff"
  };
  if (TEXT_EXT[ext] && /\bgzip\b/.test(request.headers.get("accept-encoding") || "")) {
    const body = gzipBody(target, file);
    if (body) {
      headers["content-encoding"] = "gzip";
      return new Response(body, { headers });
    }
  }
  return new Response(file, { headers });
}

await ensureFiles();
console.log("Sauvegarde des comptes : " + (backupFileList().slice(-1)[0] || "aucune"));

const server = Bun.serve({
  hostname: HOST,
  port: PORT,
  async fetch(request, serverRef) {
    const url = new URL(request.url);

    if (url.pathname === "/ws") {
      const token = url.searchParams.get("token") || "";
      const account = findByToken(token);
      if (!account) return new Response("Session invalide.", { status: 401 });
      if (isBanned(account)) return new Response("Compte banni.", { status: 403 });
      if (maintenanceOn() && !isAdmin(account)) return new Response("Maintenance en cours.", { status: 503 });
      const upgraded = serverRef.upgrade(request, { data: { userId: account.id, token } });
      if (upgraded) return;
      return new Response("Connexion impossible.", { status: 400 });
    }

    if (url.pathname.startsWith("/api/")) {
      try {
        return await handleApi(request, url);
      } catch (error) {
        console.error("API error", error);
        return json({ error: "Erreur du serveur." }, 500);
      }
    }

    return serveStatic(url, request);
  },
  websocket: {
    open(ws) {
      const userId = ws.data.userId;
      const previous = clients.get(userId);
      clients.set(userId, ws);
      if (previous && previous !== ws) {
        try {
          previous.close(4000, "Nouvelle connexion");
        } catch (error) {
          /* déjà fermée */
        }
      }
      notifyOnline();
    },
    message(ws, raw) {
      let msg = null;
      try {
        msg = JSON.parse(String(raw));
      } catch (error) {
        return;
      }
      if (!msg || typeof msg.type !== "string") return;
      if (msg.type === "pvp:quick" || msg.type === "pvp:action" || msg.type === "pvp:leave") {
        handlePvpMessage(ws, msg);
      }
    },
    close(ws) {
      const userId = ws.data.userId;
      if (clients.get(userId) === ws) {
        clients.delete(userId);
        leaveRoom(userId, false);
      }
      notifyOnline();
    }
  }
});

setInterval(() => {
  const now = Date.now();
  for (const room of rooms.values()) {
    if (room.status === "waiting" && now - room.createdAt > 30 * 60 * 1000) {
      leaveRoom(room.hostId, true);
    }
  }
}, 60 * 1000);

/* Sauvegarde automatique des comptes toutes les heures. */
setInterval(() => {
  writeBackup();
}, 60 * 60 * 1000);

console.log("Blox TCG : http://" + HOST + ":" + PORT + "/tcg/");
console.log("Comptes : " + Object.keys(db.users).length + " · boosters : " + PACKS.length);
console.log("Serveur prêt. Ctrl+C pour arrêter.");
