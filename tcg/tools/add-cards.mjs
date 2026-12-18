#!/usr/bin/env bun
/* Blox TCG — ajoute 50 cartes à cards-web.js sans toucher aux 100 existantes.
   47 jeux sont pris dans l'API publique de Roblox (les plus joués non encore
   présents), plus 3 cartes demandées : Vox Seas, The Corner et Akayuki.
   Lancer :  bun tcg/tools/add-cards.mjs
   Écrit :   tcg/cards-web.js                                              */

import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { TCG_WEB_CARDS: existing } = require("../cards-web.js");

const ADDED = 50;

/* Jeux déjà présents dans la série Lobby (data.js) : on ne les double pas. */
const BANNED = [
  "adopt me", "brookhaven rp", "work at a pizza place", "epic minigames", "tower of hell", "jailbreak",
  "pet simulator 99", "natural disaster survival", "da hood", "meepcity", "fisch", "royale high",
  "bee swarm simulator", "rainbow friends", "shindo life", "arsenal", "dress to impress", "piggy",
  "doors", "murder mystery 2", "phantom forces", "blox fruits", "all star tower defense", "sols rng",
  "grow a garden", "steal a brainrot"
];
const UA = { "User-Agent": "BloxTCG/1.0 (fan project; card generator)" };

const SEARCHES = [
  ["simu", "simulator"],
  ["simu", "clicker"],
  ["simu", "tower defense"],
  ["simu", "tycoon"],
  ["simu", "farm"],
  ["simu", "pet simulator"],
  ["creatif", "roleplay"],
  ["creatif", "city"],
  ["creatif", "build"],
  ["creatif", "dress up"],
  ["creatif", "hangout"],
  ["aventure", "obby"],
  ["aventure", "parkour"],
  ["aventure", "adventure"],
  ["aventure", "island"],
  ["aventure", "escape"],
  ["aventure", "pirate"],
  ["aventure", "rpg"],
  ["combat", "battlegrounds"],
  ["combat", "fighting"],
  ["combat", "sword"],
  ["combat", "katana"],
  ["combat", "pvp"],
  ["combat", "shooter"],
  ["combat", "anime"],
  ["survie", "survival"],
  ["survie", "zombie"],
  ["survie", "disaster"],
  ["survie", "apocalypse"],
  ["horreur", "horror"],
  ["horreur", "scary"],
  ["horreur", "backrooms"],
  ["simu", "restaurant"],
  ["simu", "racing"],
  ["aventure", "dragon"],
  ["combat", "hero"],
  ["combat", "arena"]
];

const TAGLINES = {
  aventure: ["Cours, saute, recommence.", "Le parcours ne pardonne pas.", "Un saut de plus et tu y es.", "Chaque plateforme est un piège.", "Le bout du chemin se mérite."],
  combat: ["Vise juste avant l'autre.", "Un seul tour peut tout changer.", "Le dernier debout gagne.", "La pression monte vite ici.", "Ta lame ne tremble pas."],
  survie: ["Tiens bon quand tout tombe.", "Le sol tremble encore.", "Cours, il arrive.", "Le refuge est loin.", "Un abri, et tu survis."],
  horreur: ["Ne regarde pas derrière toi.", "La porte était fermée.", "Il connaît le chemin.", "La lampe faiblit.", "Le bruit vient de ta gauche."],
  creatif: ["Construis, décore, recommence.", "Ta ville, tes règles.", "Ici, tout se construit.", "Un bloc après l'autre.", "Ta maison, ton style."],
  simu: ["Farm, farm, encore farm.", "Le compteur ne s'arrête jamais.", "Une récolte, un empire.", "Les chiffres montent vite.", "Encore un coup, tu es riche."]
};

const QUOTES = {
  aventure: ["Le temps est ton seul ennemi.", "Un saut raté et tout s'arrête.", "Personne ne t'attend en haut."],
  combat: ["La victoire ne se partage pas.", "Frappe le premier, frappe fort.", "Chaque duel laisse une marque."],
  survie: ["Le dernier round est le plus long.", "Le danger ne dort jamais.", "Survivre, c'est déjà gagner."],
  horreur: ["La lampe ne suffit pas.", "Il te suit depuis le début.", "Le silence n'est pas bon signe."],
  creatif: ["Ma base, ma loi.", "Ici, je décide de tout.", "Une ville ne se construit pas seule."],
  simu: ["Encore une seconde de farm.", "Le temps, c'est de l'argent.", "Un de plus et j'arrête."]
};

const MOVES = {
  aventure: ["Saut périlleux", "Course en avant", "Plateforme piégée", "Glissade", "Rebond", "Chute contrôlée", "Ligne d'arrivée", "Ascension"],
  combat: ["Frappe rapide", "Combo", "Charge", "Blocage", "Contre-attaque", "Coup critique", "Assaut", "Lame croisée"],
  survie: ["Abri de fortune", "Ration", "Appel à l'aide", "Dernier souffle", "Campement", "Planque", "Barricade", "Signal de détresse"],
  horreur: ["Cri dans le noir", "Porte claquée", "Cache-cache", "Rire lointain", "Traque", "Ombre", "Couloir sombre", "Sursaut"],
  creatif: ["Mur de briques", "Décoration", "Plan de la ville", "Coup de peinture", "Construction", "Clôture", "Toit solide", "Mobilier"],
  simu: ["Récolte", "Achat en gros", "Click rapide", "Bonus d'xp", "Mutation", "Coffre", "Automatisation", "Boost"]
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

/* Noms d'affichage nettoyés à la main (les id et les stats ne changent pas). */
const NAME_FIXES = {
  "obby but you shrink every": "Obby but You Shrink",
  "Survive Your Drawing in Area": "Survive Your Drawing",
  "Scary Shawarma Kiosk: the": "Scary Shawarma Kiosk",
  "Mukbang Game !": "Mukbang Game",
  "Build Your Dreams!": "Build Your Dreams"
};

/* Les 3 cartes demandées, avec leurs stats écrites à la main. */
const FEATURED = [
  {
    universeId: 7174773198,
    card: {
      no: "127",
      id: "vox-seas-73198",
      name: "Vox Seas",
      family: "aventure",
      rarity: "legendaire",
      hp: 126,
      tagline: "Prends le large, deviens une légende.",
      quote: "Chaque légende commence en mer.",
      passive: { key: "power", value: 4, name: "Lame des mers", text: "+4 dégâts sur chaque attaque." },
      attacks: [
        { name: "Sabre de bord", cost: 1, power: 17, heal: 6 },
        { name: "Bordée de canon", cost: 3, power: 42, shield: 8 }
      ],
      art: { scene: "sea", bg: ["#0EA5E9", "#0C4A6E"], accent: "#FBBF24", skin: "#C98B62", shirt: "#F97316", pants: "#1E293B", hair: "#111827", hat: "pirate", prop: "sword", face: "grin" },
      roblox: { universeId: 7174773198, players: 0 }
    }
  },
  {
    universeId: 5903289376,
    card: {
      no: "128",
      id: "the-corner-89376",
      name: "The Corner",
      family: "creatif",
      rarity: "epique",
      hp: 106,
      tagline: "Pose-toi, discute, refais le monde.",
      quote: "Le coin des bonnes soirées.",
      passive: { key: "shieldStart", value: 12, name: "Coin à l'abri", text: "Commence le combat avec 12 de bouclier." },
      attacks: [
        { name: "Potins", cost: 1, power: 15, weaken: [3, 2] },
        { name: "Soirée au corner", cost: 2, power: 30, heal: 9 }
      ],
      art: { scene: "neon", bg: ["#F3E8FF", "#C084FC"], accent: "#F472B6", skin: "#8D5524", shirt: "#EC4899", pants: "#312E81", hair: "#111827", hat: "beanie", prop: "coin", face: "happy" },
      roblox: { universeId: 5903289376, players: 0 }
    }
  },
  {
    /* Akayuki frappe très fort mais a peu de vie. */
    universeId: 10771760061,
    card: {
      no: "129",
      id: "akayuki-76061",
      name: "Akayuki",
      family: "combat",
      rarity: "mythique",
      hp: 72,
      tagline: "Une seule frappe suffit.",
      quote: "La lame ne pardonne pas.",
      passive: { key: "power", value: 9, name: "Sang d'acier", text: "+9 dégâts sur chaque attaque." },
      attacks: [
        { name: "Tranche éclair", cost: 1, power: 25 },
        { name: "Floraison d'acier", cost: 3, power: 48, pierce: true }
      ],
      art: { scene: "storm", bg: ["#E0F2FE", "#94A3B8"], accent: "#EF4444", skin: "#F3C29B", shirt: "#991B1B", pants: "#1E293B", hair: "#111827", hat: "hood", prop: "sword", face: "angry" },
      roblox: { universeId: 10771760061, players: 0 }
    }
  }
];

/* Répartition des 47 cartes générées : 10 communes, 14 rares, 10 épiques,
   9 légendaires, 4 mythiques (les jeux les plus joués sont les plus communes). */
function rarityForNew(k) {
  if (k < 10) return "commune";
  if (k < 24) return "rare";
  if (k < 34) return "epique";
  if (k < 43) return "legendaire";
  return "mythique";
}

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
  return String(name || "")
    .toLowerCase()
    .replace(/\.io$/, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isBanned(name) {
  const key = keyName(name);
  return BANNED.some((banned) => key === banned || key.replace(/ simulator$/, "") === banned);
}

function cleanName(raw) {
  const original = String(raw || "");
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
    .slice(0, 26)
    .replace(/-+$/, "");
  return (base || "jeu") + "-" + String(universeId).slice(-5);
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
        if (isBanned(name) || isBanned(item.name)) continue;
        if (!/[a-z]{3}/i.test(name)) continue;
        if (/place$/i.test(name) && (item.playerCount || 0) < 50) continue;
        found.set(item.universeId, {
          universeId: item.universeId,
          name,
          players: item.playerCount || 0,
          up: item.totalUpVotes || 0,
          down: item.totalDownVotes || 0,
          family
        });
      }
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  return [...found.values()].sort((a, b) => b.players - a.players);
}

function dedupeNames(list) {
  const seen = new Set();
  return list.filter((game) => {
    const key = keyName(game.name);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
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
    await new Promise((r) => setTimeout(r, 200));
  }
  return shots;
}

async function loadPlaying(ids) {
  const playing = new Map();
  for (let i = 0; i < ids.length; i += 50) {
    const chunk = ids.slice(i, i + 50).join(",");
    const data = await getJson("https://games.roblox.com/v1/games?universeIds=" + chunk);
    for (const game of (data && data.data) || []) playing.set(game.id, Number(game.playing) || 0);
  }
  return playing;
}

function makeCard(game, index, shot, rarity) {
  const rand = rngFrom(hash(game.name + ":" + game.universeId));
  const family = game.family;
  const no = String(27 + index).padStart(3, "0");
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
    name: NAME_FIXES[game.name] || game.name,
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

/* ---------------- génération ---------------- */

if (existing.length !== 100) {
  console.log("cards-web.js contient déjà", existing.length, "cartes : rien à faire.");
  process.exit(0);
}

const usedIds = new Set(existing.map((card) => card.id));
const usedNames = new Set(existing.map((card) => keyName(card.name)));
const usedUniverses = new Set(existing.map((card) => card.roblox && card.roblox.universeId));
const featuredNames = new Set(FEATURED.map((item) => keyName(item.card.name)));
const featuredUniverses = new Set(FEATURED.map((item) => item.universeId));

const all = await collectGames();
const candidates = dedupeNames(all).filter((game) => {
  if (featuredUniverses.has(game.universeId) || usedUniverses.has(game.universeId)) return false;
  const key = keyName(game.name);
  if (featuredNames.has(key) || usedNames.has(key)) return false;
  return true;
});
console.log("candidats Roblox :", candidates.length);
const chosen = candidates.slice(0, ADDED - FEATURED.length);
if (chosen.length < ADDED - FEATURED.length) {
  console.log("Pas assez de candidats (" + chosen.length + ")");
  process.exit(1);
}

const featuredIds = FEATURED.map((item) => item.universeId);
const shots = await loadShots(featuredIds.concat(chosen.map((game) => game.universeId)));
const playing = await loadPlaying(featuredIds);

const featuredCards = FEATURED.map((item) => {
  const card = JSON.parse(JSON.stringify(item.card));
  card.roblox.players = playing.get(item.universeId) || card.roblox.players;
  const shot = shots.get(item.universeId);
  if (shot) card.shot = shot;
  return card;
});

const generated = chosen.map((game, k) => makeCard(game, existing.length + FEATURED.length + k, shots.get(game.universeId) || "", rarityForNew(k)));
const added = featuredCards.concat(generated);
const cards = existing.concat(added);

/* Garde-fous */
const ids = new Set();
for (const card of cards) {
  if (ids.has(card.id)) throw new Error("id en double : " + card.id);
  ids.add(card.id);
}

const body = JSON.stringify(cards, null, 2);
const out = `/* Blox TCG — cartes générées depuis l'API publique de Roblox (${cards.length} jeux).
   Fichier produit par tcg/tools/make-cards.mjs et tcg/tools/add-cards.mjs. Ne pas modifier à la main.
   Les images restent sur le CDN de Roblox : rien n'est stocké ici. */
(function (root, list) {
  if (typeof module === "object" && module.exports) {
    module.exports = { TCG_WEB_CARDS: list };
  } else {
    root.TCG_WEB_CARDS = list;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, ${body});
`;

writeFileSync(new URL("../cards-web.js", import.meta.url), out, "utf8");
console.log("écrit : tcg/cards-web.js —", cards.length, "cartes web (" + added.length + " ajoutées)");
console.log("sans image :", added.filter((c) => !c.shot).length);
const byRarity = {};
for (const card of added) byRarity[card.rarity] = (byRarity[card.rarity] || 0) + 1;
console.log("nouvelles par rareté :", byRarity);
for (const card of added) console.log(" ", card.no, card.name, "|", card.family, "|", card.rarity, "|", card.roblox.players, "joueurs");
