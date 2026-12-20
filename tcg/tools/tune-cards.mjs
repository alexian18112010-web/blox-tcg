#!/usr/bin/env bun
/* Blox TCG — calibration des cibles par simulation (complète rebalance-cards.mjs).

   Rejoue des combats IA contre IA (moteur du jeu, difficulté « impossible ») :
   pour chaque carte, une équipe [carte + 2 alliées de sa rareté] affronte
   [3 adversaires de sa rareté], chaque paire étant jouée dans les deux sens
   (la carte est successivement côté joueur et côté IA). La carte doit finir
   autour de 50 % de victoires dans sa rareté.

   Si une carte s'écarte de plus de `threshold` points, sa cible dans
   SIM_TUNED_TARGETS (rebalance-cards.mjs) est corrigée :
     nouvelle cible = cible actuelle + facteur × (−logit(taux) × note de base / 6)
   (6 = pente estimée entre la note d'une carte et le logit de victoire dans
   une équipe de 3 ; la correction est bornée à ±30 points et à ±55 points
   autour de la note de base de la rareté).

   Le script ne touche pas aux statistiques des cartes : il met seulement à
   jour la table SIM_TUNED_TARGETS. Pour appliquer les nouvelles cibles,
   repart des fichiers bruts puis relance l'outil de rééquilibrage :
     git checkout -- tcg/data.js tcg/cards-web.js tcg/cards-series2.js
     bun tcg/tools/rebalance-cards.mjs
   Les promos (CARD_TARGET_OVERRIDES) et les cartes Admin ne sont pas touchées.

   Table livrée : construite par passes successives avec K=180 paires par
   carte, seuils 12 / 11 / 11 / 11 / 11 / 11 points, facteurs 0,65 / 0,6 / 0,5 /
   0,4 / 0,4 / 0,4 et graines 1 à 6 (chaque passe part de la table déjà
   présente dans rebalance-cards.mjs), puis quelques retouches manuelles sur
   les dernières cartes hors norme. Les résultats varient un peu avec la
   graine : une correction n'est fiable que si elle se répète sur plusieurs
   passes (chaque passe rejoue 2 × K combats par carte).

   Usage : bun tcg/tools/tune-cards.mjs [K=200] [facteur=0.65] [seuil=11] [graine=1] [dry]
   « dry » affiche les corrections sans modifier rebalance-cards.mjs.
*/

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const TCG_DIR = path.resolve(HERE, "..");
const require = createRequire(import.meta.url);
const { TCG_CARDS } = require(path.join(TCG_DIR, "data.js"));
const Engine = require(path.join(TCG_DIR, "engine.js"));
const TOOL_PATH = path.join(HERE, "rebalance-cards.mjs");

const K = Number(process.argv[2] || 200);
const FACTOR = Number(process.argv[3] || 0.65);
const THRESH = Number(process.argv[4] || 11) / 100;
const SEED = Number(process.argv[5] || 1);
const WRITE = process.argv[6] !== "dry";
const RARITIES = ["commune", "rare", "epique", "legendaire", "mythique"];

const tool = await import(pathToFileURL(TOOL_PATH).href + "?t=" + Date.now());
const { TARGETS, SIM_TUNED_TARGETS, CARD_TARGET_OVERRIDES, cardTarget } = tool;

/* Générateur pseudo-aléatoire déterministe (même carte + même graine = même
   suite de tirages, pour que deux passes soient comparables). */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(random, list) {
  return list[Math.floor(random() * list.length) % list.length];
}

function play(cardsA, cardsB) {
  const state = Engine.createBattle(cardsA, cardsB, { aiName: "Bot" });
  let guard = 0;
  while (!state.over && guard < 300) {
    Engine.applyAction(state, Engine.chooseAction(state, state.side, null, "impossible"));
    guard += 1;
  }
  return state.winner;
}

function randomTeam(pool, random, names) {
  const team = [];
  let guard = 0;
  while (team.length < 3 && guard < 300) {
    const card = pick(random, pool);
    const key = card.name.toLowerCase();
    if (!names.has(key) && !team.some((picked) => picked.name === card.name)) team.push(card);
    guard += 1;
  }
  return team;
}

const pools = {};
for (const card of TCG_CARDS) (pools[card.rarity] = pools[card.rarity] || []).push(card);

const results = [];
for (const rarity of RARITIES) {
  for (const card of pools[rarity]) {
    const random = rng(hash(card.id) + 999 + SEED * 7919);
    let wins = 0;
    let games = 0;
    for (let i = 0; i < K; i += 1) {
      const names = new Set([card.name.toLowerCase()]);
      const mates = randomTeam(pools[rarity], random, names).slice(0, 2);
      const foes = randomTeam(pools[rarity], random, names);
      if (play([card, ...mates], foes) === "player") wins += 1;
      games += 1;
      if (play(foes, [card, ...mates]) === "ai") wins += 1;
      games += 1;
    }
    results.push({ rarity, card, rate: wins / games });
  }
  const group = results.filter((entry) => entry.rarity === rarity);
  const average = group.reduce((sum, entry) => sum + entry.rate, 0) / group.length;
  console.log(`${rarity.padEnd(10)} n=${String(group.length).padStart(3)} moyenne ${(average * 100).toFixed(1)} %`);
}

const flagged = results
  .filter((entry) => Math.abs(entry.rate - 0.5) >= THRESH)
  .sort((a, b) => a.rate - b.rate);
console.log(
  `--- ${flagged.length} carte(s) hors seuil (K=${K} paires, seuil ${(THRESH * 100).toFixed(0)} pts, facteur ${FACTOR}, graine ${SEED}) ---`
);

const next = { ...SIM_TUNED_TARGETS };
for (const entry of flagged) {
  const base = TARGETS[entry.rarity];
  const current = cardTarget(entry.card);
  const logit = Math.log(entry.rate / (1 - entry.rate));
  const delta = Math.max(-30, Math.min(30, Math.round((FACTOR * -logit * base) / 6)));
  const target = Math.max(base - 55, Math.min(base + 55, current + delta));
  next[entry.card.id] = target;
  console.log(
    `${(entry.rate * 100).toFixed(0).padStart(3)} % ${entry.rarity.padEnd(10)} ${entry.card.id.padEnd(38)} ${current.toFixed(0)} -> ${target} (${delta >= 0 ? "+" : ""}${delta}) ${entry.card.name}`
  );
}

if (WRITE) {
  const promoIds = new Set(Object.keys(CARD_TARGET_OVERRIDES));
  const clean = {};
  for (const id of Object.keys(next).sort()) {
    if (!promoIds.has(id)) clean[id] = next[id];
  }
  const block =
    "export const SIM_TUNED_TARGETS = {\n" +
    Object.keys(clean)
      .map((id) => `  "${id}": ${clean[id]}`)
      .join(",\n") +
    "\n};";
  const source = fs.readFileSync(TOOL_PATH, "utf8").replace(/\r\n/g, "\n");
  const tableRe = /export const SIM_TUNED_TARGETS = \{[\s\S]*?\n\};/;
  if (!tableRe.test(source)) throw new Error("Table SIM_TUNED_TARGETS introuvable dans rebalance-cards.mjs");
  fs.writeFileSync(TOOL_PATH, source.replace(tableRe, block));
  console.log(`SIM_TUNED_TARGETS mise à jour : ${Object.keys(clean).length} entrées.`);
  console.log("Applique les cibles : git checkout -- tcg/data.js tcg/cards-web.js tcg/cards-series2.js && bun tcg/tools/rebalance-cards.mjs");
}
