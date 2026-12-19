#!/usr/bin/env bun
/* Blox TCG — remplace dans la Série 2 les jeux trop proches d'un jeu de la
   Série 1 (ou d'un autre jeu de la Série 2). Les numéros et les raretés des
   cartes concernées ne changent pas ; seuls les jeux concernés sont échangés
   contre de nouveaux jeux Roblox.
   Lancer :  bun tcg/tools/fix-series2.mjs
   Écrit :   tcg/cards-series2.js                                            */

import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { duplicateReason, raw } from "./dupcheck.mjs";

const require = createRequire(import.meta.url);
const { TCG_SERIES1_CARDS, TCG_SERIES2_CARDS: current } = require("../data.js");
const { TCG_WEB_CARDS } = require("../cards-web.js");

const UA = { "User-Agent": "BloxTCG/1.0 (fan project; card generator)" };

const SEARCHES = [
  ["simu", "simulator"], ["simu", "pet simulator"], ["simu", "clicker"], ["simu", "tower defense"],
  ["simu", "tycoon"], ["simu", "farm"], ["simu", "restaurant"], ["simu", "racing"], ["simu", "miner"],
  ["simu", "idle"], ["simu", "rng"], ["simu", "luck"], ["simu", "merge"],
  ["creatif", "roleplay"], ["creatif", "city"], ["creatif", "build"], ["creatif", "dress up"],
  ["creatif", "hangout"], ["creatif", "life"], ["creatif", "town"], ["creatif", "family"],
  ["creatif", "school"], ["creatif", "bakery"],
  ["aventure", "obby"], ["aventure", "parkour"], ["aventure", "adventure"], ["aventure", "island"],
  ["aventure", "escape"], ["aventure", "pirate"], ["aventure", "rpg"], ["aventure", "dragon"],
  ["aventure", "quest"], ["aventure", "ship"],
  ["combat", "battlegrounds"], ["combat", "fighting"], ["combat", "sword"], ["combat", "katana"],
  ["combat", "pvp"], ["combat", "shooter"], ["combat", "anime"], ["combat", "hero"], ["combat", "arena"],
  ["combat", "ninja"], ["combat", "battle"], ["combat", "wars"],
  ["survie", "survival"], ["survie", "zombie"], ["survie", "disaster"], ["survie", "apocalypse"],
  ["survie", "raft"], ["survie", "camping"], ["survie", "wild"],
  ["horreur", "horror"], ["horreur", "scary"], ["horreur", "backrooms"], ["horreur", "ghost"],
  ["horreur", "monster"], ["horreur", "nightmare"], ["horreur", "creepy"]
];

const TAGLINES = {
  aventure: ["Cours, saute, recommence.", "Le parcours ne pardonne pas.", "Un saut de plus et tu y es.", "Chaque plateforme est un piège.", "Le bout du chemin se mérite.", "La carte est encore plus grande.", "Suis la lumière, trouve la sortie.", "Un pas de travers et tout s'arrête."],
  combat: ["Vise juste avant l'autre.", "Un seul tour peut tout changer.", "Le dernier debout gagne.", "La pression monte vite ici.", "Ta lame ne tremble pas.", "Pas de pitié dans l'arène.", "Chaque coup compte.", "Le prochain round est pour toi."],
  survie: ["Tiens bon quand tout tombe.", "Le sol tremble encore.", "Cours, il arrive.", "Le refuge est loin.", "Un abri, et tu survis.", "La nuit sera longue.", "Trouve de l'eau, trouve un toit.", "Chaque ressource compte."],
  horreur: ["Ne regarde pas derrière toi.", "La porte était fermée.", "Il connaît le chemin.", "La lampe faiblit.", "Le bruit vient de ta gauche.", "Ne fais pas de bruit.", "Le couloir n'a pas de fin.", "Quelqu'un t'attend au sous-sol."],
  creatif: ["Construis, décore, recommence.", "Ta ville, tes règles.", "Ici, tout se construit.", "Un bloc après l'autre.", "Ta maison, ton style.", "Invente ta propre histoire.", "Le quartier est à toi.", "Chaque détail a son charme."],
  simu: ["Farm, farm, encore farm.", "Le compteur ne s'arrête jamais.", "Une récolte, un empire.", "Les chiffres montent vite.", "Encore un coup, tu es riche.", "La fortune sourit aux patients.", "Un clic de plus et tu exploses.", "Le prochain palier est proche."]
};

const QUOTES = {
  aventure: ["Le temps est ton seul ennemi.", "Un saut raté et tout s'arrête.", "Personne ne t'attend en haut.", "La sortie est encore loin.", "Le chemin se mérite."],
  combat: ["La victoire ne se partage pas.", "Frappe le premier, frappe fort.", "Chaque duel laisse une marque.", "Un round, une légende.", "Le dernier debout rit."],
  survie: ["Le dernier round est le plus long.", "Le danger ne dort jamais.", "Survivre, c'est déjà gagner.", "Le refuge tient encore.", "La nuit ne pardonne pas."],
  horreur: ["La lampe ne suffit pas.", "Il te suit depuis le début.", "Le silence n'est pas bon signe.", "Ne ouvre pas cette porte.", "Le bruit vient du grenier."],
  creatif: ["Ma base, ma loi.", "Ici, je décide de tout.", "Une ville ne se construit pas seule.", "Mon style, mon monde.", "Un bloc de plus ne fait pas de mal."],
  simu: ["Encore une seconde de farm.", "Le temps, c'est de l'argent.", "Un de plus et j'arrête.", "Les chiffres ne mentent pas.", "La récolte sera belle."]
};

const MOVES = {
  aventure: ["Saut périlleux", "Course en avant", "Plateforme piégée", "Glissade", "Rebond", "Chute contrôlée", "Ligne d'arrivée", "Ascension", "Double saut", "Tyrolienne"],
  combat: ["Frappe rapide", "Combo", "Charge", "Blocage", "Contre-attaque", "Coup critique", "Assaut", "Lame croisée", "Estoc", "Tourbillon"],
  survie: ["Abri de fortune", "Ration", "Appel à l'aide", "Dernier souffle", "Campement", "Planque", "Barricade", "Signal de détresse", "Feu de camp", "Piège"],
  horreur: ["Cri dans le noir", "Porte claquée", "Cache-cache", "Rire lointain", "Traque", "Ombre", "Couloir sombre", "Sursaut", "Chuchotement", "Grincement"],
  creatif: ["Mur de briques", "Décoration", "Plan de la ville", "Coup de peinture", "Construction", "Clôture", "Toit solide", "Mobilier", "Jardin", "Vitrine"],
  simu: ["Récolte", "Achat en gros", "Click rapide", "Bonus d'xp", "Mutation", "Coffre", "Automatisation", "Boost", "Récolte dorée", "Pluie de tix"]
};

const PASSIVES = {
  aventure: { key: "armor", base: 2, name: "Agilité", text: (v) => `Subit ${v} dégâts de moins sur chaque attaque.` },
  combat: { key: "power", base: 3, name: "Acharnement", text: (v) => `+${v} dégâts sur chaque attaque.` },
  survie: { key: "shieldStart", base: 9, name: "Abri", text: (v) => `Commence le combat avec ${v} de bouclier.` },
  horreur: { key: "armor", base: 2, name: "Sang-froid", text: (v) => `Subit ${v} dégâts de moins sur chaque attaque.` },
  creatif: { key: "shieldStart", base: 10, name: "Bâtisseur", text: (v) => `Commence le combat avec ${v} de bouclier.` },
  simu: { key: "regen", base: 4, name: "Rendement", text: (v) => `Soigne ${v} PV à la fin de ton tour.` }
};

const ART_SCENES = ["town", "pizza", "confetti", "obby", "neon", "space", "storm", "city", "pool", "sea", "runway", "garden", "horror", "temple", "lab", "portal"];
const ART_HATS = ["ears", "cap", "chef", "party", "helmet", "beanie", "crown", "bunny", "antennae", "none", "hood", "halo", "straw"];
const ART_PROPS = ["pet", "key", "pizza", "balloon", "none", "coin", "rod", "bee", "sword", "orb", "flower"];
const ART_FACES = ["happy", "chill", "grin", "scared", "angry", "monster", "glow"];
const ART_BG = [
  ["#E0F2FE", "#A5DDFC"], ["#FEF3C7", "#FBD34D"], ["#FCE7F3", "#F9A8D4"],
  ["#D1FAE5", "#86EFAC"], ["#EDE9FE", "#C4B5FD"], ["#FFE4D6", "#FFAE93"],
  ["#E0F7FA", "#7DD3FC"], ["#1E1B4B", "#4F46E5"]
];

const RARITY_POWER = { commune: 0, rare: 4, epique: 9, legendaire: 15, mythique: 21 };
const RARITY_HP = { commune: 0, rare: 5, epique: 9, legendaire: 13, mythique: 16 };

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rngFrom(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rand, list) {
  return list[Math.floor(rand() * list.length) % list.length];
}

async function getJson(url) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const res = await fetch(url, { headers: UA });
      if (res.ok) return await res.json();
      if (res.status === 429) {
        await new Promise((r) => setTimeout(r, 1500));
        continue;
      }
    } catch (error) {
      await new Promise((r) => setTimeout(r, 800));
    }
  }
  return null;
}

function keyName(name) {
  return raw(name);
}

function cleanName(rawName) {
  const original = String(rawName || "");
  let name = original
    .replace(/\p{Extended_Pictographic}/gu, " ")
    .replace(/[\uFE0F\u200D\u{1F3FB}-\u{1F3FF}]/gu, "")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[|•·★☆]+/g, " ")
    .replace(/^\s*\+\d+\s+/, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[\s:,\-–—]+$/, "")
    .trim();
  if (name.length < 3) name = original.replace(/\p{Extended_Pictographic}/gu, "").replace(/\s+/g, " ").trim();
  name = name.replace(/^[\s:,&+.\-–—]+/, "").trim();
  if (name.length > 30) {
    name = name.slice(0, 30);
    const cut = name.lastIndexOf(" ");
    if (cut > 14) name = name.slice(0, cut);
  }
  return name.replace(/[\s:,&+.\-–—]+$/, "").trim();
}

function slug(name, universeId) {
  const base = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24)
    .replace(/-+$/, "");
  return "s2-" + (base || "jeu") + "-" + String(universeId).slice(-5);
}

async function collectGames() {
  const found = new Map();
  for (const [family, term] of SEARCHES) {
    const url = "https://apis.roblox.com/search-api/omni-search?searchQuery=" + encodeURIComponent(term) +
      "&sessionId=" + Math.floor(Math.random() * 1e9) + "&pageType=all";
    const data = await getJson(url);
    const groups = (data && data.searchResults) || [];
    for (const group of groups) {
      for (const item of group.contents || []) {
        if (group.contentGroupType !== "Game") continue;
        if (!item.universeId) continue;
        if (found.has(item.universeId)) continue;
        const name = cleanName(item.name);
        if (!name || name.length < 3) continue;
        if (!/[a-z]{3}/i.test(name)) continue;
        if (/place$/i.test(name) && (item.playerCount || 0) < 50) continue;
        found.set(item.universeId, {
          universeId: item.universeId,
          name,
          players: item.playerCount || 0,
          family
        });
      }
    }
    await new Promise((r) => setTimeout(r, 120));
  }
  return [...found.values()].sort((a, b) => b.players - a.players);
}

async function loadShots(ids) {
  const shots = new Map();
  for (let i = 0; i < ids.length; i += 25) {
    const chunk = ids.slice(i, i + 25).join(",");
    const data = await getJson(
      "https://thumbnails.roblox.com/v1/games/multiget/thumbnails?universeIds=" + chunk +
      "&size=480x270&format=Png&countPerUniverse=1&defaults=true"
    );
    for (const entry of (data && data.data) || []) {
      const url = entry && entry.thumbnails && entry.thumbnails[0] && entry.thumbnails[0].imageUrl;
      if (url) shots.set(entry.universeId, url);
    }
    await new Promise((r) => setTimeout(r, 180));
  }
  return shots;
}

function makeCard(game, slot, shot) {
  const rand = rngFrom(hash(game.name + ":" + game.universeId));
  const family = game.family;
  const rarity = slot.rarity;
  const index = Number(slot.no) - 1;
  const no = String(index + 1).padStart(3, "0");
  const hp = 95 + RARITY_HP[rarity] + Math.floor(rand() * 12);
  const bump = RARITY_POWER[rarity];
  const passive = PASSIVES[family];
  const passiveValue = passive.base + Math.floor(rand() * 3) + Math.floor(bump / 5);

  const moves = MOVES[family].slice();
  const first = moves.splice(Math.floor(rand() * moves.length), 1)[0];
  const second = moves.splice(Math.floor(rand() * moves.length), 1)[0];
  const effect = Math.floor(rand() * 4);
  const atk1 = { name: first, cost: 1, power: Math.round(11 + bump * 0.6 + rand() * 8) };
  if (effect === 0) atk1.heal = 4 + Math.floor(rand() * 4);
  else if (effect === 1) atk1.shield = 5 + Math.floor(rand() * 5);

  const atk2 = { name: second, cost: rand() > 0.45 ? 3 : 2, power: Math.round(20 + bump * 0.9 + rand() * 10) };
  const big = Math.floor(rand() * 5);
  if (big === 0) atk2.pierce = true;
  else if (big === 1) atk2.burn = [3 + Math.floor(rand() * 3), 2];
  else if (big === 2) atk2.shield = 8 + Math.floor(rand() * 6);
  else if (big === 3) atk2.rage = 3 + Math.floor(rand() * 3);
  else atk2.life = true;

  const bg = pick(rand, ART_BG);
  const card = {
    no,
    id: slug(game.name, game.universeId),
    series: 2,
    name: game.name,
    family,
    rarity,
    hp,
    tagline: pick(rand, TAGLINES[family]),
    quote: pick(rand, QUOTES[family]),
    passive: { key: passive.key, value: passiveValue, name: passive.name, text: passive.text(passiveValue) },
    attacks: [atk1, atk2],
    art: {
      scene: pick(rand, ART_SCENES),
      bg,
      accent: "#38BDF8",
      skin: pick(rand, ["#F3C29B", "#C98B62", "#8D5524", "#F9D5B5"]),
      shirt: pick(rand, ["#0EA5E9", "#F97316", "#10B981", "#A855F7", "#F43F5E"]),
      pants: pick(rand, ["#1E293B", "#312E81", "#164E63"]),
      hair: pick(rand, ["#111827", "#5B3A2E", "#7C3AED", "#B45309"]),
      hat: pick(rand, ART_HATS),
      prop: pick(rand, ART_PROPS),
      face: pick(rand, ART_FACES)
    },
    roblox: { universeId: game.universeId, players: game.players }
  };
  if (shot) card.shot = shot;
  return card;
}

/* 1. Repère les cartes de la Série 2 trop proches d'un jeu de la Série 1 ou
   d'une autre carte de la Série 2. */
const s1Names = TCG_SERIES1_CARDS.map((card) => card.name);
const flagged = new Set();
const keptNames = [];
for (const card of current) {
  let clash = s1Names.some((name) => duplicateReason(name, card.name));
  if (!clash) clash = keptNames.some((name) => duplicateReason(name, card.name));
  if (clash) flagged.add(card.no);
  else keptNames.push(card.name);
}
console.log("cartes à remplacer :", flagged.size);
for (const card of current) {
  if (flagged.has(card.no)) console.log("  -", card.no, card.name);
}
if (!flagged.size) {
  console.log("Rien à remplacer.");
  process.exit(0);
}

/* 2. Cherche de nouveaux jeux Roblox sans aucun doublon avec la Série 1,
   la Série 2 restante ou les nouveaux jeux choisis. */
const usedIds = new Set(current.map((card) => card.id));
const usedUniverses = new Set([
  ...TCG_WEB_CARDS.map((card) => card.roblox && card.roblox.universeId),
  ...current.map((card) => card.roblox && card.roblox.universeId)
].filter(Boolean));
const allNames = new Set(s1Names.concat(current.map((card) => card.name)));

function isFree(game) {
  if (usedIds.has(slug(game.name, game.universeId))) return false;
  if (usedUniverses.has(game.universeId)) return false;
  const key = keyName(game.name);
  if (allNames.has(key)) return false;
  for (const name of s1Names) if (duplicateReason(name, game.name)) return false;
  for (const name of current.map((card) => card.name)) if (duplicateReason(name, game.name)) return false;
  for (const name of keptNames) if (duplicateReason(name, game.name)) return false;
  return true;
}

const all = await collectGames();
console.log("jeux Roblox trouvés :", all.length);
const chosenByNo = new Map();
const seenNames = new Set();
for (const card of current) {
  if (!flagged.has(card.no)) continue;
  const game = all.find((item) => {
    if (seenNames.has(keyName(item.name))) return false;
    return isFree(item);
  });
  if (!game) {
    console.log("Aucun candidat libre pour", card.no, card.name);
    process.exit(1);
  }
  seenNames.add(keyName(game.name));
  all.splice(all.indexOf(game), 1);
  chosenByNo.set(card.no, game);
  console.log("  +", card.no, card.name, "→", game.name, "(" + game.family + ", " + game.players + " joueurs)");
}

const newIds = [...chosenByNo.values()].map((game) => game.universeId);
const shots = await loadShots(newIds);

const cards = current.map((card) => {
  if (!flagged.has(card.no)) return card;
  const game = chosenByNo.get(card.no);
  return makeCard(game, card, shots.get(game.universeId) || "");
});

/* 3. Garde-fous : plus aucune carte proche entre Série 1 et Série 2, ni dans
   la Série 2. */
const finalVs1 = [];
for (const card of cards) {
  for (const name of s1Names) {
    if (duplicateReason(name, card.name)) finalVs1.push(card.name + " <-> " + name);
  }
}
const finalInner = [];
for (let i = 0; i < cards.length; i += 1) {
  for (let j = i + 1; j < cards.length; j += 1) {
    if (duplicateReason(cards[i].name, cards[j].name)) finalInner.push(cards[i].name + " <-> " + cards[j].name);
  }
}
const finalIds = new Set(cards.map((card) => card.id));
if (finalIds.size !== cards.length) throw new Error("id en double dans la Série 2");
if (finalVs1.length || finalInner.length) {
  console.log("Doublons restants vs S1 :", finalVs1);
  console.log("Doublons restants dans S2 :", finalInner);
  process.exit(1);
}

const body = JSON.stringify(cards, null, 2);
const out = `/* Blox TCG — Série 2 : ${cards.length} cartes générées depuis l'API publique de Roblox.
   Fichier produit par tcg/tools/make-series2.mjs et tcg/tools/fix-series2.mjs. Ne pas modifier à la main.
   Les images restent sur le CDN de Roblox : rien n'est stocké ici. */
(function (root, list) {
  if (typeof module === "object" && module.exports) {
    module.exports = { TCG_SERIES2_CARDS: list };
  } else {
    root.TCG_SERIES2_CARDS = list;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, ${body});
`;
writeFileSync(new URL("../cards-series2.js", import.meta.url), out, "utf8");
console.log("écrit : tcg/cards-series2.js —", cards.length, "cartes,", flagged.size, "remplacées");
