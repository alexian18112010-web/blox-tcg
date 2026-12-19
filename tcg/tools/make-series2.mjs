#!/usr/bin/env bun
/* Blox TCG — génère la Série 2 : 250 nouvelles cartes depuis l'API publique
   de Roblox, sans doublon de nom avec la Série 1 (Lobby, web et promos).
   Lancer :  bun tcg/tools/make-series2.mjs
   Écrit :   tcg/cards-series2.js                                            */

import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { duplicateReason } from "./dupcheck.mjs";

const require = createRequire(import.meta.url);
const { TCG_WEB_CARDS } = require("../cards-web.js");

const TARGET = 250;

/* Jeux de la série 1 (data.js) : la Série 2 ne les reprend pas. */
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
  ["simu", "pet simulator"],
  ["simu", "clicker"],
  ["simu", "tower defense"],
  ["simu", "tycoon"],
  ["simu", "farm"],
  ["simu", "restaurant"],
  ["simu", "racing"],
  ["simu", "miner"],
  ["simu", "idle"],
  ["simu", "rng"],
  ["simu", "luck"],
  ["simu", "merge"],
  ["creatif", "roleplay"],
  ["creatif", "city"],
  ["creatif", "build"],
  ["creatif", "dress up"],
  ["creatif", "hangout"],
  ["creatif", "life"],
  ["creatif", "town"],
  ["creatif", "family"],
  ["creatif", "school"],
  ["creatif", "bakery"],
  ["aventure", "obby"],
  ["aventure", "parkour"],
  ["aventure", "adventure"],
  ["aventure", "island"],
  ["aventure", "escape"],
  ["aventure", "pirate"],
  ["aventure", "rpg"],
  ["aventure", "dragon"],
  ["aventure", "quest"],
  ["aventure", "ship"],
  ["combat", "battlegrounds"],
  ["combat", "fighting"],
  ["combat", "sword"],
  ["combat", "katana"],
  ["combat", "pvp"],
  ["combat", "shooter"],
  ["combat", "anime"],
  ["combat", "hero"],
  ["combat", "arena"],
  ["combat", "ninja"],
  ["combat", "battle"],
  ["combat", "wars"],
  ["survie", "survival"],
  ["survie", "zombie"],
  ["survie", "disaster"],
  ["survie", "apocalypse"],
  ["survie", "raft"],
  ["survie", "camping"],
  ["survie", "wild"],
  ["horreur", "horror"],
  ["horreur", "scary"],
  ["horreur", "backrooms"],
  ["horreur", "ghost"],
  ["horreur", "monster"],
  ["horreur", "nightmare"],
  ["horreur", "creepy"]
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

/* Répartition des 250 cartes : 90 communes, 78 rares, 44 épiques,
   26 légendaires, 12 mythiques. */
const RARITY_COUNTS = [
  ["commune", 90],
  ["rare", 78],
  ["epique", 44],
  ["legendaire", 26],
  ["mythique", 12]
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
    await new Promise((r) => setTimeout(r, 150));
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
    await new Promise((r) => setTimeout(r, 180));
  }
  const missing = ids.filter((id) => !shots.has(id));
  for (let i = 0; i < missing.length; i += 50) {
    const chunk = missing.slice(i, i + 50).join(",");
    const data = await getJson("https://thumbnails.roblox.com/v1/games/icons?universeIds=" + chunk + "&size=512x512&format=Png&isCircular=false");
    for (const item of (data && data.data) || []) {
      if (item.imageUrl) shots.set(item.targetId, item.imageUrl);
    }
    await new Promise((r) => setTimeout(r, 180));
  }
  return shots;
}

function rarityOrder() {
  const list = [];
  RARITY_COUNTS.forEach(([rarity, count]) => {
    for (let i = 0; i < count; i += 1) list.push(rarity);
  });
  return list;
}

function makeCard(game, index, shot, rarity) {
  const rand = rngFrom(hash(game.name + ":" + game.universeId));
  const family = game.family;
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

const usedNames = new Set(TCG_WEB_CARDS.map((card) => keyName(card.name)));
const usedIds = new Set(TCG_WEB_CARDS.map((card) => card.id));
const usedUniverses = new Set(TCG_WEB_CARDS.map((card) => card.roblox && card.roblox.universeId));

/* Un jeu de la Série 1 (Lobby + cartes web) ne doit jamais revenir dans la
   Série 2, même avec un nom proche (« Sol's RNG x Ado », etc.). */
const series1Names = TCG_WEB_CARDS.map((card) => card.name).concat(BANNED);

const all = await collectGames();
console.log("jeux trouvés :", all.length);
const candidates = dedupeNames(all).filter((game) => {
  if (usedUniverses.has(game.universeId)) return false;
  const key = keyName(game.name);
  if (usedNames.has(key)) return false;
  if (/^roblox\b/i.test(key)) return false;
  return !series1Names.some((name) => duplicateReason(name, game.name));
});
console.log("candidats Série 2 :", candidates.length);
const chosen = [];
for (const game of candidates) {
  if (chosen.length >= TARGET) break;
  if (chosen.some((other) => duplicateReason(other.name, game.name))) continue;
  chosen.push(game);
}
if (chosen.length < TARGET) {
  console.log("Pas assez de candidats (" + chosen.length + "/" + TARGET + ")");
  process.exit(1);
}

const shots = await loadShots(chosen.map((game) => game.universeId));
const rarities = rarityOrder();
const cards = chosen.map((game, index) => makeCard(game, index, shots.get(game.universeId) || "", rarities[index]));

const ids = new Set();
const names = new Set();
for (const card of cards) {
  if (ids.has(card.id)) throw new Error("id en double : " + card.id);
  const key = keyName(card.name);
  if (names.has(key)) throw new Error("nom en double : " + card.name);
  ids.add(card.id);
  names.add(key);
  if (usedIds.has(card.id)) throw new Error("id déjà dans la Série 1 : " + card.id);
}

const body = JSON.stringify(cards, null, 2);
const out = `/* Blox TCG — Série 2 : ${cards.length} cartes générées depuis l'API publique de Roblox.
   Fichier produit par tcg/tools/make-series2.mjs. Ne pas modifier à la main.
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
console.log("écrit : tcg/cards-series2.js —", cards.length, "cartes");
console.log("sans image :", cards.filter((c) => !c.shot).length);
const byRarity = {};
const byFamily = {};
for (const card of cards) {
  byRarity[card.rarity] = (byRarity[card.rarity] || 0) + 1;
  byFamily[card.family] = (byFamily[card.family] || 0) + 1;
}
console.log("par rareté :", byRarity);
console.log("par famille :", byFamily);
