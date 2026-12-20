#!/usr/bin/env bun
/* Blox TCG — rééquilibrage complet des cartes.
   Applique le même budget de puissance à toutes les cartes des Séries 1 et 2,
   aux promos OG et aux cartes Admin, puis réécrit leurs statistiques dans
   cards-web.js, cards-series2.js et data.js. Les noms, citations, artworks,
   identifiants et effets ne bougent pas ; seuls les nombres changent (et les
   textes de passif, régénérés depuis leur valeur).

   Modèle de puissance (note de carte) :
     note = PV + 4 × dégâts par tour + valeur du passif
   - dégâts par tour : meilleur mélange des deux attaques avec 2 énergie par
     tour (une attaque max par tour, l'attente donne +1 énergie). Les attaques
     chères (coût 3 et 4) sont légèrement décotées : en vrai combat, attendre
     et frapper fort rapporte un peu moins que la théorie ;
   - une attaque « double » est valorisée ×7 : le moteur plafonne ses dégâts
     à ×8 (tours 1 à 4 : ×1, ×2, ×4, ×8), elle vaut donc un peu moins que son
     maximum parce qu'elle est faible les premiers tours ;
   - effets : brûlure 0,85 × dégâts × tours, affaiblissement 0,9 × × tours,
     soin 0,62, bouclier 0,75, rage ×3,75, vol de vie 0,35 × dégâts (coût 1-2)
     ou 0,9 × dégâts (coût 3+), PV max 0,9, perce-bouclier +0,25 (très
     situationnel) ;
   - passifs : armure ×4, puissance ×5,4, régénération ×2,6, abri ×0,6,
     aura ×4, vol de vie (le passif) : % × 4 × dégâts par tour.
   Ces poids ont été calibrés en simulant des combats IA contre IA (chaque
   famille d'effet doit finir autour de 50 % de victoires dans sa rareté).

   Chaque rareté a une note cible et une plage de PV. Les PV sont d'abord
   calés dans la plage, puis le reste du budget est réparti sur les attaques
   et le passif (les valeurs sont multipliées par un même facteur : une carte
   garde son style, tank ou canon de verre).

   Usage : bun tcg/tools/rebalance-cards.mjs (sur les fichiers de cartes bruts :
   relance-le depuis la version du dépôt pour repartir des stats d'origine).
   La table SIM_TUNED_TARGETS est fournie plus bas : relancer le script
   reproduit exactement les statistiques livrées. Elle a été construite avec
   tcg/tools/tune-cards.mjs (voir l'en-tête de ce script).
*/

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const TCG_DIR = path.resolve(HERE, "..");

export const DOUBLE_MULT = 7; /* valeur d'une attaque « double » (plafond moteur : ×8) */
export const TURNS = 4; /* tours couverts par le budget d'une carte */

/* Poids des effets d'attaque, en dégâts utiles.
   life : vol de vie sur une attaque à coût 1 ou 2 (spammée chaque tour, le
   soin déborde souvent et la carte manque de puissance) ; lifeHeavy : vol de
   vie sur une attaque à coût 3 ou plus (gros coup + gros soin, très rentable). */
export const ATTACK_WEIGHTS = {
  burn: 0.85,
  weaken: 0.9,
  heal: 0.62,
  shield: 0.75,
  rage: 3.75,
  life: 0.35,
  lifeHeavy: 0.9,
  maxHp: 0.9,
  pierce: 0.25
};

/* Poids des passifs.
   lifesteal : part des dégâts infligés soignée (voir passiveRating). */
export const PASSIVE_WEIGHTS = {
  armor: 4,
  power: 5.4,
  regen: 2.6,
  shieldStart: 0.6,
  aura: 4
};

/* Coût « réel » d'une attaque en unités d'énergie/tour : coût + 1 (le tour
   passé à attaquer), avec un petit décote supplémentaire au-delà de 2. */
export function attackWeight(cost) {
  const c = Math.max(1, Number(cost) || 1);
  return c + 1 + 0.3 * Math.max(0, c - 2);
}

/* Note cible par rareté : chaque rareté est clairement au-dessus de la précédente.
   Les cibles simulées (SIM_TUNED_TARGETS) peuvent dépasser un peu la rareté
   suivante pour quelques kits faibles : c'est voulu, ces kits jouent moins
   bien que leur note. */
export const TARGETS = {
  commune: 230,
  rare: 245,
  epique: 262,
  legendaire: 282,
  mythique: 305,
  promo: 330,
  admin: 470
};

/* Ajustements fins des promos OG : mesurées en simulant chaque promo avec
   deux mythiques contre trois mythiques (elles doivent toutes tourner autour
   du même taux de victoire ; l'attaque « double » d'Epic Minigames et
   l'armure + affaiblissement de Murder Mystery 2 dépassaient, Jailbreak et
   MeepCity restaient en dessous). */
export const CARD_TARGET_OVERRIDES = {
  "promo-pizza-place": 337,
  "promo-natural-disaster": 334,
  "promo-epic-minigames": 345,
  "promo-meepcity": 328,
  "promo-jailbreak": 338,
  "promo-murder-mystery-2": 329
};

/* Cibles corrigées par simulation (combats IA contre IA : carte + 2 alliées de
   sa rareté contre 3 adversaires de sa rareté). Le modèle additif ne capte pas
   tous les kits (boucliers à faible puissance, soin sur attaque à coût 2,
   attaque à coût 3 lente…) : ces cartes reçoivent une cible un peu plus haute
   ou plus basse, trouvée par passes successives (chaque passe rejoue des
   centaines de combats par carte et corrige les écarts de plus de 11 points),
   pour que toutes les cartes tournent autour de 50 % de victoires dans leur
   rareté. Les promos et les cartes Admin ne sont pas dans cette table. */
export const SIM_TUNED_TARGETS = {
  "99-nights-in-the-forest-34954": 240,
  "a-dusty-trip-96773": 231,
  "advanced-engine-simulator-09311": 257,
  "animal-hospital-49921": 255,
  "anime-crusaders-x-36108": 245,
  "anime-pixel-legends-64208": 227,
  "barry-s-prison-run-60039": 268,
  "be-a-sniper-16779": 254,
  "bee-swarm": 249,
  "berry-avenue-rp-75297": 253,
  "blade-ball-17887": 238,
  "block-pvp-86015": 243,
  "blox-fruits": 291,
  "bloxstrike-26880": 274,
  "brookhaven": 238,
  "build-a-boat-for-treasure-51291": 259,
  "build-and-survive-79990": 321,
  "build-outdoor-houses-39959": 212,
  "build-your-pixel-world-20406": 249,
  "button-battles-11717": 272,
  "cameraman-tower-defense-36904": 274,
  "can-you-pass-a-driving-tes-80162": 229,
  "cat-evolution-19911": 252,
  "catalog-avatar-creator-75305": 222,
  "catalog-emote-tester-82381": 298,
  "chicken-farm-34490": 295,
  "chop-a-tree-and-grow-an-eg-49708": 220,
  "climb-scary-santa-tower-69215": 290,
  "creatures-of-sonaria-survi-50657": 253,
  "da-hood": 255,
  "deagle-arena-03337": 272,
  "don-t-trust-your-friends-98062": 236,
  "emergency-hamburg-73140": 259,
  "epic-minigames": 218,
  "escape-running-head-30359": 291,
  "fatal-apes-19861": 295,
  "feral-animal-survival-81861": 231,
  "fisch": 258,
  "gacha-online-rp-26622": 237,
  "greenville-rp-63894": 267,
  "gyeonil-school-49359": 286,
  "gym-star-simulator-67640": 280,
  "heat-a-knife-96835": 248,
  "hideout-17307": 251,
  "horror-stories-54920": 244,
  "huss-valley-27709": 242,
  "hyper-realistic-ragdoll-18503": 223,
  "hypershot-70825": 231,
  "in-this-world-25421": 233,
  "jupiter-incident-2011-50266": 260,
  "jutsu-evolution-42575": 266,
  "kamehameha-simulator-18804": 247,
  "lifetogether-rp-02560": 223,
  "meepcity": 240,
  "my-gun-store-05468": 243,
  "natural-disaster": 261,
  "patrol-sim-72261": 218,
  "pet-simulator-99": 228,
  "ragdoll-mma-club-22599": 227,
  "rainbow-friends": 281,
  "raise-a-baby-family-rp-12978": 261,
  "s2-aether-tower-defense-67016": 246,
  "s2-ai-town-91320": 317,
  "s2-anime-champions-x-33190": 244,
  "s2-anime-slap-tower-46089": 240,
  "s2-arena-of-survival-31331": 265,
  "s2-arrow-a-dragon-90917": 249,
  "s2-bake-or-die-68004": 229,
  "s2-be-a-teacher-57975": 216,
  "s2-beat-bounce-74359": 293,
  "s2-bloodlines-14362": 245,
  "s2-bodyworn-60764": 234,
  "s2-break-in-71886": 239,
  "s2-build-a-car-to-go-far-18479": 242,
  "s2-build-a-plane-44776": 254,
  "s2-build-everything-84903": 237,
  "s2-carousel-world-school-46776": 234,
  "s2-chess-battlegrounds-55857": 255,
  "s2-cold-war-61026": 238,
  "s2-decorate-a-dorm-room-90967": 237,
  "s2-deepwoken-73625": 254,
  "s2-defeat-anime-rng-40401": 256,
  "s2-demonology-43659": 257,
  "s2-depth-incremental-35283": 223,
  "s2-destruction-engine-testi-79884": 255,
  "s2-dragon-arena-38997": 255,
  "s2-dragon-soul-rpg-75108": 263,
  "s2-drill-to-earth-s-core-98051": 223,
  "s2-ecos-la-brea-88935": 253,
  "s2-elemental-powers-tycoon-82795": 227,
  "s2-entrenched-92938": 275,
  "s2-escape-evil-santa-28487": 279,
  "s2-evermore-high-37135": 275,
  "s2-evolve-a-pet-62465": 216,
  "s2-fallen-survival-88906": 294,
  "s2-fashion-runway-show-90527": 254,
  "s2-fish-it-77882": 216,
  "s2-flag-wars-89089": 274,
  "s2-fling-arena-62583": 253,
  "s2-gear-slap-tower-71374": 254,
  "s2-glorybound-52372": 295,
  "s2-grapple-sniper-arena-80813": 230,
  "s2-ground-war-26485": 232,
  "s2-highway-racing-55189": 276,
  "s2-hijack-a-plane-63011": 237,
  "s2-horrors-but-drops-are-gu-28629": 276,
  "s2-k-school-22311": 260,
  "s2-legends-battlegrounds-57965": 237,
  "s2-lethal-ape-experience-86002": 239,
  "s2-livetopia-rp-75383": 256,
  "s2-main-street-rp-51159": 231,
  "s2-make-anything-85677": 237,
  "s2-merge-a-nuke-01628": 253,
  "s2-merge-io-13236": 240,
  "s2-military-army-tycoon-16738": 226,
  "s2-military-base-tycoon-33648": 271,
  "s2-mimic-battle-09568": 234,
  "s2-miraculous-rp-ladybug-ca-60560": 247,
  "s2-moped-drag-35332": 229,
  "s2-mount-rng-04775": 265,
  "s2-my-pho-restaurant-03653": 232,
  "s2-no-more-school-49263": 237,
  "s2-omega-obby-725-stages-09243": 291,
  "s2-operation-one-14974": 222,
  "s2-pet-story-47177": 244,
  "s2-pets-universe-38075": 286,
  "s2-pinkie-promise-34720": 244,
  "s2-police-jr-s-prison-escap-93513": 253,
  "s2-princess-element-tycoon-63407": 271,
  "s2-prison-life-85730": 223,
  "s2-restaurant-tycoon-3-18649": 239,
  "s2-rojek-simulator-97495": 214,
  "s2-roll-for-cars-28830": 235,
  "s2-rp-synergy-55626": 298,
  "s2-saber-simulator-71993": 271,
  "s2-sail-me-63811": 249,
  "s2-sanity-57099": 255,
  "s2-savannah-life-94284": 253,
  "s2-simple-drift-08240": 217,
  "s2-skip-school-16322": 248,
  "s2-strawberry-keys-slap-tow-49189": 273,
  "s2-superhero-arena-91459": 257,
  "s2-survive-the-killer-26993": 218,
  "s2-the-floor-is-lava-54025": 231,
  "s2-tiny-snipers-75875": 223,
  "s2-ttk-56806": 254,
  "s2-ultimate-battlegrounds-57649": 225,
  "s2-upgrade-per-kill-pvp-81666": 239,
  "s2-verity-keyboard-escape-49239": 267,
  "s2-violence-district-98191": 217,
  "s2-voxel-element-arena-15554": 226,
  "s2-wild-horse-islands-38349": 260,
  "s2-world-zero-anime-rpg-31078": 280,
  "s2-wrecklab-ship-sandbox-12458": 297,
  "s2-zombie-rush-survival-24079": 221,
  "s2-zoo-builder-tycoon-80395": 247,
  "slay-or-nay-ai-fashion-jud-71673": 255,
  "snipe-for-animals-92342": 210,
  "sols-rng": 315,
  "stay-the-night-33429": 249,
  "steal-a-brainrot": 295,
  "steal-an-anime-pack-22575": 243,
  "steal-an-egg-14921": 240,
  "survive-the-liminal-train-08357": 271,
  "survive-your-drawing-in-ar-22682": 271,
  "tap-simulator-reborn-95169": 251,
  "the-corner-89376": 245,
  "the-forge-49560": 265,
  "throw-food-for-animals-72131": 249,
  "toilet-world-roleplay-2-44096": 318,
  "vox-seas-73198": 297
};

/* Cible finale d'une carte : simulation, puis promo, puis rareté. */
export function cardTarget(card) {
  return SIM_TUNED_TARGETS[card.id] || CARD_TARGET_OVERRIDES[card.id] || TARGETS[card.rarity];
}

/* Plage de PV par rareté : toutes les cartes d'une rareté ont plus de PV que
   celles de la rareté en dessous. Les cartes Admin gardent leurs 185 PV. */
export const HP_BANDS = {
  commune: [92, 106],
  rare: [98, 112],
  epique: [104, 118],
  legendaire: [110, 124],
  mythique: [116, 130],
  promo: [122, 136],
  admin: [185, 185]
};

const PASSIVE_TEXT = {
  regen: (v) => `Soigne ${v} PV à la fin de ton tour.`,
  shieldStart: (v) => `Commence le combat avec ${v} de bouclier.`,
  armor: (v) => `Subit ${v} dégâts de moins sur chaque attaque.`,
  power: (v) => `+${v} dégâts sur chaque attaque.`,
  aura: (v) => `Inflige ${v} dégâts à la carte adverse à la fin de ton tour.`,
  lifesteal: (v) => `Récupère ${v} % des dégâts qu'elle inflige.`
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/* Valeur d'une attaque en « dégâts utiles » (avant coût en énergie). */
export function attackValue(attack, opts) {
  const nominal = !!(opts && opts.nominal);
  const power = Math.max(0, Number(attack.power) || 0);
  const effective = attack.double && !nominal ? power * DOUBLE_MULT : power;
  let value = effective;
  if (attack.burn) value += attack.burn[0] * attack.burn[1] * ATTACK_WEIGHTS.burn;
  if (attack.weaken) value += attack.weaken[0] * attack.weaken[1] * ATTACK_WEIGHTS.weaken;
  if (attack.heal) value += attack.heal * ATTACK_WEIGHTS.heal;
  if (attack.shield) value += attack.shield * ATTACK_WEIGHTS.shield;
  if (attack.rage) value += attack.rage * ATTACK_WEIGHTS.rage;
  if (attack.life) value += effective * (Number(attack.cost) >= 3 ? ATTACK_WEIGHTS.lifeHeavy : ATTACK_WEIGHTS.life);
  if (attack.maxHp) value += attack.maxHp * ATTACK_WEIGHTS.maxHp;
  if (attack.pierce) value += ATTACK_WEIGHTS.pierce;
  return value;
}

/* Meilleure valeur d'attaque moyenne par tour : une attaque par tour au plus,
   3 « unités » d'énergie par tour au total (2 régulières + 1 quand on attend). */
export function offensePerTurn(card, opts) {
  const attacks = card.attacks || [];
  if (!attacks.length) return 0;
  const values = attacks.map((attack) => attackValue(attack, opts));
  const weights = attacks.map((attack) => attackWeight(attack.cost));
  const K = 12;
  let best = 0;
  for (let n1 = 0; n1 <= K; n1 += 1) {
    for (let n2 = 0; n2 <= K; n2 += 1) {
      if (n1 + n2 === 0 || n1 + n2 > K) continue;
      if (n2 > 0 && attacks.length < 2) continue;
      const weight = n1 * weights[0] + (n2 > 0 ? n2 * weights[1] : 0);
      if (weight > 3 * K) continue;
      const total = n1 * values[0] + (n2 > 0 ? n2 * values[1] : 0);
      if (total / K > best) best = total / K;
    }
  }
  return best;
}

export function passiveRating(card, opt) {
  const passive = card.passive || {};
  const value = Math.max(0, Number(passive.value) || 0);
  if (passive.key === "lifesteal") return (value / 100) * TURNS * opt;
  const weight = PASSIVE_WEIGHTS[passive.key];
  return weight ? value * weight : 0;
}

export function cardRating(card, opts) {
  const opt = offensePerTurn(card, opts);
  const passive = passiveRating(card, opt);
  const hp = Math.max(0, Number(card.hp) || 0);
  return { opt, passive, total: hp + TURNS * opt + passive };
}

function scaled(value, g) {
  return Math.max(1, Math.round(value * g));
}

function scaleAttack(attack, g) {
  const out = Object.assign({}, attack);
  if ((Number(attack.power) || 0) > 0) out.power = Math.max(1, Math.round(attack.power * g));
  if (attack.heal) out.heal = scaled(attack.heal, g);
  if (attack.shield) out.shield = scaled(attack.shield, g);
  if (attack.maxHp) out.maxHp = scaled(attack.maxHp, g);
  if (attack.rage) out.rage = scaled(attack.rage, g);
  if (attack.burn) out.burn = [scaled(attack.burn[0], g), attack.burn[1]];
  if (attack.weaken) out.weaken = [scaled(attack.weaken[0], g), attack.weaken[1]];
  return out;
}

function scaleStats(raw, g, hp) {
  const passive = { key: raw.passive.key, value: scaled(raw.passive.value, g), text: "" };
  if (passive.key === "lifesteal") passive.value = clamp(Math.round(raw.passive.value * g), 5, 60);
  return {
    hp,
    passive,
    attacks: raw.attacks.map((attack) => scaleAttack(attack, g))
  };
}

function plain(card) {
  return JSON.parse(JSON.stringify(card));
}

/* Ajuste les derniers points de note (arrondis) sans sortir des plages. */
function settle(card, target, band, doubleIndex) {
  for (let step = 0; step < 200; step += 1) {
    const error = cardRating(card).total - target;
    if (Math.abs(error) <= 0.6) return;
    const sign = error < 0 ? 1 : -1;
    const candidates = [];

    const addCandidate = (mutate) => {
      const next = plain(card);
      mutate(next);
      candidates.push(next);
    };

    if (card.hp + sign >= band[0] && card.hp + sign <= band[1]) {
      addCandidate((next) => {
        next.hp += sign;
      });
    }
    card.attacks.forEach((attack, index) => {
      if ((Number(attack.power) || 0) > 0) {
        addCandidate((next) => {
          next.attacks[index].power = Math.max(1, next.attacks[index].power + sign);
        });
      }
    });
    if (card.passive.key !== "lifesteal" && card.passive.value + sign >= 1) {
      addCandidate((next) => {
        next.passive.value += sign;
      });
    }
    if (doubleIndex >= 0 && card.attacks[doubleIndex].power + sign >= 1) {
      addCandidate((next) => {
        next.attacks[doubleIndex].power = Math.max(1, next.attacks[doubleIndex].power + sign);
      });
    }

    let best = null;
    candidates.forEach((candidate) => {
      const nextError = Math.abs(cardRating(candidate).total - target);
      if (nextError < Math.abs(error) - 1e-9 && (!best || nextError < best.error)) {
        best = { candidate, error: nextError };
      }
    });
    if (!best) {
      /* Saut plus grand quand le pas de 1 ne suffit pas (PV bloqués en bout de plage). */
      const jump = Math.max(1, Math.round(Math.abs(error)));
      const jumpCandidates = [];
      const hpJump = clamp(card.hp + sign * jump, band[0], band[1]);
      if (hpJump !== card.hp) {
        jumpCandidates.push(Object.assign(plain(card), { hp: hpJump }));
      }
      card.attacks.forEach((attack, index) => {
        if ((Number(attack.power) || 0) > 0) {
          const next = plain(card);
          next.attacks[index].power = Math.max(1, next.attacks[index].power + sign * Math.max(1, Math.round(jump / 4)));
          jumpCandidates.push(next);
        }
      });
      jumpCandidates.forEach((candidate) => {
        const nextError = Math.abs(cardRating(candidate).total - target);
        if (nextError < Math.abs(error) - 1e-9 && (!best || nextError < best.error)) {
          best = { candidate, error: nextError };
        }
      });
    }
    if (!best) return;
    Object.keys(card).forEach((key) => delete card[key]);
    Object.assign(card, best.candidate);
  }
}

/* Rééquilibre une carte : renvoie { hp, passive, attacks } aux nouvelles valeurs. */
export function balanceCard(raw) {
  const target = cardTarget(raw);
  const band = HP_BANDS[raw.rarity];
  if (!target || !band) throw new Error("Rareté inconnue : " + raw.rarity);
  const doubleIndex = raw.attacks.findIndex((attack) => attack.double);
  const hasDouble = doubleIndex >= 0;
  /* Pour la promo « double », on répartit d'abord le budget comme si l'attaque
     était normale, puis on remet sa puissance de base à sa valeur plafonnée. */
  const model = hasDouble ? { nominal: true } : undefined;

  const reference = cardRating(raw, model).total;
  const factor = target / reference;
  const hp0 = clamp(Math.round(raw.hp * factor), band[0], band[1]);
  const remaining = target - hp0;

  const totalAt = (g) => cardRating(scaleStats(raw, g, hp0), model).total;
  let low = 0.02;
  let high = 8;
  for (let i = 0; i < 70; i += 1) {
    const mid = (low + high) / 2;
    if (totalAt(mid) < target) low = mid;
    else high = mid;
  }
  let g = (low + high) / 2;
  let bestG = g;
  let bestError = Math.abs(totalAt(g) - target);
  for (let i = 0; i < 30; i += 1) {
    const error = totalAt(g) - target;
    if (Math.abs(error) < bestError) {
      bestError = Math.abs(error);
      bestG = g;
    }
    if (Math.abs(error) <= 0.7) break;
    const nonHp = totalAt(g) - hp0;
    if (nonHp <= 0) break;
    const next = clamp((g * remaining) / nonHp, 0.02, 8);
    if (Math.abs(next - g) < 1e-6) break;
    g = next;
  }

  const balanced = scaleStats(raw, bestG, hp0);
  if (hasDouble) {
    const nominal = balanced.attacks[doubleIndex].power;
    balanced.attacks[doubleIndex].power = Math.max(1, Math.round(nominal / DOUBLE_MULT));
  }
  settle(balanced, target, band, doubleIndex);
  balanced.passive.text = PASSIVE_TEXT[balanced.passive.key](balanced.passive.value);
  return balanced;
}

/* ---------------- Lecture / écriture des fichiers ---------------- */

function readJsonList(filePath) {
  const text = fs.readFileSync(filePath, "utf8");
  const marker = text.indexOf("this, [");
  const end = text.lastIndexOf("]);");
  if (marker === -1 || end === -1) throw new Error("Format inattendu : " + filePath);
  const start = marker + "this, [".length;
  const list = JSON.parse("[" + text.slice(start, end) + "]");
  return { text, list };
}

function jsonListFile(header, list) {
  const body = JSON.stringify(list, null, 2);
  if (!body.startsWith("[") || !body.endsWith("]")) throw new Error("Sérialisation impossible");
  return header + body.slice(1) + ");\n";
}

const WEB_HEADER = `/* Blox TCG — cartes générées depuis l'API publique de Roblox (150 jeux).
   Fichier produit par tcg/tools/make-cards.mjs et tcg/tools/add-cards.mjs. Ne pas modifier à la main.
   Les statistiques (PV, attaques, passifs) sont rééquilibrées par tcg/tools/rebalance-cards.mjs.
   Les images restent sur le CDN de Roblox : rien n'est stocké ici. */
(function (root, list) {
  if (typeof module === "object" && module.exports) {
    module.exports = { TCG_WEB_CARDS: list };
  } else {
    root.TCG_WEB_CARDS = list;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, [`;

const SERIES2_HEADER = `/* Blox TCG — Série 2 : 250 cartes générées depuis l'API publique de Roblox.
   Fichier produit par tcg/tools/make-series2.mjs et tcg/tools/fix-series2.mjs. Ne pas modifier à la main.
   Les statistiques (PV, attaques, passifs) sont rééquilibrées par tcg/tools/rebalance-cards.mjs.
   Les images restent sur le CDN de Roblox : rien n'est stocké ici. */
(function (root, list) {
  if (typeof module === "object" && module.exports) {
    module.exports = { TCG_SERIES2_CARDS: list };
  } else {
    root.TCG_SERIES2_CARDS = list;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, [`;

function applyToJsonCards(list, balancedById) {
  return list.map((card) => {
    const next = balancedById.get(card.id);
    if (!next) throw new Error("Carte sans rééquilibrage : " + card.id);
    const clone = Object.assign({}, card, {
      hp: next.hp,
      passive: Object.assign({}, card.passive, { value: next.passive.value, text: next.passive.text }),
      attacks: card.attacks.map((attack, index) => Object.assign({}, attack, next.attacks[index]))
    });
    return clone;
  });
}

/* data.js est écrit à la main : on remplace seulement les nombres des cartes,
   en gardant l'ordre des champs et la mise en forme d'origine. */
function rewriteDataBlock(block, balanced) {
  let out = block;
  out = out.replace(/^    hp: \d+,$/m, `    hp: ${balanced.hp},`);
  const passiveRe = /^    passive: \{ key: "([a-zA-Z]+)", value: \d+, name: ("(?:[^"\\]|\\.)*"), text: "(?:[^"\\]|\\.)*" \},$/m;
  const passiveMatch = out.match(passiveRe);
  if (!passiveMatch) throw new Error("Passif introuvable dans un bloc de data.js");
  if (passiveMatch[1] !== balanced.passive.key) throw new Error("Clé de passif incohérente");
  out = out.replace(
    passiveRe,
    `    passive: { key: "${balanced.passive.key}", value: ${balanced.passive.value}, name: ${passiveMatch[2]}, text: ${JSON.stringify(balanced.passive.text)} },`
  );

  const attackRe = /^      \{ name: ("(?:[^"\\]|\\.)*"), cost: (\d+), power: (\d+)([^\n]*?) \}(,?)$/gm;
  const attackLines = out.match(attackRe) || [];
  if (attackLines.length !== balanced.attacks.length) {
    throw new Error(`Attaques incohérentes dans data.js (${attackLines.length} au lieu de ${balanced.attacks.length})`);
  }
  let attackIndex = 0;
  out = out.replace(attackRe, (line, nameToken, cost, power, tail, comma) => {
    const index = attackIndex;
    attackIndex += 1;
    const next = balanced.attacks[index];
    const extraKeys = [];
    const keyRe = /([a-zA-Z]+):/g;
    let keyMatch;
    while ((keyMatch = keyRe.exec(tail))) extraKeys.push(keyMatch[1]);
    let extras = "";
    extraKeys.forEach((key) => {
      if (key === "burn" || key === "weaken") {
        extras += `, ${key}: [${next[key][0]}, ${next[key][1]}]`;
      } else if (key === "life" || key === "pierce" || key === "double") {
        extras += `, ${key}: true`;
      } else {
        extras += `, ${key}: ${next[key]}`;
      }
    });
    return `      { name: ${nameToken}, cost: ${cost}, power: ${next.power}${extras} }${comma}`;
  });
  return out;
}

function dataFileText(text, balancedById) {
  /* data.js peut être récupéré en CRLF sur Windows : on repasse en LF. */
  const source = text.replace(/\r\n/g, "\n");
  const blockRe = /^  \{\n    no: "[^"]+",\n    id: "([^"]+)",[\s\S]*?\n  \}/gm;
  let replaced = 0;
  const output = source.replace(blockRe, (block, id) => {
    const balanced = balancedById.get(id);
    if (!balanced) throw new Error("Carte absente du rééquilibrage : " + id);
    replaced += 1;
    return rewriteDataBlock(block, balanced);
  });
  /* Texte de l'effet « double » aligné sur le plafond ×8 du moteur. */
  const doubleOld = 'if (attack.double) parts.push({ tag: "×2 par tour", long: "Double ses dégâts à chaque tour écoulé dans le combat." });';
  const doubleNew = 'if (attack.double) parts.push({ tag: "×2/tour (max ×8)", long: "Double ses dégâts à chaque tour écoulé dans le combat, jusqu\'à ×8." });';
  let patched = output;
  if (!patched.includes(doubleNew)) {
    if (!patched.includes(doubleOld)) throw new Error("Ligne de l'effet double introuvable dans data.js");
    patched = patched.replace(doubleOld, doubleNew);
  }
  /* En-tête de data.js : renvoie vers l'outil au lieu du vieux conseil manuel. */
  const headerOld =
    "   Chaque carte est un jeu Roblox : PV, passif et deux attaques.\n   Pour équilibrer, modifie hp, power et les effets, puis relance le test. */";
  const headerNew =
    "   Chaque carte est un jeu Roblox : PV, passif et deux attaques.\n   Les statistiques (PV, attaques, passifs) sont rééquilibrées par\n   tcg/tools/rebalance-cards.mjs : ne modifie pas les nombres à la main. */";
  if (!patched.includes(headerNew)) {
    if (!patched.includes(headerOld)) throw new Error("En-tête de data.js introuvable");
    patched = patched.replace(headerOld, headerNew);
  }
  return { output: patched, replaced };
}

/* ---------------- Programme principal ---------------- */

function main() {
  const require = createRequire(import.meta.url);
  const data = require(path.join(TCG_DIR, "data.js"));
  const rawAll = data.TCG_CARDS.concat(data.TCG_ADMIN_CARDS);
  const balancedById = new Map();
  rawAll.forEach((card) => {
    balancedById.set(card.id, balanceCard(card));
  });

  const webPath = path.join(TCG_DIR, "cards-web.js");
  const series2Path = path.join(TCG_DIR, "cards-series2.js");
  const dataPath = path.join(TCG_DIR, "data.js");

  const web = readJsonList(webPath);
  const series2 = readJsonList(series2Path);
  const webBalanced = applyToJsonCards(web.list, balancedById);
  const series2Balanced = applyToJsonCards(series2.list, balancedById);
  /* Tout est calculé avant d'écrire : une erreur ne laisse pas les fichiers à moitié réécrits. */
  const webOutput = jsonListFile(WEB_HEADER, webBalanced);
  const series2Output = jsonListFile(SERIES2_HEADER, series2Balanced);
  const dataResult = dataFileText(fs.readFileSync(dataPath, "utf8"), balancedById);
  fs.writeFileSync(webPath, webOutput);
  fs.writeFileSync(series2Path, series2Output);
  fs.writeFileSync(dataPath, dataResult.output);

  /* Résumé */
  const groups = new Map();
  rawAll.forEach((raw) => {
    const next = balancedById.get(raw.id);
    const before = cardRating(raw).total;
    const after = cardRating(next).total;
    const target = cardTarget(raw);
    const group = groups.get(raw.rarity) || { n: 0, before: 0, targetSum: 0, after: [], hpMin: 999, hpMax: 0, worst: 0 };
    group.n += 1;
    group.before += before;
    group.targetSum += target;
    group.after.push(after);
    group.hpMin = Math.min(group.hpMin, next.hp);
    group.hpMax = Math.max(group.hpMax, next.hp);
    group.worst = Math.max(group.worst, Math.abs(after - target));
    groups.set(raw.rarity, group);
  });
  console.log(`Cartes réécrites : ${webBalanced.length} (Série 1 web), ${series2Balanced.length} (Série 2), ${dataResult.replaced} (data.js).`);
  for (const rarity of Object.keys(TARGETS)) {
    const group = groups.get(rarity);
    if (!group) continue;
    const min = Math.min(...group.after);
    const max = Math.max(...group.after);
    const avg = group.after.reduce((sum, value) => sum + value, 0) / group.n;
    console.log(
      `${rarity.padEnd(10)} n=${String(group.n).padStart(3)} | note avant ${String(Math.round(group.before / group.n)).padStart(3)} → ` +
        `après ${avg.toFixed(1)} (cible ${(group.targetSum / group.n).toFixed(1)}, min ${min.toFixed(1)}, max ${max.toFixed(1)}, écart max ${group.worst.toFixed(1)}) | ` +
        `PV ${group.hpMin}-${group.hpMax}`
    );
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
