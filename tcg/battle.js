/* Blox TCG — écran de combat contre l'IA, ou duel en ligne. */

(function () {
  "use strict";

  const AI_NAMES = [
    "NoobMaster_42",
    "xX_BloxNinja_Xx",
    "BaconHair99",
    "PizzaLord",
    "ShadowPiggy",
    "TowerClimber7",
    "Guest_1337",
    "FruitKing",
    "LavaRunner",
    "SirBuildALot"
  ];

  const SOLO_DIFFICULTIES = {
    facile: { label: "Facile", blurb: "IA distraite et équipe plus faible.", win: 20, lose: 5, level: "easy", tone: "easy" },
    normal: { label: "Normal", blurb: "Le combat classique, équilibré.", win: 40, lose: 12, level: "normal", tone: "normal" },
    difficile: { label: "Difficile", blurb: "IA qui vise juste et cartes puissantes.", win: 90, lose: 25, level: "hard", tone: "hard" },
    impossible: { label: "Impossible", blurb: "IA parfaite et cartes ultimes renforcées.", win: 250, lose: 40, level: "impossible", tone: "impossible" },
    admin: { label: "Admin", blurb: "Les trois cartes Admin, IA redoutable.", win: 250, lose: 40, level: "admin", tone: "admin" }
  };
  /* Combat admin : bouton minuscule ouvert à tous, l'IA aligne les trois
     cartes Admin et calcule plusieurs coups à l'avance. */
  /* Combat impossible : l'équipe adverse prend les trois cartes les plus
     fortes et chacune gagne des PV, des dégâts, du bouclier et du soin. */
  const IMPOSSIBLE_BOOST = { hp: 1.4, power: 8, shield: 20, regen: 4 };
  const PVP_REWARD = { win: 75, lose: 25 };

  let battle = null;
  let timer = null;
  let lastEvents = [];
  let busy = false;
  let resultShown = false;
  let rewarded = false;
  let remote = null;
  let remoteMeta = null;
  let soloReward = null;
  let soloDifficulty = "normal";

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function randomTeam(exclude) {
    const pool = TCG_CARDS.filter((card) => !exclude || exclude.indexOf(card.id) === -1);
    const copy = pool.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    /* Trois noms différents, comme dans l'équipe du joueur. */
    const picked = [];
    const names = new Set();
    copy.forEach((card) => {
      if (picked.length >= 3) return;
      const key = String(card.name || "").trim().toLowerCase();
      if (names.has(key)) return;
      names.add(key);
      picked.push(card.id);
    });
    return picked;
  }

  function difficultyKey(key) {
    return Object.prototype.hasOwnProperty.call(SOLO_DIFFICULTIES, key) ? key : "normal";
  }

  function difficultyInfo(key) {
    return SOLO_DIFFICULTIES[difficultyKey(key)];
  }

  /* Force approximative d'une carte : rareté, PV et meilleure attaque. */
  function cardStrength(card) {
    const rarity = (TCG_RARITIES[card.rarity] && TCG_RARITIES[card.rarity].rank) || 1;
    let attack = 0;
    (card.attacks || []).forEach((move) => {
      /* Les attaques « double » montent en puissance : on les évalue au tour 2. */
      attack = Math.max(attack, TCGEngine.attackPower(move, 2));
    });
    return rarity * 45 + (Number(card.hp) || 0) + attack * 2.2;
  }

  /* Facile : IA qui pioche dans les cartes les plus faibles. Difficile :
     IA qui pioche dans les plus fortes. Impossible : les trois plus fortes.
     Normal : tirage aléatoire. */
  function teamForDifficulty(difficulty, exclude) {
    const key = difficultyKey(difficulty);
    if (key === "admin") {
      /* Ordre de combat : Blox TCG, Roblox Studio, puis Builderman en dernier,
         pour que les trois cartes Admin entrent tour à tour dans l'arène. */
      const ids = typeof TCG_ADMIN_CARDS === "undefined" ? [] : TCG_ADMIN_CARDS.slice(0, 3).map((card) => card.id).reverse();
      return ids.length === 3 ? ids : randomTeam(exclude);
    }
    if (key === "normal") return randomTeam(exclude);
    const pool = TCG_CARDS.filter((card) => !exclude || exclude.indexOf(card.id) === -1).slice();
    if (key === "impossible") {
      pool.sort((a, b) => cardStrength(b) - cardStrength(a));
      const picked = [];
      const names = new Set();
      pool.forEach((card) => {
        if (picked.length >= 3) return;
        const name = String(card.name || "").trim().toLowerCase();
        if (names.has(name)) return;
        names.add(name);
        picked.push(card.id);
      });
      return picked.length === 3 ? picked : randomTeam(exclude);
    }
    pool.sort((a, b) => cardStrength(b) - cardStrength(a));
    const size = Math.max(3, Math.round(pool.length * (key === "facile" ? 0.45 : 0.22)));
    const slice = key === "facile" ? pool.slice(pool.length - size) : pool.slice(0, size);
    const copy = slice.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    const picked = [];
    const names = new Set();
    copy.forEach((card) => {
      if (picked.length >= 3) return;
      const name = String(card.name || "").trim().toLowerCase();
      if (names.has(name)) return;
      names.add(name);
      picked.push(card.id);
    });
    if (picked.length < 3) return randomTeam(exclude);
    return picked;
  }

  /* Version renforcée d'une carte pour le combat impossible. */
  function impossibleCard(card) {
    if (!card) return card;
    return Object.assign({}, card, {
      hp: Math.round((Number(card.hp) || 100) * IMPOSSIBLE_BOOST.hp),
      bonus: { power: IMPOSSIBLE_BOOST.power, shield: IMPOSSIBLE_BOOST.shield, regen: IMPOSSIBLE_BOOST.regen }
    });
  }

  function pickName() {
    return AI_NAMES[Math.floor(Math.random() * AI_NAMES.length)];
  }

  function pips(value) {
    let html = "";
    for (let i = 0; i < TCGEngine.MAX_ENERGY; i += 1) {
      html += '<i class="' + (i < value ? "is-on" : "") + '"></i>';
    }
    return '<span class="pip-row" aria-label="Énergie : ' + value + " sur " + TCGEngine.MAX_ENERGY + '">' + html + "</span>";
  }

  function shortName(name) {
    return name.length > 14 ? name.slice(0, 13) + "…" : name;
  }

  function meKey() {
    return remote ? remote.mySide : "player";
  }

  function foeKey() {
    return TCGEngine.other(meKey());
  }

  function canActNow() {
    return battle && !battle.over && battle.side === meKey() && !busy;
  }

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  /* La carte jouée prend la finition choisie par le joueur. */
  function battleCard(id) {
    const card = TCG_BY_ID[id];
    const user = window.TCGApi ? TCGApi.state.user : null;
    const variant = user && user.active ? user.active[id] : "";
    if (!card || !variant || variant === "base" || !TCG_VARIANTS[variant]) return card;
    return Object.assign({}, card, { variant, bonus: TCG_VARIANTS[variant].bonus || null });
  }

  function create(playerIds, aiIds, forcedName, difficulty) {
    clearTimeout(timer);
    timer = null;
    lastEvents = [];
    busy = false;
    resultShown = false;
    rewarded = false;
    remote = null;
    remoteMeta = null;
    soloReward = null;
    soloDifficulty = difficultyKey(difficulty || soloDifficulty);
    const aiName = forcedName || (soloDifficulty === "admin" ? "Admin" : pickName());
    const enemyCards = aiIds.map((id) => TCG_BY_ID[id]).filter(Boolean);
    battle = TCGEngine.createBattle(
      playerIds.map(battleCard),
      soloDifficulty === "impossible" ? enemyCards.map(impossibleCard) : enemyCards,
      { aiName: aiName }
    );
  }

  function start(playerIds, aiIds, difficulty) {
    const diff = difficultyKey(difficulty);
    const playerTeam = (playerIds && playerIds.length ? playerIds : randomTeam()).slice(0, 3);
    const aiTeam = (aiIds && aiIds.length ? aiIds : teamForDifficulty(diff, playerTeam)).slice(0, 3);
    create(playerTeam, aiTeam, null, diff);
    if (location.hash === "#/combat") mount();
    else location.hash = "#/combat";
  }

  function startRemote(config) {
    clearTimeout(timer);
    timer = null;
    lastEvents = [];
    busy = false;
    resultShown = false;
    rewarded = true;
    remoteMeta = null;
    soloReward = null;
    remote = {
      mySide: config.mySide === "ai" ? "ai" : "player",
      onAction: typeof config.onAction === "function" ? config.onAction : function () {},
      onLeave: typeof config.onLeave === "function" ? config.onLeave : function () {}
    };
    battle = config.state;
    const host = $("#battle-root");
    if (!host) return;
    host.onclick = onClick;
    render();
  }

  function remoteUpdate(state, events, meta) {
    if (!remote) return;
    battle = state;
    lastEvents = events || [];
    busy = false;
    if (meta) remoteMeta = meta;
    render();
  }

  function remoteError(state) {
    busy = false;
    if (state) battle = state;
    render();
  }

  function hasBattle() {
    return !!battle;
  }

  function mount() {
    const host = $("#battle-root");
    if (!host) return;
    if (!battle) {
      host.innerHTML =
        '<div class="battle-empty"><p class="battle-empty__k">Aucun combat en cours</p>' +
        "<h2>Choisis ton équipe pour entrer dans l'arène.</h2>" +
        '<a class="btn btn--primary" href="#/jouer">Aller jouer</a></div>';
      return;
    }
    host.onclick = onClick;
    if (!remote && battle.side === "ai" && !battle.over) scheduleAI(600);
    render();
  }

  function leave() {
    clearTimeout(timer);
    timer = null;
    if (remote) {
      remote = null;
      remoteMeta = null;
    }
  }

  function scheduleAI(delay) {
    clearTimeout(timer);
    timer = setTimeout(aiTurn, delay);
  }

  function aiTurn() {
    timer = null;
    if (!battle || battle.over || remote) return;
    if (!$("#battle-root")) {
      busy = false;
      return;
    }
    const action = TCGEngine.chooseAction(battle, "ai", null, difficultyInfo(soloDifficulty).level);
    let events = TCGEngine.applyAction(battle, action);
    if (!events.length) {
      events = TCGEngine.applyAction(battle, { type: "wait" });
    }
    lastEvents = events;
    busy = false;
    render();
  }

  function playerAction(action) {
    if (!battle || battle.over || battle.side !== meKey() || busy) return;
    if (remote) {
      busy = true;
      render();
      remote.onAction(action);
      return;
    }
    const events = TCGEngine.applyAction(battle, action);
    if (!events.length) return;
    lastEvents = events;
    render();
    if (!battle.over && battle.side === "ai") {
      busy = true;
      scheduleAI(950);
    }
  }

  function onClick(event) {
    if (event.target.closest("[data-remote-leave]")) {
      if (remote) remote.onLeave();
      return;
    }
    const attackBtn = event.target.closest("[data-attack]");
    if (attackBtn) {
      playerAction({ type: "attack", index: Number(attackBtn.dataset.attack) });
      return;
    }
    const swapBtn = event.target.closest("[data-swap]");
    if (swapBtn) {
      playerAction({ type: "swap", index: Number(swapBtn.dataset.swap) });
      return;
    }
    const actionBtn = event.target.closest("[data-act]");
    if (!actionBtn) return;
    if (actionBtn.dataset.act === "wait") playerAction({ type: "wait" });
  }

  function benchHTML(side, isPlayer) {
    return side.team
      .map((unit, index) => {
        const active = index === side.active;
        return (
          '<span class="bench' + (active ? " is-active" : "") + (unit.alive ? "" : " is-ko") + '" title="' + unit.card.name + '">' +
          '<span class="bench__art">' + TCG_ART.svg(unit.card) + "</span>" +
          '<span class="bench__txt"><b>' + shortName(unit.card.name) + "</b><span>" + (unit.alive ? unit.hp + " PV" : "KO") + "</span></span>" +
          "</span>"
        );
      })
      .join("");
  }

  function sideHTML(key) {
    const side = battle[key];
    const unit = TCGEngine.getActive(battle, key);
    const isMe = key === meKey();
    const pct = Math.max(0, Math.min(100, (unit.hp / unit.maxHp) * 100));
    const low = pct <= 30;
    const head =
      '<div class="side__head">' +
      '<div class="side__who"><i class="dot dot--' + (isMe ? "you" : "foe") + '"></i>' +
      "<b>" + (isMe ? "Toi" : side.name) + "</b></div>" +
      '<div class="side__energy">' + pips(side.energy) + "<span>" + side.energy + "</span></div>" +
      "</div>";
    const fighter =
      '<div class="fighter' + (low ? " is-low" : "") + '" data-fighter="' + key + '">' +
      TCGUI.card(unit.card, {
        hp: unit.hp,
        maxHp: unit.maxHp,
        statuses: TCGUI.statusChips(unit),
        variant: unit.card.variant,
        battle: true
      }) +
      '<div class="fighter__hp"><span>' + unit.hp + " / " + unit.maxHp + " PV</span><div><i style=\"width:" + pct + '%"></i></div></div>' +
      "</div>";

    return (
      '<div class="side side--' + (isMe ? "you" : "foe") + '">' +
      head +
      fighter +
      '<div class="side__bench">' + benchHTML(side, isMe) + "</div>" +
      "</div>"
    );
  }

  function moveHTML(attack, index, energy, canAct) {
    const effects = tcgEffectParts(attack).map((part) => part.tag).join(" · ") || "Dégâts purs";
    const disabled = !canAct || energy < attack.cost;
    const power = TCGEngine.attackPower(attack, battle.round);
    return (
      '<button type="button" class="move" data-attack="' + index + '"' + (disabled ? " disabled" : "") + ">" +
      '<span class="move__cost">' + attack.cost + "</span>" +
      '<span class="move__main"><b>' + attack.name + "</b><small>" + effects + "</small></span>" +
      '<span class="move__dmg">' + (power > 0 ? power : "—") + "</span>" +
      "</button>"
    );
  }

  function swapHTML() {
    const side = battle[meKey()];
    const items = side.team
      .map((unit, index) => {
        if (index === side.active) return "";
        const disabled = !canActNow() || !unit.alive;
        return (
          '<button type="button" class="swapbtn' + (unit.alive ? "" : " is-ko") + '" data-swap="' + index + '"' + (disabled ? " disabled" : "") + ">" +
          '<span class="swapbtn__art">' + TCG_ART.svg(unit.card) + "</span>" +
          '<span class="swapbtn__txt"><b>' + shortName(unit.card.name) + "</b><span>" + (unit.alive ? unit.hp + " PV" : "KO") + "</span></span>" +
          "</button>"
        );
      })
      .join("");
    return items;
  }

  function remoteLogText(entry) {
    const me = meKey();
    const foe = foeKey();
    const myName = battle[me].name;
    const oppName = battle[foe].name;
    let text = entry.text;

    if (entry.side === "neutral") {
      if (text === "Tu gagnes le combat !") {
        return me === "player" ? text : oppName + " gagne le combat !";
      }
      if (text.indexOf("— à toi de jouer.") !== -1) {
        return me === "player" ? text : text.replace("— à toi de jouer.", "— " + oppName + " joue.");
      }
      if (text.indexOf(myName + " réfléchit.") !== -1) {
        return text.replace(myName + " réfléchit.", "à toi de jouer.");
      }
      if (text.indexOf(oppName + " réfléchit.") !== -1) {
        return text.replace(oppName + " réfléchit.", oppName + " joue.");
      }
      if (me === "ai" && text.indexOf(myName + " entre dans l'arène") === 0) {
        return text.replace(myName + " entre", "Tu entres");
      }
      return text;
    }

    if (entry.side === me && me === "ai") {
      const re = new RegExp("^" + escapeRegExp(myName) + " ");
      text = text
        .replace(re, "Tu ")
        .replace(/^Tu laisse /, "Tu laisses ")
        .replace(/^Tu gagne /, "Tu gagnes ")
        .replace(/^Tu entre /, "Tu entres ");
      return text;
    }

    if (entry.side === foe && foe === "player" && me === "ai") {
      text = text
        .replace(/^Tu laisses passer ton tour et gagnes/, oppName + " laisse passer son tour et gagne")
        .replace(/^Tu gagnes le combat/, oppName + " gagne le combat");
    }
    return text;
  }

  function logHTML() {
    const entries = battle.log.slice(-26);
    return entries
      .map((entry) => {
        const tag = entry.side === "neutral" ? "·" : entry.side === meKey() ? "Toi" : remote ? "Adv." : "IA";
        const text = remote ? remoteLogText(entry) : entry.text;
        return '<li data-side="' + entry.side + '"><span class="log__tag">' + tag + "</span><span>" + text + "</span></li>";
      })
      .join("");
  }

  function resultHTML() {
    if (!battle.over) return "";
    const me = battle[meKey()];
    const foe = battle[foeKey()];
    const won = battle.winner === meKey();
    const left = me.team.filter((unit) => unit.alive).length;
    const foeLeft = foe.team.filter((unit) => unit.alive).length;
    const reward = remote
      ? remoteMeta && typeof remoteMeta.reward === "number"
        ? remoteMeta.reward
        : won
          ? PVP_REWARD.win
          : PVP_REWARD.lose
      : soloReward !== null
        ? soloReward
        : won
          ? difficultyInfo(soloDifficulty).win
          : difficultyInfo(soloDifficulty).lose;
    const confetti = won
      ? '<div class="confetti" aria-hidden="true">' +
        Array.from({ length: 14 }, (_, i) => {
          const colors = ["#FF5A3C", "#2F4BFF", "#B8F14A", "#FFD23F", "#8B5CF6"];
          const leftPos = 6 + ((i * 37) % 88);
          const delay = ((i * 13) % 9) / 10;
          return '<i style="left:' + leftPos + "%;background:" + colors[i % colors.length] + ";animation-delay:" + delay + 's"></i>';
        }).join("") +
        "</div>"
      : "";
    return (
      '<div class="result" data-win="' + (won ? "yes" : "no") + '">' +
      confetti +
      '<p class="result__k">' + (won ? "Victoire" : "Défaite") + "</p>" +
      "<h2>" + (won ? "Les trois jeux sont KO." : "Ton équipe est à terre.") + "</h2>" +
      '<p class="result__txt">' +
      (won
        ? "Il te reste " + left + (left > 1 ? " jeux debout" : " jeu debout") + ". " + foe.name + " n'a plus rien à jouer."
        : foe.name + " garde " + foeLeft + (foeLeft > 1 ? " jeux debout" : " jeu debout") + "." +
          (remote ? " Retourne au lobby pour relancer un duel." : " Change d'équipe ou retourne au jeu.")) +
      "</p>" +
      '<div class="result__stats"><div><span>Dégâts infligés</span><b>' + me.dealt + '</b></div><div><span>Tours</span><b>' + battle.round + "</b></div></div>" +
      '<p class="result__reward" data-result-reward>' + (remote ? "Duel" : reward > 0 ? "Récompense" : "Récompense déjà reçue") + (reward > 0 ? " · +" + reward + " tix" : "") + "</p>" +
      (remote && remoteMeta && remoteMeta.titleWon
        ? '<p class="result__title" data-result-title>' + TCGUI.icon("trophy") + " Titre débloqué : <b>" + remoteMeta.titleWon + "</b></p>"
        : "") +
      '<div class="result__actions">' +
      (remote
        ? '<button type="button" class="btn btn--primary" data-remote-leave>Retour au lobby</button>' +
          '<a class="btn btn--ghost" href="#/regles">Voir les règles</a>'
        : '<a class="btn btn--primary" href="#/jouer">Retour au jeu</a>' +
          '<a class="btn btn--ghost" href="#/equipe">Changer d\'équipe</a>') +
      "</div>" +
      "</div>"
    );
  }

  function shellHTML() {
    const side = battle[meKey()];
    const foe = battle[foeKey()];
    const unit = TCGEngine.getActive(battle, meKey());
    const yourTurn = battle.side === meKey() && !battle.over;
    const canAct = canActNow();
    const swaps = swapHTML();
    const status = battle.over
      ? "Combat terminé"
      : yourTurn
        ? "Tour " + battle.round + " · Ton tour"
        : "Tour " + battle.round + " · " + foe.name + (remote ? " joue" : " réfléchit");

    const quit = remote
      ? '<button type="button" class="btn btn--ghost btn--sm" data-remote-leave>' + TCGUI.icon("back") + " Quitter</button>"
      : '<a class="btn btn--ghost btn--sm" href="#/jouer">' + TCGUI.icon("back") + " Quitter</a>";

    const diffKey = difficultyKey(soloDifficulty);
    const barMid =
      '<div class="battle__bar-mid">' +
      '<p class="battle__status" aria-live="polite"><span class="turn-dot' + (yourTurn ? " is-you" : "") + '"></span>' + status + "</p>" +
      (remote ? "" : '<span class="battle__diff battle__diff--' + diffKey + '" title="Difficulté du combat solo">' + difficultyInfo(diffKey).label + "</span>") +
      "</div>";

    return (
      '<div class="battle">' +
      '<div class="battle__bar">' +
      quit +
      barMid +
      '<a class="btn btn--ghost btn--sm" href="#/regles">' + TCGUI.icon("book") + " Règles</a>" +
      "</div>" +
      '<div class="battle__layout">' +
      '<section class="stage" aria-label="Terrain de combat">' +
      '<div class="stage__glow stage__glow--foe" aria-hidden="true"></div>' +
      '<div class="stage__glow stage__glow--you" aria-hidden="true"></div>' +
      '<div class="duel">' +
      sideHTML(foeKey()) +
      '<div class="duel__mid" aria-hidden="true"><span class="vs">VS</span><span class="roundchip">Tour ' + battle.round + "</span></div>" +
      sideHTML(meKey()) +
      "</div>" +
      resultHTML() +
      "</section>" +
      '<aside class="panel" aria-label="Tes actions">' +
      '<div class="panel__head"><span class="panel__label">' + (battle.over ? "Combat fini" : yourTurn ? "À toi" : "Adversaire") + "</span>" +
      '<span class="panel__energy">' + pips(side.energy) + "<b>" + side.energy + "</b><span>/ 6</span></span></div>" +
      (battle.over
        ? remote
          ? '<div class="panel__over"><p class="panel__hint">Duel terminé. Retourne au lobby pour une nouvelle partie.</p>' +
            '<button type="button" class="btn btn--primary btn--sm" data-remote-leave>Retour au lobby</button></div>'
          : '<div class="panel__over"><p class="panel__hint">Combat terminé. Retourne au jeu pour relancer un combat.</p>' +
            '<a class="btn btn--primary btn--sm" href="#/jouer">Retour au jeu</a></div>'
        : yourTurn
          ? '<p class="panel__hint">Une action par tour. Les attaques coûtent de l\'énergie.</p>'
          : '<p class="panel__hint">' + (remote ? "" : '<span class="thinking"><i></i><i></i><i></i></span> ') + foe.name + (remote ? " joue…" : " choisit son attaque…") + "</p>") +
      (!battle.over && unit ? '<p class="panel__passive"><b>Passif · ' + unit.card.passive.name + "</b><span>" + unit.card.passive.text + "</span></p>" : "") +
      '<div class="moves">' +
      unit.card.attacks.map((attack, index) => moveHTML(attack, index, side.energy, canAct)).join("") +
      "</div>" +
      '<div class="swapbox"><p class="panel__label">Changer de carte</p>' +
      (swaps ? '<div class="swaps">' + swaps + "</div>" : '<p class="swap-empty">Aucune carte de rechange.</p>') +
      "</div>" +
      '<button type="button" class="waitbtn" data-act="wait"' + (canAct ? "" : " disabled") + ">" +
      TCGUI.icon("hourglass") + "<span>Attendre<small>1 point d'énergie, passe le tour</small></span>" +
      "</button>" +
      '<div class="logbox"><p class="panel__label">Journal du combat</p><ol class="log" aria-live="polite">' + logHTML() + "</ol></div>" +
      "</aside>" +
      "</div>" +
      "</div>"
    );
  }

  function popOn(side, text, kind) {
    const fighter = $('.fighter[data-fighter="' + side + '"]');
    if (!fighter) return;
    const pop = document.createElement("span");
    pop.className = "pop pop--" + kind;
    pop.textContent = text;
    fighter.appendChild(pop);
    setTimeout(() => pop.remove(), 1000);
  }

  function shake(side) {
    const fighter = $('.fighter[data-fighter="' + side + '"]');
    if (!fighter) return;
    const card = fighter.querySelector(".card");
    if (!card) return;
    card.classList.add("is-hit");
    setTimeout(() => card.classList.remove("is-hit"), 420);
  }

  function note(text) {
    const duel = $(".duel");
    if (!duel) return;
    const el = document.createElement("div");
    el.className = "arena-note";
    el.textContent = text;
    duel.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }

  function animate() {
    lastEvents.forEach((event) => {
      if (event.type === "attack") {
        if (event.damage > 0) {
          popOn(TCGEngine.other(event.side), "−" + event.damage, "dmg");
          shake(TCGEngine.other(event.side));
        } else if (event.blocked > 0) {
          popOn(TCGEngine.other(event.side), "BLOQUÉ", "block");
        }
        if (event.heal > 0) popOn(event.side, "+" + event.heal, "heal");
        if (event.maxHp > 0) popOn(event.side, "+" + event.maxHp + " PV max", "max");
      } else if (event.type === "burn" || event.type === "lava" || event.type === "aura") {
        popOn(event.side, "−" + event.amount, "dmg");
      } else if (event.type === "regen") {
        popOn(event.side, "+" + event.amount, "heal");
      } else if (event.type === "ko") {
        note("KO · " + (TCG_BY_ID[event.cardId] ? TCG_BY_ID[event.cardId].name : ""));
      }
    });
    lastEvents = [];
    const log = $(".log");
    if (log) log.scrollTop = log.scrollHeight;
  }

  function revealResult(host) {
    const kicker = host.querySelector(".result__k");
    if (!kicker) {
      resultShown = false;
      return;
    }
    if (resultShown) return;
    resultShown = true;
    const rect = kicker.getBoundingClientRect();
    if (rect.top >= 0 && rect.bottom <= window.innerHeight) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      if (document.contains(kicker)) kicker.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    }, 80);
  }

  function reportSolo(win) {
    if (!window.TCGApi || !TCGApi.state.user) return;
    const source = battle;
    TCGApi.soloResult(win, soloDifficulty)
      .then((data) => {
        if (!data || battle !== source) return;
        if (typeof data.reward === "number") {
          soloReward = data.reward;
          const line = $("[data-result-reward]");
          if (line) {
            line.textContent = data.reward > 0 ? "Récompense · +" + data.reward + " tix" : "Récompense déjà reçue · rejoue dans quelques secondes";
          }
        }
        if (!window.TCGApp || !TCGApp.toast) return;
        if (data.reward > 0) TCGApp.toast((win ? "Victoire" : "Défaite") + " · +" + data.reward + " tix");
        else if (data.cooldown) TCGApp.toast("Récompense déjà reçue. Rejoue dans quelques secondes.");
      })
      .catch(() => {});
  }

  function render() {
    const host = $("#battle-root");
    if (!host || !battle) return;
    host.innerHTML = shellHTML();
    animate();
    revealResult(host);
    if (!remote && battle.over && !rewarded) {
      rewarded = true;
      reportSolo(battle.winner === "player");
    }
  }

  window.TCGBattle = {
    start: start,
    startRemote: startRemote,
    remoteUpdate: remoteUpdate,
    remoteError: remoteError,
    mount: mount,
    leave: leave,
    hasBattle: hasBattle,
    randomTeam: randomTeam,
    difficulties: SOLO_DIFFICULTIES
  };
})();
