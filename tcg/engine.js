/* Blox TCG — moteur de combat.
   Aucune dépendance au DOM : le même code sert au navigateur et au test. */

(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TCGEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const MAX_ENERGY = 6;
  const START_ENERGY = 2;
  const ENERGY_GAIN = 2;
  const LAVA_ROUND = 20;

  function other(side) {
    return side === "player" ? "ai" : "player";
  }

  function unitFromCard(card) {
    /* Une finition (Water, Fire, Diamond, Rainbow) ajoute son bonus.
       Le bonus est calculé par l'appelant à partir de la version choisie. */
    const bonus = card.bonus || null;
    const shield =
      (card.passive.key === "shieldStart" ? card.passive.value : 0) +
      (bonus && Number(bonus.shield) ? Number(bonus.shield) : 0);
    return {
      id: card.id,
      card,
      bonus,
      hp: card.hp,
      maxHp: card.hp,
      shield,
      rage: 0,
      burn: null,
      weak: null,
      alive: true
    };
  }

  function createSide(name, cards, isAi) {
    return {
      name,
      isAi,
      energy: 0,
      active: 0,
      team: cards.map(unitFromCard),
      dealt: 0,
      taken: 0
    };
  }

  function getActive(state, sideKey) {
    const side = state[sideKey];
    return side.team[side.active] || null;
  }

  function activeCard(state, sideKey) {
    const unit = getActive(state, sideKey);
    return unit ? unit.card : null;
  }

  function addLog(state, side, text) {
    state.log.push({ side, text });
    if (state.log.length > 60) state.log.shift();
  }

  function createBattle(playerCards, aiCards, opts) {
    const options = opts || {};
    const state = {
      round: 1,
      side: "player",
      phase: "choose",
      over: false,
      winner: null,
      player: createSide("Toi", playerCards, false),
      ai: createSide(options.aiName || "NoobMaster_42", aiCards, true),
      log: [],
      version: 0
    };

    addLog(state, "neutral", state.ai.name + " entre dans l'arène avec 3 jeux.");
    addLog(state, "neutral", "Les deux équipes commencent avec 2 points d'énergie.");
    startTurn(state, []);
    return state;
  }

  function lavaDamage(round) {
    if (round < LAVA_ROUND) return 0;
    if (round < 30) return 5;
    if (round < 40) return 10;
    return 18;
  }

  /* Dégâts de base d'une attaque. Une attaque « double » multiplie ses
     dégâts par 2 à chaque tour écoulé dans le combat, sans dépasser ×8
     (tour 1 : ×1, tour 2 : ×2, tour 3 : ×4, tour 4 et après : ×8). */
  const DOUBLE_MAX = 8;
  function attackPower(attack, round) {
    const base = Math.max(0, Number(attack && attack.power) || 0);
    if (!base) return 0;
    if (!attack.double) return base;
    const elapsed = Math.max(0, Math.floor(Number(round) || 1) - 1);
    return base * Math.min(DOUBLE_MAX, Math.pow(2, elapsed));
  }

  function healUnit(state, unit, amount, sideKey) {
    const before = unit.hp;
    unit.hp = Math.min(unit.maxHp, unit.hp + amount);
    const healed = unit.hp - before;
    if (healed > 0) {
      addLog(state, sideKey, unit.card.name + " récupère " + healed + " PV.");
    }
    return healed;
  }

  function handleKO(state, sideKey, events) {
    const side = state[sideKey];
    const unit = side.team[side.active];
    if (!unit || unit.hp > 0) return false;

    unit.hp = 0;
    unit.alive = false;
    unit.burn = null;
    unit.weak = null;
    unit.shield = 0;
    addLog(state, sideKey, unit.card.name + " est KO.");
    events.push({ type: "ko", side: sideKey, cardId: unit.id });

    const nextIndex = side.team.findIndex((u) => u.alive);
    if (nextIndex === -1) {
      state.over = true;
      state.phase = "over";
      state.winner = other(sideKey);
      events.push({ type: "over", winner: state.winner });
      addLog(state, "neutral", state.winner === "player" ? "Tu gagnes le combat !" : state.ai.name + " gagne le combat.");
      return true;
    }

    side.active = nextIndex;
    const next = side.team[nextIndex];
    events.push({ type: "enter", side: sideKey, cardId: next.id });
    addLog(state, sideKey, next.card.name + " entre dans l'arène.");
    return false;
  }

  /* Passif « aura » : infligé à la carte adverse à la fin du tour de la carte
     qui le porte. Comme la brûlure, il touche les PV directement. */
  function applyAura(state, sideKey, unit, events) {
    if (state.over) return;
    const foeKey = other(sideKey);
    const foe = state[foeKey];
    const target = foe.team[foe.active];
    const amount = Math.max(0, Number(unit.card.passive.value) || 0);
    if (!target || !target.alive || amount <= 0) return;
    target.hp = Math.max(0, target.hp - amount);
    state[sideKey].dealt += amount;
    foe.taken += amount;
    addLog(state, sideKey, unit.card.passive.name + " inflige " + amount + " dégâts à " + target.card.name + ".");
    events.push({ type: "aura", side: foeKey, amount: amount });
    if (target.hp <= 0) handleKO(state, foeKey, events);
  }

  function startTurn(state, events) {
    if (state.over) return;
    const sideKey = state.side;
    const side = state[sideKey];
    side.energy = Math.min(MAX_ENERGY, side.energy + ENERGY_GAIN);

    let unit = side.team[side.active];

    const lava = lavaDamage(state.round);
    if (lava > 0 && unit && unit.alive) {
      unit.hp = Math.max(0, unit.hp - lava);
      addLog(state, "neutral", "La lave monte : " + unit.card.name + " perd " + lava + " PV.");
      events.push({ type: "lava", side: sideKey, amount: lava });
      if (handleKO(state, sideKey, events)) return;
      unit = side.team[side.active];
    }

    if (unit && unit.alive && unit.burn) {
      const burn = unit.burn;
      unit.hp = Math.max(0, unit.hp - burn.amount);
      addLog(state, sideKey, burn.amount + " dégâts de brûlure sur " + unit.card.name + ".");
      events.push({ type: "burn", side: sideKey, amount: burn.amount });
      burn.turns -= 1;
      if (burn.turns <= 0) unit.burn = null;
      if (handleKO(state, sideKey, events)) return;
    }

    state.phase = "choose";
    events.push({ type: "turn", side: sideKey, round: state.round });
    addLog(
      state,
      "neutral",
      "Tour " + state.round + " — " + (sideKey === "player" ? "à toi de jouer." : side.name + " réfléchit.")
    );
  }

  function finishTurn(state, events) {
    if (state.over) return;
    const sideKey = state.side;
    const side = state[sideKey];
    const unit = side.team[side.active];

    if (unit && unit.alive) {
      const regen = (unit.card.passive.key === "regen" ? unit.card.passive.value : 0) +
        (unit.bonus && Number(unit.bonus.regen) ? Number(unit.bonus.regen) : 0);
      if (regen > 0 && unit.hp < unit.maxHp) {
        const healed = healUnit(state, unit, regen, sideKey);
        if (healed) events.push({ type: "regen", side: sideKey, amount: healed });
      }
      if (unit.card.passive.key === "aura") {
        applyAura(state, sideKey, unit, events);
        if (state.over) return;
      }
      if (unit.weak) {
        unit.weak.turns -= 1;
        if (unit.weak.turns <= 0) unit.weak = null;
      }
    }

    state.side = other(sideKey);
    if (state.side === "player") state.round += 1;
    startTurn(state, events);
  }

  function attackDamage(attacker, attack, defender, round) {
    let damage = attackPower(attack, round);
    if (damage <= 0) return { damage: 0, blocked: 0 };
    damage += attacker.rage;
    if (attacker.card.passive.key === "power") damage += attacker.card.passive.value;
    if (attacker.bonus && Number(attacker.bonus.power)) damage += Number(attacker.bonus.power);
    if (attacker.weak) damage -= attacker.weak.amount;
    if (defender.card.passive.key === "armor") damage -= defender.card.passive.value;
    damage = Math.max(1, damage);

    let blocked = 0;
    if (!attack.pierce && defender.shield > 0) {
      blocked = Math.min(defender.shield, damage);
      defender.shield -= blocked;
      damage -= blocked;
    }
    return { damage, blocked };
  }

  function applyAttack(state, action, events) {
    const sideKey = state.side;
    const side = state[sideKey];
    const foeKey = other(sideKey);
    const foe = state[foeKey];
    const unit = side.team[side.active];
    const target = foe.team[foe.active];
    const attack = unit.card.attacks[action.index];

    if (!attack || side.energy < attack.cost) return false;
    side.energy -= attack.cost;

    const result = attackDamage(unit, attack, target, state.round);
    let damage = result.damage;
    let blocked = result.blocked;
    let dealt = 0;

    if (damage > 0) {
      dealt = Math.min(damage, target.hp);
      target.hp = Math.max(0, target.hp - damage);
      side.dealt += damage;
      foe.taken += damage;
    }

    const event = {
      type: "attack",
      side: sideKey,
      cardId: unit.id,
      targetId: target.id,
      name: attack.name,
      cost: attack.cost,
      damage,
      blocked,
      heal: 0,
      maxHp: 0,
      shield: 0,
      burn: 0,
      weaken: 0,
      rage: 0
    };

    if (attack.heal) {
      event.heal = healUnit(state, unit, attack.heal, sideKey);
    }
    if (attack.maxHp) {
      const gain = Math.max(0, Math.round(Number(attack.maxHp) || 0));
      if (gain > 0) {
        unit.maxHp += gain;
        unit.hp = Math.min(unit.maxHp, unit.hp + gain);
        event.maxHp = gain;
        addLog(state, sideKey, unit.card.name + " gagne +" + gain + " PV max.");
      }
    }
    if (attack.shield) {
      unit.shield += attack.shield;
      event.shield = attack.shield;
    }
    if (attack.rage) {
      unit.rage += attack.rage;
      event.rage = attack.rage;
      addLog(state, sideKey, unit.card.name + " gagne +" + attack.rage + " rage.");
    }
    if (attack.burn && target.hp > 0) {
      target.burn = { amount: attack.burn[0], turns: attack.burn[1] };
      event.burn = attack.burn[0];
    }
    if (attack.weaken && target.hp > 0) {
      target.weak = { amount: attack.weaken[0], turns: attack.weaken[1] };
      event.weaken = attack.weaken[0];
    }
    if (attack.life && damage > 0) {
      const stolen = healUnit(state, unit, Math.round(damage / 2), sideKey);
      event.heal += stolen;
    }
    if (unit.card.passive.key === "lifesteal" && dealt > 0) {
      const pct = Math.max(0, Number(unit.card.passive.value) || 0);
      if (pct > 0) {
        const stolen = healUnit(state, unit, Math.round((dealt * pct) / 100), sideKey);
        event.heal += stolen;
      }
    }

    const verb = damage > 0 ? "inflige " + damage + " dégâts à" : "attaque";
    let line = unit.card.name + " utilise " + attack.name + " et " + verb + " " + target.card.name + ".";
    if (blocked > 0) line += " (" + blocked + " bloqués par le bouclier)";
    if (attack.pierce) line += " Le bouclier est ignoré.";
    addLog(state, sideKey, line);
    events.push(event);

    if (target.hp <= 0) handleKO(state, foeKey, events);
    return true;
  }

  function applySwap(state, action, events) {
    const sideKey = state.side;
    const side = state[sideKey];
    const next = side.team[action.index];
    if (!next || !next.alive || action.index === side.active) return false;
    const current = side.team[side.active];
    side.active = action.index;
    addLog(state, sideKey, current.card.name + " laisse sa place à " + next.card.name + ".");
    events.push({ type: "swap", side: sideKey, from: current.id, to: next.id });
    return true;
  }

  function applyWait(state, action, events) {
    const sideKey = state.side;
    const side = state[sideKey];
    side.energy = Math.min(MAX_ENERGY, side.energy + 1);
    addLog(
      state,
      sideKey,
      sideKey === "player"
        ? "Tu laisses passer ton tour et gagnes 1 point d'énergie."
        : side.name + " laisse passer son tour et gagne 1 point d'énergie."
    );
    events.push({ type: "wait", side: sideKey, energy: side.energy });
    return true;
  }

  function applyAction(state, action) {
    if (!state || state.over || !action) return [];
    const events = [];
    let ok = false;

    if (action.type === "attack") ok = applyAttack(state, action, events);
    else if (action.type === "swap") ok = applySwap(state, action, events);
    else if (action.type === "wait") ok = applyWait(state, action, events);

    if (!ok) return [];
    if (!state.over) finishTurn(state, events);
    state.version += 1;
    return events;
  }

  /* ---------------- IA ---------------- */

  function scoreAttack(state, sideKey, attack, unit, target) {
    const power = attackPower(attack, state && state.round);
    let score = power + unit.rage;
    if (unit.card.passive.key === "power") score += unit.card.passive.value;
    if (unit.bonus && Number(unit.bonus.power)) score += Number(unit.bonus.power);
    if (unit.weak) score -= unit.weak.amount;
    if (target.card.passive.key === "armor") score -= target.card.passive.value;
    if (attack.burn) score += attack.burn[0] * attack.burn[1] * 0.8;
    if (attack.weaken) score += attack.weaken[0] * attack.weaken[1] * 0.6;
    if (attack.rage) score += attack.rage * 3;
    if (attack.shield) score += attack.shield * 0.5;
    if (attack.life) score += power * 0.4;
    if (unit.card.passive.key === "lifesteal" && power > 0) {
      const dealt = Math.max(0, power + unit.rage - (attack.pierce ? 0 : target.shield));
      score += dealt * (Math.max(0, Number(unit.card.passive.value) || 0) / 100) * (unit.hp < unit.maxHp * 0.7 ? 0.9 : 0.25);
    }
    if (attack.pierce) score += Math.min(target.shield, 10) * 0.8;
    if (attack.heal) score += attack.heal * (unit.hp < unit.maxHp * 0.55 ? 1.5 : 0.3);
    if (attack.maxHp) score += attack.maxHp * 0.6;

    let lethal = false;
    if (power > 0) {
      let damage = power + unit.rage;
      if (unit.card.passive.key === "power") damage += unit.card.passive.value;
      if (unit.bonus && Number(unit.bonus.power)) damage += Number(unit.bonus.power);
      if (unit.weak) damage -= unit.weak.amount;
      if (target.card.passive.key === "armor") damage -= target.card.passive.value;
      damage = Math.max(1, damage);
      if (!attack.pierce) damage = Math.max(0, damage - target.shield);
      if (damage >= target.hp) {
        lethal = true;
        score += 500;
      }
    }
    return { score, lethal };
  }

  function bestBenchValue(side, round) {
    let best = { value: 0, index: -1 };
    side.team.forEach((unit, index) => {
      if (!unit.alive || index === side.active) return;
      let attackValue = 0;
      unit.card.attacks.forEach((attack) => {
        if (attack.cost <= side.energy) {
          attackValue = Math.max(attackValue, attackPower(attack, round) + (attack.heal || 0) * 0.4 + (attack.maxHp || 0) * 0.4 + (attack.shield || 0) * 0.4);
        }
      });
      const value =
        attackValue * (0.55 + 0.45 * (unit.hp / unit.maxHp)) +
        (unit.card.passive.key === "armor" ? 3 : 0) +
        (unit.card.passive.key === "lifesteal" ? 4 : 0) +
        (unit.card.passive.key === "aura" ? (Number(unit.card.passive.value) || 0) * 3 : 0) +
        unit.shield * 0.2;
      if (value > best.value) best = { value, index };
    });
    return best;
  }

  /* ---------------- IA du combat admin ----------------
     Recherche à plusieurs coups sur une copie de l'état : l'IA essaie toutes
     ses actions, puis la meilleure réponse de l'adversaire, puis sa riposte,
     et garde celle qui donne la meilleure position (minimax alpha-bêta). */
  const ADMIN_SEARCH_DEPTH = 5;

  function cloneBattleState(state) {
    const cloneSide = (side) => ({
      name: side.name,
      isAi: side.isAi,
      energy: side.energy,
      active: side.active,
      dealt: side.dealt,
      taken: side.taken,
      team: side.team.map((unit) => ({
        id: unit.id,
        card: unit.card,
        bonus: unit.bonus,
        hp: unit.hp,
        maxHp: unit.maxHp,
        shield: unit.shield,
        rage: unit.rage,
        alive: unit.alive,
        burn: unit.burn ? { amount: unit.burn.amount, turns: unit.burn.turns } : null,
        weak: unit.weak ? { amount: unit.weak.amount, turns: unit.weak.turns } : null
      }))
    });
    return {
      round: state.round,
      side: state.side,
      phase: state.phase,
      over: state.over,
      winner: state.winner,
      player: cloneSide(state.player),
      ai: cloneSide(state.ai),
      log: [],
      version: state.version
    };
  }

  function adminActions(state, sideKey) {
    const side = state[sideKey];
    const unit = side.team[side.active];
    const actions = [];
    if (unit && unit.alive) {
      unit.card.attacks.forEach((attack, index) => {
        if (attack.cost <= side.energy) actions.push({ type: "attack", index });
      });
      actions.push({ type: "wait" });
      side.team.forEach((next, index) => {
        if (index !== side.active && next.alive) actions.push({ type: "swap", index });
      });
    } else {
      actions.push({ type: "wait" });
    }
    return actions;
  }

  /* Valeur approximative d'une unité pour l'IA admin : PV, bouclier, rage
     (utile aux prochaines attaques), passifs et malus en cours. */
  function adminUnitValue(unit) {
    if (!unit || !unit.alive || unit.hp <= 0) return 0;
    let value = unit.hp + unit.shield * 0.8 + unit.rage * 1.5;
    const passive = unit.card.passive || {};
    if (passive.key === "armor") value += (Number(passive.value) || 0) * 5;
    else if (passive.key === "regen") value += Math.min(Number(passive.value) || 0, 12) * 2.5;
    else if (passive.key === "power") value += (Number(passive.value) || 0) * 3.5;
    else if (passive.key === "lifesteal") value += 8;
    else if (passive.key === "aura") value += (Number(passive.value) || 0) * 5;
    if (unit.burn && unit.burn.turns > 0) {
      value -= Math.min(unit.burn.amount * unit.burn.turns, unit.hp) * 0.45;
    }
    if (unit.weak && unit.weak.turns > 0) {
      value -= Math.min(unit.weak.amount * unit.weak.turns, Math.max(1, unit.hp)) * 0.35;
    }
    return value;
  }

  function adminSideValue(state, sideKey) {
    const side = state[sideKey];
    /* L'énergie non dépensée garde une valeur pour préparer une grosse attaque. */
    let value = side.energy * 3;
    side.team.forEach((unit) => {
      value += adminUnitValue(unit);
    });
    return value;
  }

  function adminRemainingHp(state, sideKey) {
    let total = 0;
    state[sideKey].team.forEach((unit) => {
      if (unit.alive && unit.hp > 0) total += unit.hp + unit.shield * 0.5;
    });
    return total;
  }

  function adminEvaluate(state, sideKey) {
    if (state.over) {
      /* Fin de combat : seuls les PV restants comptent (la rage ou l'énergie
         non dépensées ne servent plus à rien). */
      const result = state.winner === sideKey ? 100000 : -100000;
      return result + adminRemainingHp(state, sideKey) - adminRemainingHp(state, other(sideKey));
    }
    return adminSideValue(state, sideKey) - adminSideValue(state, other(sideKey));
  }

  function adminSearch(state, sideKey, depth, alpha, beta) {
    if (state.over || depth <= 0) return adminEvaluate(state, sideKey);
    const acting = state.side;
    const maximizing = acting === sideKey;
    const actions = adminActions(state, acting);
    let best = maximizing ? -Infinity : Infinity;
    for (let i = 0; i < actions.length; i += 1) {
      const next = cloneBattleState(state);
      const events = applyAction(next, actions[i]);
      if (!events.length) continue;
      const score = adminSearch(next, sideKey, depth - 1, alpha, beta);
      if (maximizing) {
        if (score > best) best = score;
        if (best > alpha) alpha = best;
      } else {
        if (score < best) best = score;
        if (best < beta) beta = best;
      }
      if (beta <= alpha) break;
    }
    return best;
  }

  function chooseAdminAction(state, sideKey) {
    if (state.over || state.side !== sideKey) return { type: "wait" };
    const side = state[sideKey];
    const unit = side.team[side.active];
    if (!unit || !unit.alive) {
      const index = side.team.findIndex((next) => next.alive);
      return index === -1 ? { type: "wait" } : { type: "swap", index };
    }
    const actions = adminActions(state, sideKey);
    let bestAction = actions[actions.length - 1] || { type: "wait" };
    let bestScore = -Infinity;
    for (let i = 0; i < actions.length; i += 1) {
      const next = cloneBattleState(state);
      const events = applyAction(next, actions[i]);
      if (!events.length) continue;
      const score = adminSearch(next, sideKey, ADMIN_SEARCH_DEPTH, bestScore, Infinity);
      if (score > bestScore) {
        bestScore = score;
        bestAction = actions[i];
      }
    }
    return bestAction;
  }

  /* level : "easy" (IA distraite), "normal" (IA actuelle), "hard" (IA qui
     vise juste et change de carte au bon moment), "impossible" (IA parfaite,
     sans erreur ni hésitation), "admin" (IA du combat admin, qui calcule
     plusieurs coups à l'avance). */
  function chooseAction(state, sideKey, rng, level) {
    if (level === "admin") return chooseAdminAction(state, sideKey);
    const random = rng || Math.random;
    const skill = level === "easy" ? "easy" : level === "impossible" ? "impossible" : level === "hard" ? "hard" : "normal";
    const me = state[sideKey];
    const foe = state[other(sideKey)];
    const unit = me.team[me.active];
    const target = foe.team[foe.active];

    if (!unit || !unit.alive) {
      const index = me.team.findIndex((u) => u.alive);
      return index === -1 ? { type: "wait" } : { type: "swap", index };
    }

    const options = [];
    unit.card.attacks.forEach((attack, index) => {
      if (attack.cost > me.energy) return;
      const scored = scoreAttack(state, sideKey, attack, unit, target);
      const noise = skill === "hard" || skill === "impossible" ? 1 : skill === "easy" ? 0.55 + random() * 0.9 : 0.9 + random() * 0.2;
      options.push({
        action: { type: "attack", index },
        score: scored.score * noise,
        lethal: scored.lethal
      });
    });

    const bench = bestBenchValue(me, state.round);
    const hasLethal = options.some((option) => option.lethal);

    if (skill === "easy") {
      if (!options.length) {
        if (bench.index >= 0 && bench.value > 2 && random() < 0.5) return { type: "swap", index: bench.index };
        return { type: "wait" };
      }
      if (hasLethal && random() < 0.55) return options.find((option) => option.lethal).action;
      return options[Math.floor(random() * options.length)].action;
    }

    if (skill === "hard" || skill === "impossible") {
      if (hasLethal) {
        if (skill === "impossible") {
          const kills = options.filter((option) => option.lethal).sort((a, b) => b.score - a.score);
          return kills[0].action;
        }
        return options.find((option) => option.lethal).action;
      }
      if (!options.length) {
        if (bench.index >= 0 && bench.value > 1) return { type: "swap", index: bench.index };
        return { type: "wait" };
      }
      options.sort((a, b) => b.score - a.score);
      const lowHp = unit.hp / unit.maxHp < (skill === "impossible" ? 0.5 : 0.4);
      if (bench.index >= 0 && lowHp && bench.value > options[0].score * 0.55) {
        return { type: "swap", index: bench.index };
      }
      if (bench.index >= 0 && bench.value > options[0].score * (skill === "impossible" ? 1.1 : 1.15)) {
        return { type: "swap", index: bench.index };
      }
      return options[0].action;
    }

    if (!options.length) {
      if (bench.index >= 0 && bench.value > 2) return { type: "swap", index: bench.index };
      return { type: "wait" };
    }

    const lowHp = unit.hp / unit.maxHp < 0.3;
    if (!hasLethal && lowHp && bench.index >= 0 && random() < 0.35) {
      return { type: "swap", index: bench.index };
    }

    options.sort((a, b) => b.score - a.score);
    if (!hasLethal && options.length > 1 && options[1].score > options[0].score * 0.92 && random() < 0.3) {
      return options[1].action;
    }
    return options[0].action;
  }

  return {
    MAX_ENERGY: MAX_ENERGY,
    START_ENERGY: START_ENERGY,
    LAVA_ROUND: LAVA_ROUND,
    createBattle: createBattle,
    applyAction: applyAction,
    chooseAction: chooseAction,
    getActive: getActive,
    activeCard: activeCard,
    lavaDamage: lavaDamage,
    attackPower: attackPower,
    other: other
  };
});
