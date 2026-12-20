/* Blox TCG — coquille, navigation, comptes et pages du jeu. */

(function () {
  "use strict";

  const main = document.getElementById("main");
  const dialog = document.getElementById("card-modal");
  const modalBody = document.getElementById("modal-body");
  const sellDialog = document.getElementById("sell-modal");
  const sellBody = document.getElementById("sell-body");
  const sellBar = document.getElementById("sell-bar");
  const toastEl = document.getElementById("toast");
  const topbar = document.getElementById("topbar");
  const chromeAccount = document.getElementById("chrome-account");
  const bottomnav = document.getElementById("bottomnav");

  const AUTH_ROUTES = { jouer: 1, boosters: 1, boutique: 1, equipe: 1, compte: 1, combat: 1, admin: 1, cadeau: 1 };
  const AVATAR_COLORS = ["#2F4BFF", "#FF5A3C", "#0EA5E9", "#8B5CF6", "#10B981", "#EC4899", "#F59E0B"];
  const PACK_PICK_KEY = "blox-tcg-pack-pick";
  const SOLO_DIFF_KEY = "blox-tcg-solo-difficulty";
  const SOLO_DIFF_KEYS = ["facile", "normal", "difficile", "impossible"];

  /* Booster choisi sur l'accueil : « lobby » (Série 1) ou « serie2 ». */
  function readPackPick() {
    try {
      return localStorage.getItem(PACK_PICK_KEY) === "serie2" ? "serie2" : "lobby";
    } catch (error) {
      return "lobby";
    }
  }

  /* Difficulté du combat solo gardée en mémoire : facile, normal, difficile
     ou impossible. */
  function readSoloDifficulty() {
    try {
      const value = localStorage.getItem(SOLO_DIFF_KEY);
      return SOLO_DIFF_KEYS.indexOf(value) !== -1 ? value : "normal";
    } catch (error) {
      return "normal";
    }
  }

  const state = {
    user: null,
    team: [],
    sellPicks: {},
    packPick: readPackPick(),
    soloDifficulty: readSoloDifficulty(),
    teamQ: "",
    teamSeries: "all",
    teamFamily: "all",
    teamRarity: "all",
    teamSort: "rarity",
    family: "all",
    rarity: "all",
    series: "all",
    ownedFilter: "all",
    q: "",
    sort: "rarity",
    authMode: "signup"
  };

  let modalCardId = null;
  let modalVariant = "";
  let sellTimer = null;
  let sellAllTimer = null;
  let sellLastTimer = null;
  let sellPending = null;
  let sellBusy = false;
  let sellBarHTML = "";
  let toastTimer = null;
  let teamSaveTimer = null;
  let keepScroll = false;
  const icon = TCGUI.icon;

  /* ---------------- petits outils ---------------- */

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalize(value) {
    return String(value)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 3000);
  }

  function avatarColor(name) {
    let hash = 0;
    for (let i = 0; i < String(name).length; i += 1) hash = (hash * 31 + String(name).charCodeAt(i)) >>> 0;
    return AVATAR_COLORS[hash % AVATAR_COLORS.length];
  }

  function initial(name) {
    return String(name || "?").slice(0, 1).toUpperCase();
  }

  function ownedSet() {
    return new Set(state.user ? state.user.owned : []);
  }

  function isOwned(id) {
    return !state.user || state.user.owned.indexOf(id) !== -1;
  }

  function isAdminUser() {
    return !!(state.user && state.user.admin);
  }

  /* Catalogue visible : les cartes Admin n'apparaissent que pour un compte
     administrateur. Les joueurs ne voient que les cartes des boosters. */
  function visibleCards() {
    if (typeof TCG_ADMIN_CARDS === "undefined") return TCG_CARDS;
    return isAdminUser() ? TCG_CARDS.concat(TCG_ADMIN_CARDS) : TCG_CARDS;
  }

  function visibleRarities() {
    return Object.keys(TCG_RARITIES).filter((key) => key !== "admin" || isAdminUser());
  }

  /* Tri par série puis par numéro dans la série. */
  function bySeriesNo(a, b) {
    return (a.series || 1) - (b.series || 1) || String(a.no).localeCompare(String(b.no));
  }

  /* Clé de comparaison des noms : une seule carte par nom dans une équipe. */
  function nameKey(card) {
    return String((card && card.name) || "").trim().toLowerCase();
  }

  /* Renvoie l'id de la carte de l'équipe qui porte déjà le même nom, sinon "". */
  function teamNameClash(id) {
    const card = TCG_BY_ID[id];
    if (!card) return "";
    return state.team.find((other) => other !== id && TCG_BY_ID[other] && nameKey(TCG_BY_ID[other]) === nameKey(card)) || "";
  }

  function cardVariant(id) {
    return state.user && state.user.active ? state.user.active[id] || "" : "";
  }

  function variantRank(key) {
    if (key === "base") return 0;
    return (TCG_VARIANTS[key] && TCG_VARIANTS[key].rank) || 0;
  }

  function cardVersions(id) {
    if (!state.user || !state.user.copies) return [];
    const bag = state.user.copies[id] || {};
    return Object.keys(bag)
      .filter((key) => Number(bag[key]) > 0)
      .sort((a, b) => variantRank(b) - variantRank(a));
  }

  function versionCount(id, variant) {
    const bag = state.user && state.user.copies ? state.user.copies[id] : null;
    return Number(bag && bag[variant || "base"]) || 0;
  }

  function cardCopies(id) {
    const count = versionCount(id, cardVariant(id) || "base");
    return count || (state.user ? 0 : 1);
  }

  function sellPrice(card, variant) {
    const factor = (TCG_VARIANTS[variant] && TCG_VARIANTS[variant].sell) || 1;
    return Math.max(5, Math.round(((TCG_CARD_PRICE[card.rarity] || 5) * factor) / 5) * 5);
  }

  function versionName(variant) {
    return variant && TCG_VARIANTS[variant] ? TCG_VARIANTS[variant].name : "Standard";
  }

  /* Total des doublons : chaque version garde une copie, le reste se vend. */
  function duplicatesSummary() {
    let count = 0;
    let total = 0;
    if (!state.user || !state.user.copies) return { count, total };
    Object.keys(state.user.copies).forEach((id) => {
      const card = TCG_BY_ID[id];
      const bag = state.user.copies[id];
      if (!card || !bag || card.adminOnly) return;
      Object.keys(bag).forEach((variant) => {
        const extra = (Number(bag[variant]) || 0) - 1;
        if (extra > 0) {
          count += extra;
          total += extra * sellPrice(card, variant);
        }
      });
    });
    return { count, total };
  }

  /* Versions dont le joueur ne possède qu'un seul exemplaire : elles peuvent
     être vendues, mais la carte quitte alors sa collection et son équipe. */
  function pickKey(id, variant) {
    return id + "|" + (variant || "base");
  }

  /* Versions possédées en 1 exemplaire pour une carte (hors cartes Admin). */
  function singleVersions(id) {
    const list = [];
    if (!state.user || !state.user.copies) return list;
    const card = TCG_BY_ID[id];
    const bag = state.user.copies[id];
    if (!card || !bag || card.adminOnly) return list;
    Object.keys(bag).forEach((variant) => {
      if ((Number(bag[variant]) || 0) === 1) list.push(variant);
    });
    return list;
  }

  /* Retire de la sélection les versions qui ne sont plus en 1 exemplaire. */
  function pruneSellPicks() {
    Object.keys(state.sellPicks).forEach((key) => {
      const parts = key.split("|");
      if (singleVersions(parts[0]).indexOf(parts[1] || "base") === -1) delete state.sellPicks[key];
    });
  }

  /* Copies cochées dans la grille de la page Cartes, triées par prix puis par nom. */
  function pickedSingles() {
    const list = [];
    if (!state.user || !state.user.copies) return list;
    Object.keys(state.sellPicks).forEach((key) => {
      if (!state.sellPicks[key]) return;
      const parts = key.split("|");
      const id = parts[0];
      const variant = parts[1] || "base";
      const card = TCG_BY_ID[id];
      if (!card || singleVersions(id).indexOf(variant) === -1) return;
      list.push({ card, variant, price: sellPrice(card, variant), key });
    });
    return list.sort(
      (a, b) =>
        b.price - a.price ||
        a.card.name.localeCompare(b.card.name, "fr") ||
        variantRank(b.variant) - variantRank(a.variant)
    );
  }

  function ownedCards() {
    if (!state.user) return [];
    const owned = ownedSet();
    return visibleCards().filter((card) => owned.has(card.id)).sort(bySeriesNo);
  }

  function syncUser(user) {
    const previous = state.user;
    state.user = user || null;
    if (!user) {
      clearTimeout(teamSaveTimer);
      teamSaveTimer = null;
      state.team = [];
      state.sellPicks = {};
      return;
    }
    if (previous && previous.name !== user.name) state.sellPicks = {};
    pruneSellPicks();
    const owned = new Set(user.owned || []);
    if (previous && previous.name === user.name && state.team.length) {
      state.team = state.team.filter((id) => owned.has(id)).slice(0, 3);
      return;
    }
    const team = Array.isArray(user.team) ? user.team.filter((id) => owned.has(id)) : [];
    state.team = Array.from(new Set(team)).slice(0, 3);
  }

  function coinsNow() {
    return state.user ? state.user.coins : 0;
  }

  /* ---------------- chrome ---------------- */

  function setNav(route) {
    const navRoute = route === "combat" ? "jouer" : route === "boosters" ? "boutique" : route;
    document.querySelectorAll(".nav a[data-route]").forEach((link) => {
      if (link.dataset.route === navRoute) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (!bottomnav) return;
    bottomnav.querySelectorAll("a[data-route]").forEach((link) => {
      if (link.dataset.route === navRoute) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function paintBottomNav() {
    if (!bottomnav) return;
    if (maintenanceActive()) {
      bottomnav.hidden = true;
      bottomnav.innerHTML = "";
      document.body.classList.remove("has-bottom-nav");
      return;
    }
    if (!state.user) {
      bottomnav.hidden = true;
      bottomnav.innerHTML = "";
      document.body.classList.remove("has-bottom-nav");
      return;
    }
    bottomnav.hidden = false;
    document.body.classList.add("has-bottom-nav");
    const items = [
      { route: "jouer", href: "#/jouer", label: "Combat", icon: "swords" },
      { route: "collection", href: "#/collection", label: "Cartes", icon: "cards" },
      { route: "home", href: "#/", label: "Accueil", icon: "home", home: true },
      { route: "boutique", href: "#/boutique", label: "Boutique", icon: "shop" },
      { route: "equipe", href: "#/equipe", label: "Équipe", icon: "users" }
    ];
    const moreRoutes = ["classement", "regles", "compte", "admin", "cadeau"];
    const moreActive = moreRoutes.indexOf(document.body.dataset.route) !== -1;
    bottomnav.innerHTML =
      items
        .map((item) => {
          const route = document.body.dataset.route;
          const active =
            route === item.route ||
            (item.route === "jouer" && route === "combat") ||
            (item.route === "boutique" && route === "boosters");
          if (item.home) {
            return (
              '<a class="bottomnav__home" href="' + item.href + '" data-route="home"' + (active ? ' aria-current="page"' : "") + ' aria-label="Accueil">' +
              '<span class="bottomnav__sphere">' + icon("home") + "</span>" +
              '<span class="bottomnav__label">' + item.label + "</span></a>"
            );
          }
          return (
            '<a href="' + item.href + '" data-route="' + item.route + '"' + (active ? ' aria-current="page"' : "") + ">" +
            icon(item.icon) +
            "<span>" + item.label + "</span></a>"
          );
        })
        .join("") +
      '<button type="button" class="bottomnav__more' + (moreActive ? " is-on" : "") + '" data-sheet-open aria-label="Plus de pages" aria-expanded="false"' + (moreActive ? ' aria-current="page"' : "") + ">" +
      '<span class="bottomnav__plus">' + icon("plus") + "</span><span>Plus</span></button>";
  }

  /* ---------------- petite page « plus » (mobile) ---------------- */

  let navSheet = null;
  let sheetTimer = null;
  let lastRoute = "";
  let sheetReturn = null;

  function sheetHTML() {
    const user = state.user;
    if (!user) return "";
    const stock = Number(user.boosters) || 0;
    return (
      '<div class="sheet__backdrop" data-sheet-close></div>' +
      '<div class="sheet__panel" role="dialog" aria-modal="true" aria-label="Plus de pages">' +
      '<span class="sheet__grab" aria-hidden="true"></span>' +
      '<div class="sheet__head">' +
      '<span class="sheet__av" style="--av:' + avatarColor(user.name) + '">' + esc(initial(user.name)) + "</span>" +
      '<div class="sheet__id"><b>' + esc(user.name) + "</b><span>" + coinsNow() + " tix · " + stock + " booster" + (stock > 1 ? "s" : "") + "</span></div>" +
      '<button type="button" class="sheet__close" data-sheet-close aria-label="Fermer">' + icon("close") + "</button>" +
      "</div>" +
      '<nav class="sheet__links">' +
      '<a href="#/classement">' + icon("trophy") + "<span>Classement</span>" + icon("arrow") + "</a>" +
      '<a href="#/cadeau">' + icon("gift") + "<span>Cadeaux</span>" + (Number(user.gifts) ? '<b class="sheet__badge">' + user.gifts + "</b>" : "") + icon("arrow") + "</a>" +
      '<a href="#/regles">' + icon("book") + "<span>Règles</span>" + icon("arrow") + "</a>" +
      '<a href="#/compte">' + icon("user") + "<span>Mon compte</span>" + icon("arrow") + "</a>" +
      (user.admin ? '<a href="#/admin">' + icon("shield") + "<span>Administration</span>" + icon("arrow") + "</a>" : "") +
      "</nav></div>"
    );
  }

  function ensureSheet() {
    if (navSheet) return navSheet;
    navSheet = document.createElement("div");
    navSheet.className = "sheet";
    navSheet.id = "nav-sheet";
    navSheet.hidden = true;
    document.body.appendChild(navSheet);
    return navSheet;
  }

  function openSheet() {
    if (!state.user) return;
    sheetReturn = document.activeElement;
    const sheet = ensureSheet();
    sheet.innerHTML = sheetHTML();
    sheet.hidden = false;
    clearTimeout(sheetTimer);
    void sheet.offsetWidth;
    sheet.classList.add("is-open");
    document.body.classList.add("sheet-open");
    const more = document.querySelector("[data-sheet-open]");
    if (more) more.setAttribute("aria-expanded", "true");
    const close = sheet.querySelector(".sheet__close");
    if (close) close.focus({ preventScroll: true });
  }

  function closeSheet() {
    if (!navSheet || navSheet.hidden) return;
    navSheet.classList.remove("is-open");
    document.body.classList.remove("sheet-open");
    const more = document.querySelector("[data-sheet-open]");
    if (more) more.setAttribute("aria-expanded", "false");
    clearTimeout(sheetTimer);
    sheetTimer = setTimeout(() => {
      if (navSheet) navSheet.hidden = true;
    }, 260);
    const back = sheetReturn && sheetReturn.isConnected ? sheetReturn : document.querySelector("[data-sheet-open]");
    sheetReturn = null;
    if (back && typeof back.focus === "function") back.focus({ preventScroll: true });
  }

  function paintChrome() {
    document.querySelectorAll("[data-auth-link]").forEach((link) => {
      link.hidden = !state.user;
    });
    if (chromeAccount) {
      if (state.user) {
        const giftCount = Number(state.user.gifts) || 0;
        document.body.classList.toggle("has-gift", giftCount > 0);
        chromeAccount.innerHTML =
          (giftCount
            ? '<a class="giftchip" href="#/cadeau" title="' + giftCount + " cadeau" + (giftCount > 1 ? "x" : "") + ' à ouvrir" aria-label="' + giftCount + " cadeau" + (giftCount > 1 ? "x" : "") + ' à ouvrir">' + icon("gift") + "<b>" + giftCount + "</b></a>"
            : "") +
          (state.user.admin
            ? '<a class="adminchip" href="#/admin" title="Administration" aria-label="Administration">' + icon("shield") + "</a>"
            : "") +
          '<a class="coinpill" href="#/boutique" title="' + coinsNow() + ' tix · ouvrir la boutique">' +
          (TCGUI.tix ? TCGUI.tix() : icon("coin")) + "<b>" + coinsNow() + "</b></a>" +
          '<a class="avatar" href="#/compte" style="--av:' + avatarColor(state.user.name) + '" aria-label="Mon compte : ' + esc(state.user.name) + '">' +
          "<span>" + esc(initial(state.user.name)) + "</span></a>";
      } else {
        document.body.classList.remove("has-gift");
        chromeAccount.innerHTML = '<a class="btn btn--primary btn--sm" href="#/connexion">Connexion</a>';
      }
    }
    if (state.user) {
      document.querySelectorAll("[data-user-coins]").forEach((el) => {
        el.textContent = coinsNow();
      });
    }
    paintBottomNav();
    paintSellBar();
    setNav(document.body.dataset.route || "home");
  }

  /* ---------------- cartes ---------------- */

  function openCell(card) {
    const locked = !!state.user && !isOwned(card.id);
    const variant = locked ? "" : cardVariant(card.id);
    const copies = locked ? 1 : cardCopies(card.id);
    const singles = locked ? [] : singleVersions(card.id);
    const picked = singles.length > 0 && singles.every((key) => !!state.sellPicks[pickKey(card.id, key)]);
    return (
      '<div class="card-cell' + (locked ? " is-locked" : "") + (singles.length ? " has-pick" : "") + (picked ? " is-selling" : "") + '">' +
      TCGUI.card(card, { variant, copies }) +
      (locked ? '<span class="card-lock">' + icon("lock") + " Dans un booster</span>" : "") +
      (singles.length
        ? '<button class="sellpick" type="button" data-sell-pick="' + card.id + '" aria-pressed="' + picked + '" aria-label="' + esc(sellPickLabel(card.id, picked)) + '" title="' + (picked ? "Retirer de la sélection" : "Sélectionner pour vendre") + '">' + icon("check") + "</button>"
        : "") +
      '<button class="card-cell__hit" type="button" data-open-card="' + card.id + '" aria-label="Voir la carte ' + esc(card.name) + '"></button>' +
      "</div>"
    );
  }

  function pickCell(card) {
    return (
      '<div class="pick" data-pick-cell="' + card.id + '">' +
      TCGUI.card(card) +
      '<span class="pick__mark" hidden></span>' +
      '<button class="pick__hit" type="button" data-pick="' + card.id + '" aria-pressed="false" aria-label="Choisir ' + esc(card.name) + '"></button>' +
      "</div>"
    );
  }

  function fanHTML(ids, note) {
    return (
      '<div class="fan">' +
      ids
        .map(
          (id, index) =>
            '<div class="fan__item fan__item--' + (index + 1) + '">' +
            TCGUI.card(TCG_BY_ID[id]) +
            '<button class="card-cell__hit" type="button" data-open-card="' + id + '" aria-label="Voir la carte ' + esc(TCG_BY_ID[id].name) + '"></button>' +
            "</div>"
        )
        .join("") +
      "</div>" +
      '<p class="fan__note">' + note + "</p>"
    );
  }

  function statCell(value, label) {
    return '<div class="statcell"><b>' + value + "</b><span>" + label + "</span></div>";
  }

  /* ---------------- accueil visiteur ---------------- */

  function guestHomeView() {
    const fan = ["blox-fruits", "doors", "piggy"];
    return (
      '<section class="hero">' +
      '<div class="wrap hero__wrap">' +
      '<div class="hero__copy">' +
      '<h1 class="hero__title"><span class="hero__l1">Blox</span><span class="hero__l2">TCG</span></h1>' +
      '<p class="hero__lede">Les jeux que tu connais deviennent des cartes. Crée ton compte, reçois six cartes et six boosters, compose ton équipe de trois jeux et défie l\'IA ou un autre joueur.</p>' +
      '<div class="hero__cta">' +
      '<a class="btn btn--primary btn--lg" href="#/connexion">Créer mon compte</a>' +
      '<a class="btn btn--ghost btn--lg" href="#/collection">Explorer les cartes</a>' +
      "</div>" +
      '<p class="hero__alt">Déjà un compte ? <a href="#/connexion">Se connecter</a></p>' +
      "</div>" +
      '<div class="hero__fan">' + fanHTML(fan, TCG_SERIES[1].short + " + " + TCG_SERIES[2].short + " · " + TCG_CARDS.length + " cartes") + "</div>" +
      "</div>" +
      "</section>" +
      '<div class="strip" aria-label="Quelques jeux présents">' +
      '<div class="wrap strip__in">' +
      TCG_CARDS.slice(0, 11).map((card) => "<span>" + card.name + "</span>").join('<i aria-hidden="true"></i>') +
      '<i aria-hidden="true"></i><span class="strip__more">+ ' + (TCG_CARDS.length - 11) + " autres</span>" +
      "</div></div>" +
      '<section class="wrap statsband">' +
      statCell(TCG_CARDS.length, "cartes à collectionner") +
      statCell(Object.keys(TCG_FAMILIES).length, "familles de jeu") +
      statCell(Object.keys(TCG_RARITIES).filter((key) => key !== "admin").length, "raretés") +
      statCell(6, "cartes par booster") +
      "</section>" +
      '<section class="how wrap">' +
      '<div class="sec-head"><div><h2>Un duel en trois temps</h2><p>Deux équipes de trois jeux. Une carte active de chaque côté. Le premier qui met les trois cartes adverses KO gagne.</p></div>' +
      '<a class="sec-link" href="#/regles">Lire les règles ' + icon("arrow") + "</a></div>" +
      '<ol class="steps">' +
      '<li><span class="steps__n steps__n--1">1</span><div><h3>Ouvre des boosters</h3><p>Chaque compte démarre avec six cartes et six boosters. Un nouveau booster arrive chaque heure, jusqu\'à six en réserve.</p></div></li>' +
      '<li><span class="steps__n steps__n--2">2</span><div><h3>Compose ton équipe</h3><p>Choisis trois jeux parmi les cartes de ta collection. Chaque carte a ses PV, son passif et deux attaques.</p></div></li>' +
      '<li><span class="steps__n steps__n--3">3</span><div><h3>Défie un joueur</h3><p>Affronte l\'IA pour gagner des tix, ou défie un joueur connecté.</p></div></li>' +
      "</ol></section>" +
      '<section class="featured wrap">' +
      '<div class="sec-head"><div><h2>Trois cartes pour commencer</h2><p>Des attaques simples, un passif solide, et assez de PV pour tenir un tour.</p></div>' +
      '<a class="sec-link" href="#/collection">Voir les ' + TCG_CARDS.length + ' cartes ' + icon("arrow") + "</a></div>" +
      '<div class="grid grid--three">' + fan.map((id) => openCell(TCG_BY_ID[id])).join("") + "</div>" +
      "</section>"
    );
  }

  /* ---------------- accueil connecté ---------------- */

  function teamFanCards() {
    if (state.team.length === 3) return state.team.slice();
    const names = new Set();
    const owned = [];
    ownedCards().forEach((card) => {
      if (owned.length >= 3) return;
      const key = nameKey(card);
      if (names.has(key)) return;
      names.add(key);
      owned.push(card.id);
    });
    return owned.length ? owned : ["blox-fruits", "doors", "piggy"];
  }

  function rewardText() {
    return "+20 à +250 tix par victoire solo · +75 par duel gagné";
  }

  function formatCountdown(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    if (total <= 0) return "bientôt";
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) return h + " h " + String(m).padStart(2, "0") + " min";
    return m + " min " + String(s).padStart(2, "0") + " s";
  }

  /* Libellé, sous-titre, visuel et couleur d'un booster (Série 1 bleu,
     Série 2 violet), à partir du catalogue envoyé par le serveur. */
  function packLook(pack) {
    const meta = (typeof TCG_SERIES !== "undefined" && TCG_SERIES[pack.series]) || {};
    const parts = String(pack.seriesName || meta.name || "").trim().split("·");
    const name = (parts[0] || "").trim() || meta.short || "Série " + pack.series;
    const place = parts.length > 1 ? parts.slice(1).join("·").trim() : "";
    const total = Number(pack.total) || Number(meta.total) || 0;
    return {
      name,
      sub: (place ? place + " · " : "") + total + " cartes",
      art: pack.series === 2 ? "assets/booster-pack-s2.svg" : "assets/booster-pack.png",
      color: pack.accent || meta.color || "#2F4BFF"
    };
  }

  /* Les deux boosters de l'accueil : Série 1 en bleu, Série 2 en violet.
     Le joueur choisit celui qu'il veut ouvrir ; les actions (ouvrir, pack ×10,
     tout ouvrir) suivent ce choix. */
  function boosterShelfHTML() {
    const user = state.user;
    if (!user) return "";
    const max = (window.TCGApi && TCGApi.state.maxBoosters) || 6;
    const total = Math.max(0, Number(user.boosters) || 0);
    const stock = Math.min(total, max);
    const full = total >= max;
    const nextIn = Math.max(0, (Number(user.nextBoosterAt) || 0) - Date.now());
    const cost = (window.TCGApi && TCGApi.state.skipCost) || 200;
    const bCount = (window.TCGApi && TCGApi.state.bundleCount) || 10;
    const bCost = (window.TCGApi && TCGApi.state.bundleCost) || 3000;
    const allMax = (window.TCGApi && TCGApi.state.openAllMax) || 30;
    const coins = Number(user.coins) || 0;
    const canBuy = !full && coins >= cost;
    const canBundle = coins >= bCost;
    const missingBundle = Math.max(0, bCost - coins);
    const formatPrice = (value) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    const dots = Array.from({ length: max }, (_, i) => '<i class="' + (i < stock ? "is-on" : "") + '"></i>').join("");
    const listed = (window.TCGApi && TCGApi.state.packs) || [];
    const catalog = listed.length
      ? listed
      : [
          { id: "lobby", series: 1, accent: "#2F4BFF" },
          { id: "serie2", series: 2, accent: "#7C3AED" }
        ];
    const picked = catalog.find((pack) => pack.id === state.packPick) || catalog[0];
    const pickedLook = packLook(picked);
    const pickedName = pickedLook.name;
    const pickedColor = pickedLook.color;
    const choices = catalog
      .map((pack) => {
        const on = pack.id === picked.id;
        const look = packLook(pack);
        return (
          '<button type="button" role="radio" aria-checked="' + on + '" tabindex="' + (on ? "0" : "-1") + '" class="packpick__opt packpick__opt--' + (pack.series === 2 ? "s2" : "s1") + (on ? " is-on" : "") + '" data-pack-pick="' + esc(pack.id) + '" aria-label="Choisir la ' + esc(look.name) + '">' +
          '<span class="packpick__art"><img src="' + look.art + '" alt="" width="440" height="592" decoding="async"></span>' +
          '<span class="packpick__txt"><span class="packpick__k">Booster</span><b class="packpick__name">' + esc(look.name) + '</b><span class="packpick__sub">' + esc(look.sub) + '</span></span>' +
          '<span class="packpick__check" aria-hidden="true">' + icon("check") + "</span>" +
          "</button>"
        );
      })
      .join("");
    const allCount = Math.min(total, allMax);
    return (
      '<div class="boostershelf' + (total ? "" : " is-empty") + '">' +
      '<div class="boostershelf__head">' +
      '<div><p class="panel__label">Tes boosters</p><h2>Choisis ton booster</h2></div>' +
      '<span class="boostershelf__count">' + (total > max ? "<b>" + total + "</b> boosters" : "<b>" + total + "</b> / " + max + " prêts") + "</span>" +
      "</div>" +
      '<div class="packpick" role="radiogroup" aria-label="Choisis ton booster">' + choices + "</div>" +
      '<div class="boostershelf__reserve">' +
      '<div class="boosterdots" role="img" aria-label="' + total + " booster" + (total > 1 ? "s" : "") + " prêt" + (total > 1 ? "s" : "") + '">' + dots + "</div>" +
      '<span class="boostershelf__timer">' + icon("hourglass") +
      (full ? " Réserve pleine" : " Prochain dans <b data-booster-countdown>" + formatCountdown(nextIn) + "</b>") +
      "</span></div>" +
      '<p class="boostershelf__hint">' + (full ? (total > max ? "Réserve gratuite pleine, " + (total - max) + " en plus." : "Réserve pleine. Ouvre un booster.") : total ? "Un nouveau booster chaque heure." : "Recharge en cours, ou achète-en un avec tes tix.") + "</p>" +
      '<div class="boostershelf__actions">' +
      '<button type="button" class="btn btn--pack" style="--pk:' + esc(pickedColor) + '" data-pack-buy="' + esc(picked.id) + '"' + (total ? "" : " disabled") + ">" +
      icon("box") + " " + (total ? "Ouvrir 1 booster · " + pickedName : "Réserve vide") + "</button>" +
      (total > 1
        ? '<button type="button" class="btn btn--ghost" data-open-all-pack="' + esc(picked.id) + '" title="Ouvre toute ta réserve dans la ' + pickedName + ', sans tix.">' +
          icon("box") + " Tout ouvrir · " + allCount + (total > allMax ? " / " + total : "") + " boosters</button>"
        : "") +
      '<button type="button" class="btn btn--ghost openbtn" data-bundle-pack="' + esc(picked.id) + '"' + (canBundle ? "" : ' disabled title="Il te manque ' + missingBundle + ' tix"') + ">" +
      icon("sparkles") + " " + (canBundle ? "Pack ×" + bCount + " " + pickedName + " · " + formatPrice(bCost) + " tix" : "Pack ×" + bCount + " " + pickedName + " · " + formatPrice(missingBundle) + " tix manquants") + "</button>" +
      '<button type="button" class="btn btn--ghost openbtn" data-buy-pack="lobby"' + (canBuy ? "" : ' disabled title="' + (full ? "Réserve pleine : ouvre un booster avant d'en acheter un autre." : "Il te manque " + (cost - coins) + " tix") + '"') + ">" +
      icon("bolt") + " " + (full ? "Réserve pleine · " + total + " boosters" : canBuy ? "Acheter un booster · " + cost + " tix" : "Pas assez de tix · " + cost + " tix") + "</button>" +
      "</div></div>"
    );
  }

  function quickTile(href, ico, label, value, note) {
    return (
      '<a class="quick" href="' + href + '">' +
      '<span class="quick__ico">' + icon(ico) + "</span>" +
      '<span class="quick__label">' + label + "</span>" +
      '<b class="quick__value">' + value + "</b>" +
      '<span class="quick__note">' + note + "</span></a>"
    );
  }

  function questsHTML(user) {
    const quests = user && user.quests;
    const items = quests && Array.isArray(quests.items) ? quests.items : [];
    if (!items.length) return "";
    const claimedCount = items.filter((item) => item.claimed).length;
    return (
      '<section class="quests" aria-labelledby="quests-title">' +
      '<div class="quests__head"><div><p class="panel__label">Chaque jour</p><h2 id="quests-title">Quêtes du jour</h2></div>' +
      '<span class="count">' + icon("check") + " " + claimedCount + " / " + items.length + " récupérée" + (claimedCount === 1 ? "" : "s") + "</span></div>" +
      '<ul class="quests__list">' +
      items
        .map((item) => {
          const pct = item.target > 0 ? Math.min(100, Math.round((item.progress / item.target) * 100)) : 0;
          return (
            '<li class="quest' + (item.claimed ? " is-claimed" : item.done ? " is-done" : "") + '">' +
            '<div class="quest__main"><b class="quest__label">' + esc(item.label) + "</b>" +
            '<div class="quest__progress"><div class="progress"><i style="width:' + pct + '%"></i></div><span>' + item.progress + " / " + item.target + "</span></div></div>" +
            '<div class="quest__side">' +
            (item.claimed
              ? '<span class="quest__done">' + icon("check") + " +" + item.reward + " tix récupérés</span>"
              : '<button type="button" class="btn btn--sm ' + (item.canClaim ? "btn--primary" : "btn--ghost") + '" data-quest-claim="' + esc(item.id) + '"' + (item.canClaim ? "" : " disabled") + ">" +
                (item.canClaim ? icon("gift") + " Réclamer +" + item.reward + " tix" : "+" + item.reward + " tix") +
                "</button>") +
            "</div></li>"
          );
        })
        .join("") +
      "</ul>" +
      '<p class="quests__note">' + icon("hourglass") + " Nouvelles quêtes chaque jour à minuit (heure de Paris). Les combats solo et les duels gagnés comptent." +
      (claimedCount >= items.length ? " Toutes les récompenses du jour sont récupérées, bravo !" : "") +
      "</p></section>"
    );
  }

  function dashboardView() {
    const user = state.user;
    const allCards = visibleCards();
    const owned = user.owned.length;
    const toFind = allCards.length - owned;
    const fanIds = teamFanCards();
    const rarities = visibleRarities().map((key) => ({
      key,
      name: TCG_RARITIES[key].name,
      color: TCG_RARITIES[key].color,
      have: user.owned.filter((id) => TCG_BY_ID[id] && TCG_BY_ID[id].rarity === key).length,
      total: allCards.filter((card) => card.rarity === key).length
    }));

    return (
      '<section class="dashhero">' +
      '<div class="wrap dashhero__in">' +
      '<div class="dashhero__id">' +
      '<span class="dashhero__av" style="--av:' + avatarColor(user.name) + '">' + esc(user.name.slice(0, 1).toUpperCase()) + "</span>" +
      '<div class="dashhero__who"><p>Content de te revoir</p><h1>' + esc(user.name) + "</h1>" +
      (user.titleName ? '<span class="titlebadge">' + esc(user.titleName) + "</span>" : "") +
      "</div>" +
      '<span class="dashhero__coins">' + (TCGUI.tix ? TCGUI.tix() : icon("coin")) + " <b data-user-coins>" + user.coins + "</b> tix</span>" +
      "</div>" +
      '<div class="dashhero__grid">' +
      boosterShelfHTML() +
      '<div class="quickgrid">' +
      quickTile("#/jouer", "swords", "Combat solo", user.wins + " victoire" + (user.wins > 1 ? "s" : ""), "+20 à +250 tix par victoire") +
      quickTile("#/jouer", "users", "Duel en ligne", user.pvpWins + " gagné" + (user.pvpWins > 1 ? "s" : ""), "+75 tix par duel") +
      quickTile("#/collection", "cards", "Collection", owned + " / " + allCards.length, toFind + " à trouver") +
      quickTile("#/classement", "trophy", "Classement", "Top 50", "Voir les rangs") +
      "</div></div>" +
      '<div class="dashrow">' +
      '<section class="teamrow">' +
      '<div class="teamrow__head"><div><h2>Ton équipe</h2><p>' +
      (state.team.length === 3 ? "Trois cartes prêtes pour le prochain combat." : "Choisis trois jeux pour combattre.") +
      '</p></div><a class="btn btn--ghost btn--sm" href="#/equipe">Modifier</a></div>' +
      '<div class="teamrow__cards">' +
      fanIds
        .map(
          (id) =>
            '<div class="card-cell">' + TCGUI.card(TCG_BY_ID[id]) +
            '<button class="card-cell__hit" type="button" data-open-card="' + id + '" aria-label="Voir la carte ' + esc(TCG_BY_ID[id].name) + '"></button></div>'
        )
        .join("") +
      "</div></section>" +
      '<section class="collrow">' +
      "<h2>Ta collection</h2>" +
      "<p>" + (toFind ? "Il te reste " + toFind + " cartes à trouver." : "Tu as toutes les cartes !") + "</p>" +
      '<div class="progress"><i style="width:' + Math.round((owned / allCards.length) * 100) + '%"></i></div>' +
      '<p class="collrow__count"><b>' + owned + "</b> / " + allCards.length + " cartes</p>" +
      '<ul class="collrow__rar">' +
      rarities
        .map(
          (row) =>
            '<li><i style="background:' + row.color + '"></i>' + esc(row.name) + " <b>" + row.have + " / " + row.total + "</b></li>"
        )
        .join("") +
      "</ul>" +
      '<a class="btn btn--ghost btn--sm" href="#/collection">Voir ma collection</a>' +
      "</section></div>" +
      questsHTML(user) +
      "</div></section>" +

      '<div class="strip" aria-label="Quelques jeux présents"><div class="wrap strip__in">' +
      TCG_CARDS.slice(0, 9).map((card) => "<span>" + card.name + "</span>").join('<i aria-hidden="true"></i>') +
      "</div></div>"
    );
  }

  /* ---------------- collection ---------------- */

  function filteredCards() {
    const query = normalize(state.q.trim());
    return visibleCards().filter((card) => {
      if (state.ownedFilter === "owned" && !isOwned(card.id)) return false;
      if (state.ownedFilter === "missing" && isOwned(card.id)) return false;
      if (state.series !== "all" && (card.series || 1) !== Number(state.series)) return false;
      if (state.family !== "all" && card.family !== state.family) return false;
      if (state.rarity !== "all" && card.rarity !== state.rarity) return false;
      if (!query) return true;
      return normalize(card.name + " " + card.tagline + " " + TCG_FAMILIES[card.family].name).indexOf(query) !== -1;
    });
  }

  const FAMILY_RANK = {};
  Object.keys(TCG_FAMILIES).forEach((key, index) => { FAMILY_RANK[key] = index; });

  function sortCardsBy(list, sortKey) {
    const byNo = bySeriesNo;
    const copy = list.slice();
    if (sortKey === "name") copy.sort((a, b) => a.name.localeCompare(b.name, "fr") || byNo(a, b));
    else if (sortKey === "hp") copy.sort((a, b) => b.hp - a.hp || byNo(a, b));
    else if (sortKey === "rarity") copy.sort((a, b) => rarityOrder(b.rarity) - rarityOrder(a.rarity) || byNo(a, b));
    else if (sortKey === "family") copy.sort((a, b) => FAMILY_RANK[a.family] - FAMILY_RANK[b.family] || byNo(a, b));
    else copy.sort(byNo);
    return copy;
  }

  function sortCards(list) {
    return sortCardsBy(list, state.sort);
  }

  /* Les meilleures raretés d'abord (promo, mythique, légendaire…). */
  function rarityOrder(key) {
    return (TCG_RARITIES[key] && TCG_RARITIES[key].rank) || 0;
  }

  function sortOptionsFor(current) {
    const options = [
      { key: "rarity", label: "Rareté" },
      { key: "no", label: "Numéro de carte" },
      { key: "name", label: "Nom du jeu" },
      { key: "family", label: "Famille" },
      { key: "hp", label: "Points de vie" }
    ];
    return options
      .map((option) => '<option value="' + option.key + '"' + (current === option.key ? " selected" : "") + ">" + option.label + "</option>")
      .join("");
  }

  function sortOptions() {
    return sortOptionsFor(state.sort);
  }

  function teamSortOptions() {
    return sortOptionsFor(state.teamSort);
  }

  function groupCards(list, sortKey) {
    const sort = sortKey || state.sort;
    const groups = [];
    const keys =
      sort === "family"
        ? Object.keys(TCG_FAMILIES)
        : Object.keys(TCG_RARITIES).sort((a, b) => rarityOrder(b) - rarityOrder(a));
    keys.forEach((key) => {
      const items = list.filter((card) => (sort === "family" ? card.family : card.rarity) === key);
      if (!items.length) return;
      const meta = sort === "family" ? TCG_FAMILIES[key] : TCG_RARITIES[key];
      groups.push({ key, name: meta.name, color: meta.color, items });
    });
    return groups;
  }

  function catalogHTML(list) {
    if (state.sort !== "rarity" && state.sort !== "family") {
      if (state.sort === "no" && state.series === "all") {
        return [1, 2, 3]
          .filter((id) => TCG_SERIES[id])
          .map((id) => {
            const items = list.filter((card) => (card.series || 1) === id);
            if (!items.length) return "";
            const meta = TCG_SERIES[id];
            return (
              '<section class="cardgroup" style="--rc:' + meta.color + '">' +
              '<h2 class="cardgroup__head">' + esc(meta.name) + " <span>" + items.length + " carte" + (items.length > 1 ? "s" : "") + "</span></h2>" +
              '<div class="grid">' + items.map(openCell).join("") + "</div>" +
              "</section>"
            );
          })
          .join("");
      }
      return '<div class="grid">' + list.map(openCell).join("") + "</div>";
    }
    return groupCards(list)
      .map(
        (group) =>
          '<section class="cardgroup" style="--rc:' + group.color + '">' +
          '<h2 class="cardgroup__head">' + esc(group.name) + " <span>" + group.items.length + " carte" + (group.items.length > 1 ? "s" : "") + "</span></h2>" +
          '<div class="grid">' + group.items.map(openCell).join("") + "</div>" +
          "</section>"
      )
      .join("");
  }

  function seriesChips() {
    const items = [
      { key: "all", label: "Toutes", count: visibleCards().length },
      { key: "1", label: TCG_SERIES[1].short, count: TCG_SERIES[1].total },
      { key: "2", label: TCG_SERIES[2].short, count: TCG_SERIES[2].total }
    ];
    if (isAdminUser() && TCG_SERIES[3]) {
      items.push({ key: "3", label: TCG_SERIES[3].short, count: TCG_ADMIN_CARDS.length });
    }
    return items
      .map(
        (item) =>
          '<button type="button" class="chip' + (state.series === item.key ? " is-on" : "") + '" data-series-filter="' + item.key + '" aria-pressed="' + (state.series === item.key) + '">' +
          item.label + " <b>" + item.count + "</b></button>"
      )
      .join("");
  }

  function familyChips() {
    const all = '<button type="button" class="chip' + (state.family === "all" ? " is-on" : "") + '" data-family-filter="all" aria-pressed="' + (state.family === "all") + '">Toutes</button>';
    return (
      all +
      Object.keys(TCG_FAMILIES)
        .map((key) => {
          const family = TCG_FAMILIES[key];
          return (
            '<button type="button" class="chip chip--dot' + (state.family === key ? " is-on" : "") + '" data-family-filter="' + key + '" aria-pressed="' + (state.family === key) + '" style="--dot:' + family.color + '">' +
            '<i aria-hidden="true"></i>' + family.name + "</button>"
          );
        })
        .join("")
    );
  }

  function rarityChips() {
    const all = '<button type="button" class="chip' + (state.rarity === "all" ? " is-on" : "") + '" data-rarity-filter="all" aria-pressed="' + (state.rarity === "all") + '">Toutes</button>';
    return (
      all +
      visibleRarities()
        .map((key) => {
          const rarity = TCG_RARITIES[key];
          return (
            '<button type="button" class="chip chip--dot' + (state.rarity === key ? " is-on" : "") + '" data-rarity-filter="' + key + '" aria-pressed="' + (state.rarity === key) + '" style="--dot:' + rarity.color + '">' +
            '<i aria-hidden="true"></i>' + rarity.name + "</button>"
          );
        })
        .join("")
    );
  }

  function ownedChips() {
    if (!state.user) return "";
    const allCards = visibleCards();
    const items = [
      { key: "all", label: "Toutes", count: allCards.length },
      { key: "owned", label: "Possédées", count: state.user.owned.length },
      { key: "missing", label: "À trouver", count: allCards.length - state.user.owned.length }
    ];
    return (
      '<div class="ownedchips" role="group" aria-label="Filtrer par possession">' +
      items
        .map(
          (item) =>
            '<button type="button" class="chip chip--owned' + (state.ownedFilter === item.key ? " is-on" : "") + '" data-owned-filter="' + item.key + '" aria-pressed="' + (state.ownedFilter === item.key) + '">' +
            item.label + " <b>" + item.count + "</b></button>"
        )
        .join("") +
      "</div>"
    );
  }

  function collectionView() {
    const allCards = visibleCards();
    const owned = state.user ? state.user.owned.length : 0;
    const dupes = duplicatesSummary();
    return (
      '<header class="page-head wrap">' +
      '<p class="crumbs"><a href="#/">Accueil</a><span>/</span><span>Cartes</span></p>' +
      '<div class="page-head__row"><div><h1>Les ' + allCards.length + ' cartes</h1>' +
      "<p>" + (state.user
        ? "Ta collection et le catalogue complet, séparés en séries. Les cartes grisées se trouvent dans les boosters." +
          (isAdminUser() ? " Les cartes Admin sont exclusives à ton compte." : "")
        : "Deux séries, six familles, cinq raretés. Clique sur une carte pour lire son passif et ses attaques complètes.") + "</p></div>" +
      '<div class="page-head__side">' +
      (state.user ? '<span class="collection-owned">' + icon("check") + " <b>" + owned + "</b> / " + allCards.length + " possédées</span>" : "") +
      (dupes.count ? '<button type="button" class="btn btn--ghost btn--sm sellall" data-sell-all data-sell-total="' + dupes.total + '">' + icon("coin") + " Vendre tous les doublons</button>" : "") +
      (state.user ? '<a class="btn btn--primary btn--sm" href="#/boosters">' + icon("box") + " Ouvrir un booster</a>" : '<a class="btn btn--primary btn--sm" href="#/connexion">Créer mon compte</a>') +
      "</div></div></header>" +
      '<div class="wrap collection">' +
      (ownedChips() || "") +
      '<div class="toolbar">' +
      '<div class="toolbar__top">' +
      '<label class="search"><span class="sr-only">Rechercher un jeu</span>' + icon("search") +
      '<input id="card-search" type="search" placeholder="Rechercher un jeu…" autocomplete="off" value="' + esc(state.q) + '"></label>' +
      '<label class="sortpick"><span>Trier par</span><select id="card-sort">' + sortOptions() + "</select></label>" +
      "</div>" +
      '<div class="filters">' +
      '<div class="filter" role="group" aria-label="Filtrer par série"><span class="filter__k">Série</span><div class="chips">' + seriesChips() + "</div></div>" +
      '<div class="filter" role="group" aria-label="Filtrer par famille"><span class="filter__k">Famille</span><div class="chips">' + familyChips() + "</div></div>" +
      '<div class="filter" role="group" aria-label="Filtrer par rareté"><span class="filter__k">Rareté</span><div class="chips">' + rarityChips() + "</div></div>" +
      "</div></div>" +
      '<p class="collection__count" id="collection-count" aria-live="polite"></p>' +
      '<p class="collection__hint" id="collection-hint" hidden>' + icon("check") + " Coche la case en haut à droite d'une carte en 1 exemplaire pour la sélectionner, puis clique sur « Vendre la sélection » en bas de l'écran.</p>" +
      '<div class="catalog" id="collection-grid"></div>' +
      '<div class="empty" id="collection-empty" hidden><p>Aucune carte ne correspond. Essaie un autre mot ou efface les filtres.</p>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-reset-filters>Effacer les filtres</button></div>' +
      "</div>"
    );
  }

  function paintCollection() {
    const grid = document.getElementById("collection-grid");
    if (!grid) return;
    const list = sortCards(filteredCards());
    grid.innerHTML = catalogHTML(list);
    const empty = document.getElementById("collection-empty");
    if (empty) empty.hidden = list.length > 0;
    const count = document.getElementById("collection-count");
    if (count) {
      const totalCards = visibleCards().length;
      count.textContent =
        list.length === totalCards
          ? totalCards + " cartes"
          : list.length + " carte" + (list.length > 1 ? "s" : "") + " sur " + totalCards;
    }
    const hint = document.getElementById("collection-hint");
    if (hint) hint.hidden = !list.some((card) => singleVersions(card.id).length > 0);
    document.querySelectorAll("[data-series-filter]").forEach((button) => {
      const on = button.dataset.seriesFilter === state.series;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
    });
    document.querySelectorAll("[data-family-filter]").forEach((button) => {
      const on = button.dataset.familyFilter === state.family;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
    });
    document.querySelectorAll("[data-rarity-filter]").forEach((button) => {
      const on = button.dataset.rarityFilter === state.rarity;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
    });
    document.querySelectorAll("[data-owned-filter]").forEach((button) => {
      const on = button.dataset.ownedFilter === state.ownedFilter;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
    });
  }

  /* ---------------- équipe ---------------- */

  function slotHTML(id, index) {
    if (!id) {
      return (
        '<div class="slot slot--empty">' +
        '<span class="slot__n">' + (index + 1) + "</span>" +
        '<span class="slot__plus">' + icon("plus") + "</span>" +
        "<span>Choisis un jeu</span>" +
        "</div>"
      );
    }
    const card = TCG_BY_ID[id];
    const family = TCG_FAMILIES[card.family];
    return (
      '<article class="slot slot--full" style="--tc:' + family.color + ';--tcs:' + family.soft + '">' +
      '<span class="slot__n">' + (index + 1) + "</span>" +
      '<span class="slot__art">' + TCG_ART.svg(card) + "</span>" +
      '<span class="slot__txt"><b>' + card.name + "</b><span>" + family.name + " · " + card.hp + " PV</span></span>" +
      '<button type="button" class="slot__x" data-team-remove="' + card.id + '" aria-label="Retirer ' + esc(card.name) + '">' + icon("close") + "</button>" +
      "</article>"
    );
  }

  function teamFilteredCards() {
    const query = normalize(state.teamQ.trim());
    return ownedCards().filter((card) => {
      if (state.teamSeries !== "all" && (card.series || 1) !== Number(state.teamSeries)) return false;
      if (state.teamFamily !== "all" && card.family !== state.teamFamily) return false;
      if (state.teamRarity !== "all" && card.rarity !== state.teamRarity) return false;
      if (!query) return true;
      return normalize(card.name + " " + card.tagline + " " + TCG_FAMILIES[card.family].name).indexOf(query) !== -1;
    });
  }

  function teamSeriesChips() {
    const owned = ownedCards();
    const count = (id) => owned.filter((card) => (card.series || 1) === id).length;
    const items = [
      { key: "all", label: "Toutes", count: owned.length },
      { key: "1", label: TCG_SERIES[1].short, count: count(1) },
      { key: "2", label: TCG_SERIES[2].short, count: count(2) }
    ];
    if (isAdminUser() && TCG_SERIES[3] && count(3)) {
      items.push({ key: "3", label: TCG_SERIES[3].short, count: count(3) });
    }
    return items
      .map(
        (item) =>
          '<button type="button" class="chip' + (state.teamSeries === item.key ? " is-on" : "") + '" data-team-series-filter="' + item.key + '" aria-pressed="' + (state.teamSeries === item.key) + '">' +
          item.label + " <b>" + item.count + "</b></button>"
      )
      .join("");
  }

  function teamFamilyChips() {
    const all = '<button type="button" class="chip' + (state.teamFamily === "all" ? " is-on" : "") + '" data-team-family-filter="all" aria-pressed="' + (state.teamFamily === "all") + '">Toutes</button>';
    return (
      all +
      Object.keys(TCG_FAMILIES)
        .map((key) => {
          const family = TCG_FAMILIES[key];
          return (
            '<button type="button" class="chip chip--dot' + (state.teamFamily === key ? " is-on" : "") + '" data-team-family-filter="' + key + '" aria-pressed="' + (state.teamFamily === key) + '" style="--dot:' + family.color + '">' +
            '<i aria-hidden="true"></i>' + family.name + "</button>"
          );
        })
        .join("")
    );
  }

  function teamRarityChips() {
    const all = '<button type="button" class="chip' + (state.teamRarity === "all" ? " is-on" : "") + '" data-team-rarity-filter="all" aria-pressed="' + (state.teamRarity === "all") + '">Toutes</button>';
    return (
      all +
      visibleRarities()
        .map((key) => {
          const rarity = TCG_RARITIES[key];
          return (
            '<button type="button" class="chip chip--dot' + (state.teamRarity === key ? " is-on" : "") + '" data-team-rarity-filter="' + key + '" aria-pressed="' + (state.teamRarity === key) + '" style="--dot:' + rarity.color + '">' +
            '<i aria-hidden="true"></i>' + rarity.name + "</button>"
          );
        })
        .join("")
    );
  }

  function teamCatalogHTML(list) {
    const sort = state.teamSort;
    if (sort !== "rarity" && sort !== "family") {
      if (sort === "no" && state.teamSeries === "all") {
        return [1, 2, 3]
          .filter((id) => TCG_SERIES[id])
          .map((id) => {
            const items = list.filter((card) => (card.series || 1) === id);
            if (!items.length) return "";
            const meta = TCG_SERIES[id];
            return (
              '<section class="cardgroup" style="--rc:' + meta.color + '">' +
              '<h2 class="cardgroup__head">' + esc(meta.name) + " <span>" + items.length + " carte" + (items.length > 1 ? "s" : "") + "</span></h2>" +
              '<div class="grid">' + items.map(pickCell).join("") + "</div>" +
              "</section>"
            );
          })
          .join("");
      }
      return '<div class="grid">' + list.map(pickCell).join("") + "</div>";
    }
    return groupCards(list, sort)
      .map(
        (group) =>
          '<section class="cardgroup" style="--rc:' + group.color + '">' +
          '<h2 class="cardgroup__head">' + esc(group.name) + " <span>" + group.items.length + " carte" + (group.items.length > 1 ? "s" : "") + "</span></h2>" +
          '<div class="grid">' + group.items.map(pickCell).join("") + "</div>" +
          "</section>"
      )
      .join("");
  }

  function teamView() {
    const owned = ownedCards();
    const allCount = visibleCards().length;
    return (
      '<header class="page-head wrap">' +
      '<p class="crumbs"><a href="#/">Accueil</a><span>/</span><span>Équipe</span></p>' +
      '<div class="page-head__row"><div><h1>Compose ton équipe</h1><p>Choisis trois cartes de ta collection, avec trois noms de jeu différents. Ton équipe est enregistrée sur ton compte.</p></div>' +
      '<span class="count"><b id="team-count">' + state.team.length + " / 3</b> cartes</span></div></header>" +
      '<div class="wrap team-page">' +
      '<div class="team__bar"><div class="slots" id="team-slots"></div>' +
      '<div class="team__actions">' +
      '<button type="button" class="btn btn--ghost btn--sm" data-team-random>' + icon("dice") + " Équipe aléatoire</button>" +
      '<button type="button" class="btn btn--primary" data-team-fight disabled>Commencer le combat ' + icon("arrow") + "</button>" +
      "</div></div>" +
      '<div class="pool-head"><div><h2>Ta collection · ' + owned.length + " cartes</h2><p>Recherche une carte, filtre et trie ta collection comme dans Cartes, puis clique sur une carte possédée pour l'ajouter ou la retirer. Une seule carte par nom de jeu dans l'équipe : la version promo et la version de base ne peuvent pas être alignées ensemble.</p></div>" +
      (owned.length < allCount ? '<a class="sec-link" href="#/boosters">Débloquer des cartes ' + icon("arrow") + "</a>" : "") + "</div>" +
      (owned.length
        ? '<div class="toolbar team__toolbar">' +
          '<div class="toolbar__top">' +
          '<label class="search"><span class="sr-only">Rechercher une carte</span>' + icon("search") +
          '<input id="team-search" type="search" placeholder="Rechercher une carte…" autocomplete="off" value="' + esc(state.teamQ) + '"></label>' +
          '<label class="sortpick"><span>Trier par</span><select id="team-sort">' + teamSortOptions() + "</select></label>" +
          "</div>" +
          '<div class="filters">' +
          '<div class="filter" role="group" aria-label="Filtrer par série"><span class="filter__k">Série</span><div class="chips">' + teamSeriesChips() + "</div></div>" +
          '<div class="filter" role="group" aria-label="Filtrer par famille"><span class="filter__k">Famille</span><div class="chips">' + teamFamilyChips() + "</div></div>" +
          '<div class="filter" role="group" aria-label="Filtrer par rareté"><span class="filter__k">Rareté</span><div class="chips">' + teamRarityChips() + "</div></div>" +
          "</div></div>" +
          '<p class="collection__count" id="team-pool-count" aria-live="polite"></p>' +
          '<div class="catalog" id="team-grid"></div>' +
          '<div class="empty" id="team-empty" hidden><p>Aucune carte de ta collection ne correspond. Essaie un autre mot ou efface les filtres.</p>' +
          '<button type="button" class="btn btn--ghost btn--sm" data-team-reset>Effacer les filtres</button></div>'
        : '<div class="empty"><p>Tu n\'as pas encore de carte.</p><a class="btn btn--primary" href="#/boosters">Ouvrir un booster</a></div>') +
      "</div>"
    );
  }

  function paintTeam() {
    const slots = document.getElementById("team-slots");
    if (!slots) return;
    slots.innerHTML = [0, 1, 2].map((i) => slotHTML(state.team[i], i)).join("");
    const grid = document.getElementById("team-grid");
    if (grid) {
      const owned = ownedCards();
      const list = sortCardsBy(teamFilteredCards(), state.teamSort);
      grid.innerHTML = teamCatalogHTML(list);
      const empty = document.getElementById("team-empty");
      if (empty) empty.hidden = list.length > 0;
      const count = document.getElementById("team-pool-count");
      if (count) {
        count.textContent =
          list.length === owned.length
            ? owned.length + " cartes"
            : list.length + " carte" + (list.length > 1 ? "s" : "") + " sur " + owned.length;
      }
      const bindChip = (selector, attr, current) => {
        document.querySelectorAll(selector).forEach((button) => {
          const on = button.dataset[attr] === current;
          button.classList.toggle("is-on", on);
          button.setAttribute("aria-pressed", String(on));
        });
      };
      bindChip("[data-team-series-filter]", "teamSeriesFilter", state.teamSeries);
      bindChip("[data-team-family-filter]", "teamFamilyFilter", state.teamFamily);
      bindChip("[data-team-rarity-filter]", "teamRarityFilter", state.teamRarity);
    }
    document.querySelectorAll("[data-pick]").forEach((button) => {
      const id = button.dataset.pick;
      const card = TCG_BY_ID[id];
      const index = state.team.indexOf(id);
      const cell = button.closest(".pick");
      const clash = index < 0 && !!teamNameClash(id);
      if (cell) {
        cell.classList.toggle("is-picked", index >= 0);
        cell.classList.toggle("is-clash", clash);
        const mark = cell.querySelector(".pick__mark");
        if (mark) {
          mark.hidden = index < 0;
          mark.textContent = index >= 0 ? String(index + 1) : "";
        }
      }
      button.setAttribute("aria-pressed", String(index >= 0));
      button.setAttribute("aria-label", (index >= 0 ? "Retirer " : "Choisir ") + card.name);
      if (clash) button.title = "Une seule carte « " + card.name + " » par équipe";
      else button.removeAttribute("title");
    });
    const count = document.getElementById("team-count");
    if (count) count.textContent = state.team.length + " / 3";
    const fight = document.querySelector("[data-team-fight]");
    if (fight) fight.disabled = state.team.length !== 3;
  }

  function saveTeam() {
    if (!state.user) return;
    clearTimeout(teamSaveTimer);
    teamSaveTimer = setTimeout(() => {
      teamSaveTimer = null;
      if (!state.user || !window.TCGApi) return;
      const team = state.team.slice();
      TCGApi.saveTeam(team).catch((error) => toast(error.message || "L'équipe n'a pas pu être enregistrée."));
    }, 200);
  }

  function toggleTeam(id) {
    if (!isOwned(id)) {
      toast("Cette carte n'est pas encore dans ta collection.");
      return { locked: true };
    }
    const index = state.team.indexOf(id);
    if (index !== -1) {
      state.team.splice(index, 1);
      saveTeam();
      return { removed: true };
    }
    if (state.team.length >= 3) return { full: true };
    if (teamNameClash(id)) return { sameName: true };
    state.team.push(id);
    saveTeam();
    return { added: true };
  }

  function handlePick(id) {
    const card = TCG_BY_ID[id];
    if (!card) return;
    const result = toggleTeam(id);
    if (result.full) {
      toast("Ton équipe est complète (3/3). Retire une carte d'abord.");
      return;
    }
    if (result.sameName) {
      toast("Une seule carte « " + card.name + " » par équipe. Retire l'autre d'abord.");
      return;
    }
    if (result.locked) return;
    if (document.querySelector(".team-page")) paintTeam();
    toast(result.added ? card.name + " rejoint ton équipe." : card.name + " retiré de l'équipe.");
  }

  function randomOwnedTeam(exclude) {
    const pool = ownedCards().filter((card) => !exclude || exclude.indexOf(card.id) === -1);
    const copy = pool.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    const picked = (exclude || []).slice();
    const names = new Set(picked.map((other) => (TCG_BY_ID[other] ? nameKey(TCG_BY_ID[other]) : "")).filter(Boolean));
    copy.forEach((card) => {
      if (picked.length >= 3) return;
      const key = nameKey(card);
      if (names.has(key)) return;
      names.add(key);
      picked.push(card.id);
    });
    return picked.slice(0, 3);
  }

  function ensureTeam() {
    if (!state.user) {
      toast("Connecte-toi pour jouer.");
      return false;
    }
    if (state.team.length !== 3) {
      toast("Choisis trois cartes dans ton équipe.");
      location.hash = "#/equipe";
      return false;
    }
    return true;
  }

  function soloModes() {
    return (window.TCGBattle && TCGBattle.difficulties) || {
      facile: { label: "Facile", blurb: "IA distraite et équipe plus faible.", win: 20, lose: 5, tone: "easy" },
      normal: { label: "Normal", blurb: "Le combat classique, équilibré.", win: 40, lose: 12, tone: "normal" },
      difficile: { label: "Difficile", blurb: "IA qui vise juste et cartes puissantes.", win: 90, lose: 25, tone: "hard" },
      impossible: { label: "Impossible", blurb: "IA parfaite et cartes ultimes renforcées.", win: 250, lose: 40, tone: "impossible" },
      admin: { label: "Admin", blurb: "Les trois cartes Admin, IA redoutable.", win: 250, lose: 40, tone: "admin" }
    };
  }

  function setSoloDifficulty(key) {
    if (SOLO_DIFF_KEYS.indexOf(key) === -1) return;
    state.soloDifficulty = key;
    try {
      localStorage.setItem(SOLO_DIFF_KEY, key);
    } catch (error) {
      /* stockage indisponible : la difficulté reste pour cette page */
    }
    paintSoloDifficulty();
  }

  function paintSoloDifficulty() {
    document.querySelectorAll("[data-solo-diff]").forEach((button) => {
      const on = button.dataset.soloDiff === state.soloDifficulty;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-checked", String(on));
    });
    const label = document.querySelector("[data-solo-start-label]");
    if (label) {
      const modes = soloModes();
      const info = modes[state.soloDifficulty] || modes.normal;
      label.textContent = "Lancer un combat · " + info.label;
    }
  }

  function soloDiffsHTML() {
    const modes = soloModes();
    return SOLO_DIFF_KEYS
      .map((key) => {
        const info = modes[key];
        const on = state.soloDifficulty === key;
        return (
          '<button type="button" class="diff diff--' + key + (on ? " is-on" : "") + '" data-solo-diff="' + key + '" role="radio" aria-checked="' + on + '">' +
          '<span class="diff__top"><b>' + esc(info.label) + '</b><span class="diff__win">+' + info.win + " tix</span></span>" +
          "<small>" + esc(info.blurb) + "</small>" +
          '<span class="diff__lose">Défaite · +' + info.lose + " tix</span>" +
          "</button>"
        );
      })
      .join("");
  }

  function startSolo() {
    if (!ensureTeam()) return;
    TCGBattle.start(state.team.slice(), null, state.soloDifficulty);
  }

  /* Combat admin : option minuscule, ouverte à tous les joueurs connectés. */
  function startAdminSolo() {
    if (!ensureTeam()) return;
    TCGBattle.start(state.team.slice(), null, "admin");
  }

  /* ---------------- jouer ---------------- */

  function playView() {
    const user = state.user;
    const ready = state.team.length === 3;
    const modes = soloModes();
    const soloInfo = modes[state.soloDifficulty] || modes.normal;
    return (
      '<header class="page-head wrap">' +
      '<p class="crumbs"><a href="#/">Accueil</a><span>/</span><span>Jouer</span></p>' +
      '<div class="page-head__row"><div><h1>Combat</h1><p>Ton équipe, un adversaire, et des tix à gagner. Choisis ton mode.</p></div>' +
      '<div class="page-head__links"><a class="count" href="#/classement">' + icon("trophy") + ' Classement</a><a class="count" href="#/regles">Règles du jeu ' + icon("arrow") + "</a></div></div></header>" +
      '<div class="wrap play">' +
      '<div class="play__team"><div class="play__team-head"><p class="panel__label">Ton équipe</p><a class="sec-link" href="#/equipe">Modifier ' + icon("arrow") + "</a></div>" +
      '<div class="slots" id="play-slots">' + [0, 1, 2].map((i) => slotHTML(state.team[i], i)).join("") + "</div>" +
      (ready ? "" : '<p class="play__warn">' + icon("lock") + ' Il te manque des cartes dans ton équipe. <a href="#/equipe">Complète-la</a> avant de jouer.</p>') +
      "</div>" +
      '<div class="modes__grid modes__grid--play">' +
      '<article class="modecard modecard--solo">' +
      '<span class="modecard__deco" aria-hidden="true">' + icon("swords") + "</span>" +
      '<div class="modecard__head"><span class="tag tag--blue">' + icon("swords") + ' Solo</span><span class="modecard__stat">' + user.wins + " victoires</span></div>" +
      "<h2>Combat solo</h2>" +
      '<p class="modecard__txt">Affronte une IA. Choisis ta difficulté : plus elle est haute, plus la victoire rapporte de tix.</p>' +
      '<div class="diffs" role="radiogroup" aria-label="Difficulté du combat solo">' + soloDiffsHTML() + "</div>" +
      '<div class="solo-admin-row"><button type="button" class="solo-admin" data-solo-admin title="Combat contre les trois cartes Admin">Combat admin</button></div>' +
      '<ul class="modecard__list"><li>' + icon("bolt") + " 2 points d'énergie au départ</li><li>" + icon("shield") + " Bouclier, brûlure et passifs</li></ul>" +
      '<div class="modecard__foot">' +
      (ready
        ? '<button type="button" class="btn btn--primary" data-solo-start>' + icon("play") + '<span data-solo-start-label>Lancer un combat · ' + esc(soloInfo.label) + "</span></button>"
        : '<a class="btn btn--primary" href="#/equipe">Compléter mon équipe</a>') +
      '<a class="modecard__link" href="#/regles">Comment jouer</a>' +
      "</div></article>" +
      '<div id="pvp-panel" class="pvp-slot"></div>' +
      "</div>" +
      '<section class="rewards">' +
      '<div class="reward"><span class="reward__ico reward__ico--blue">' + icon("swords") + "</span><div><b>+20 à +250 tix</b><span>Victoire solo</span></div></div>" +
      '<div class="reward"><span class="reward__ico reward__ico--pink">' + icon("users") + "</span><div><b>+75 tix</b><span>Duel gagné</span></div></div>" +
      '<div class="reward"><span class="reward__ico reward__ico--yellow">' + icon("box") + "</span><div><b>Variantes</b><span>Water, Fire, Diamond, Rainbow</span></div></div>" +
      "</section>" +
      "</div>"
    );
  }

  /* ---------------- règles ---------------- */

  function rulesView() {
    return (
      '<header class="page-head wrap">' +
      '<p class="crumbs"><a href="#/">Accueil</a><span>/</span><span>Règles</span></p>' +
      '<div class="page-head__row"><div><h1>Les règles</h1><p>Un duel de trois cartes contre trois. Simple à lire, assez profond pour ne pas toujours faire la même chose.</p></div></div>' +
      "</header>" +
      '<article class="wrap rules">' +
      '<section class="rule rule--wide"><span class="rule__k">' + icon("trophy") + " Le but</span>" +
      "<h2>Mets les trois jeux adverses KO</h2>" +
      "<p>Chaque équipe aligne trois cartes, mais une seule se bat à la fois. Quand une carte tombe à 0 PV, la suivante entre automatiquement. Le premier camp qui n'a plus de carte vivante perd.</p><p>Trois noms différents par équipe : la carte de base et la carte promo d'un même jeu ne peuvent pas être alignées ensemble.</p></section>" +
      '<div class="rules__grid">' +
      '<section class="rule"><span class="rule__k">' + icon("bolt") + " Énergie</span><h2>2 au départ, 6 au maximum</h2>" +
      "<p>Tu gagnes 2 points d'énergie au début de chacun de tes tours. L'énergie non dépensée reste. Une attaque coûte entre 1 et 4 points.</p></section>" +
      '<section class="rule"><span class="rule__k">' + icon("swords") + " Un tour, une action</span><h2>Attaquer, changer ou attendre</h2>" +
      "<p>Une seule chose par tour. Changer de carte coûte ton action. Attendre donne 1 point d'énergie de plus.</p></section>" +
      '<section class="rule"><span class="rule__k">' + icon("shield") + " Bouclier</span><h2>Une réserve qui encaisse</h2>" +
      "<p>Le bouclier absorbe les dégâts avant les PV. Il reste jusqu'à être épuisé. Certaines attaques l'ignorent.</p></section>" +
      '<section class="rule"><span class="rule__k">' + icon("flame") + " Brûlure</span><h2>Des dégâts qui reviennent</h2>" +
      "<p>La brûlure touche les PV directement au début des tours de la carte touchée, pendant le nombre de tours indiqué (2 ou 3).</p></section>" +
      '<section class="rule"><span class="rule__k">' + icon("sparkles") + " Passifs</span><h2>Six styles de carte</h2>" +
      "<p><b>Puissance</b> ajoute des dégâts, <b>armure</b> en retire, <b>régénération</b> soigne, <b>bouclier de départ</b> protège dès le premier tour, <b>vol de vie</b> récupère une partie des dégâts infligés et <b>dégâts automatiques</b> blessent la carte adverse à la fin du tour.</p></section>" +
      '<section class="rule"><span class="rule__k">' + icon("trophy") + " La lave</span><h2>Le terrain se referme</h2>" +
      "<p>À partir du tour 20, la carte active perd 5 PV au début de son tour. Au tour 30, 10 PV. Au tour 40, 18 PV. Personne ne joue éternellement.</p></section>" +
      '<section class="rule"><span class="rule__k">' + icon("box") + " Boosters</span><h2>Agrandis ta collection</h2>" +
      "<p>Les cartes sont rangées en deux séries séparées : la Série 1 (Lobby, 182 cartes) et la Série 2 (250 cartes). Deux boosters existent : le booster Série 1 et le booster Série 2, chacun avec sa propre liste de cartes. Chaque booster donne 6 cartes de sa série, dont une rare minimum, et chaque booster ouvert a 1 chance sur 3 500 d'être un god pack : 5 cartes légendaires ou mythiques et 1 carte promo en Série 1, ou 1 carte mythique en Série 2. Les 6 cartes promo OG (Pizza Place, Natural Disaster Survival, Murder Mystery 2, MeepCity, Epic Minigames, Jailbreak) existent en plus de leur carte de base et sortent dans les boosters de la Série 1. Un doublon reste dans ta collection : tu peux le vendre depuis la fiche de la carte ou avec « Vendre tous les doublons ». Tu peux aussi vendre ta seule copie d'une version depuis la fiche de la carte, ou cocher des cartes en 1 exemplaire dans la page Cartes puis cliquer sur « Vendre la sélection » : la vente demande une confirmation définitive et chaque exemplaire vendu quitte ta collection et ton équipe. Le prix dépend de la rareté et de la finition. Tu disposes de six boosters à la création, puis d'un nouveau toutes les heures, avec six en réserve maximum. Avec des tix, tu peux aussi acheter un booster en plus (200 tix), tant que ta réserve n'est pas pleine (six boosters maximum), ou ouvrir le pack ×10 (3 000 tix) d'une série qui ouvre 10 boosters d'un coup. Les boosters reçus en cadeau respectent aussi la limite de six : le reste est gardé dans le cadeau. « Tout ouvrir » ouvre toute ta réserve d'un coup dans la série choisie, sans tix (30 boosters maximum par clic). Trois quêtes du jour donnent jusqu'à 300 tix par jour, à récupérer sur l'accueil : ouvrir 2 boosters (80 tix), gagner 1 combat solo ou un duel (100 tix) et ouvrir 1 booster Série 2 (120 tix). Un titre spécial, Légende des séries, se débloque quand tu possèdes toutes les cartes des Séries 1 et 2 (432 cartes). Le titre Gardien des promos récompense les 6 cartes promo OG. La boutique permet de passer l'attente d'un booster pour 200 tix.</p></section>" +
      '<section class="rule"><span class="rule__k">' + icon("users") + " Duels</span><h2>Défie un joueur en ligne</h2>" +
      "<p>Appuie sur Défier quelqu'un : le serveur te met face à un autre joueur connecté. Chacun joue avec sa propre équipe. Un duel gagné rapporte 75 tix, un duel perdu 25.</p></section>" +
      "</div>" +
      '<section class="rule rule--wide rule--tips"><span class="rule__k">' + icon("bulb") + " Trois conseils</span>" +
      "<ol class=\"tips\"><li><b>Garde de l'énergie.</b> Une attaque à 4 peut faire plus que deux petites attaques.</li><li><b>Change avant le KO.</b> Une carte à 10 PV ne sert plus à grand-chose.</li><li><b>Regarde le bouclier.</b> Une grosse attaque sans perce-bouclier peut être gaspillée.</li></ol></section>" +
      "</article>"
    );
  }

  /* ---------------- fenêtre de carte ---------------- */

  function modalActionHTML(card) {
    if (!state.user) {
      return '<a class="btn btn--primary" href="#/connexion">' + icon("user") + " Créer un compte pour jouer</a>";
    }
    if (!isOwned(card.id)) {
      return (
        '<p class="detail__locked">' + icon("lock") + " Cette carte n'est pas encore dans ta collection.</p>" +
        '<a class="btn btn--primary" href="#/boosters">' + icon("box") + " Ouvrir des boosters</a>"
      );
    }
    const index = state.team.indexOf(card.id);
    if (index !== -1) {
      return (
        '<button type="button" class="btn btn--ghost" data-modal-remove="' + card.id + '">' + icon("check") + " Retirer de l'équipe</button>" +
        '<a class="btn btn--plain" href="#/equipe">Voir mon équipe ' + icon("arrow") + "</a>"
      );
    }
    if (state.team.length < 3) {
      if (teamNameClash(card.id)) {
        return (
          '<button type="button" class="btn" disabled>' + icon("lock") + " Déjà un « " + esc(card.name) + " » dans l'équipe</button>" +
          '<a class="btn btn--ghost" href="#/equipe">Gérer mon équipe</a>'
        );
      }
      return '<button type="button" class="btn btn--primary" data-modal-add="' + card.id + '">' + icon("plus") + " Ajouter à mon équipe (" + state.team.length + "/3)</button>";
    }
    return (
      '<button type="button" class="btn" disabled>Équipe complète (3/3)</button>' +
      '<a class="btn btn--ghost" href="#/equipe">Gérer mon équipe</a>'
    );
  }

  function refreshModal() {
    if (!modalCardId) return;
    const card = TCG_BY_ID[modalCardId];
    const actions = modalBody.querySelector(".detail__actions");
    if (actions && card) actions.innerHTML = modalActionHTML(card);
  }

  function modalVersionsHTML(card) {
    if (!state.user) return "";
    const owned = cardVersions(card.id);
    if (!owned.length) return "";
    const current = modalVariant || "base";
    const count = versionCount(card.id, current);
    const price = sellPrice(card, current);
    const canSell = count > 1 && !card.adminOnly;
    const canSellLast = count === 1 && !card.adminOnly;
    return (
      '<div class="modal__versions">' +
      '<p class="modal__versions-k">Tes versions</p>' +
      '<div class="verpick" role="group" aria-label="Versions possédées">' +
      owned
        .map((key) => {
          const meta = key === "base" ? null : TCG_VARIANTS[key];
          const on = key === current;
          return (
            '<button type="button" class="verpick__btn' + (on ? " is-on" : "") + '" data-var-pick="' + key + '" aria-pressed="' + on + '">' +
            '<i style="--vc:' + (meta ? meta.color : "#94A3B8") + '" aria-hidden="true"></i>' +
            "<span>" + versionName(key) + "</span>" +
            "<b>×" + versionCount(card.id, key) + "</b></button>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="modal__sell' + (canSell || canSellLast ? "" : " is-off") + '">' +
      (canSell
        ? "<p>Vendre 1 doublon de " + versionName(current) + " : <b>+" + price + " tix</b></p>" +
          '<button type="button" class="btn btn--ghost btn--sm" data-sell-card="' + card.id + '" data-sell-variant="' + current + '" data-sell-price="' + price + '">Vendre un doublon</button>'
        : canSellLast
        ? "<p>Tu n'as qu'une copie de la version " + versionName(current) + ". La vendre la retire de ta collection : <b>+" + price + " tix</b></p>" +
          '<button type="button" class="btn btn--ghost btn--sm" data-sell-last="' + card.id + '" data-sell-variant="' + current + '" data-sell-price="' + price + '">Vendre ma seule copie</button>'
        : "<p>Les cartes Admin ne se vendent pas.</p>") +
      "</div></div>"
    );
  }

  function paintModal() {
    if (!modalCardId) return;
    const card = TCG_BY_ID[modalCardId];
    if (!card) return;
    const owned = cardVersions(card.id);
    if (!modalVariant) modalVariant = "base";
    if (owned.indexOf(modalVariant) === -1) modalVariant = owned[0] || "base";
    const variant = modalVariant === "base" ? "" : modalVariant;
    const copies = state.user ? versionCount(card.id, modalVariant) : 1;
    modalBody.innerHTML =
      '<div class="modal__grid"><div class="modal__card">' + TCGUI.card(card, { variant, copies }) + "</div>" +
      TCGUI.details(card, { variant, versions: modalVersionsHTML(card) }) +
      "</div>";
    refreshModal();
  }

  function openCard(id) {
    const card = TCG_BY_ID[id];
    if (!card) return;
    modalCardId = id;
    modalVariant = cardVariant(id) || "base";
    paintModal();
    dialog.setAttribute("aria-label", card.name + " — détail de la carte");
    if (!dialog.open) dialog.showModal();
  }

  /* ---------------- sélection des jeux en 1 exemplaire ---------------- */

  /* Barre fixe en bas de l'écran Cartes : résumé et vente de la sélection. */
  function paintSellBar() {
    if (!sellBar) return;
    const onCollection = (document.body.dataset.route || "") === "collection";
    const entries = state.user && onCollection ? pickedSingles() : [];
    const show = entries.length > 0;
    sellBar.hidden = !show;
    document.body.classList.toggle("has-sellbar", show);
    if (!show) {
      if (sellBarHTML) {
        sellBarHTML = "";
        sellBar.innerHTML = "";
      }
      return;
    }
    const total = entries.reduce((sum, entry) => sum + entry.price, 0);
    const several = entries.length > 1;
    const html =
      '<p class="sellbar__sum"><b>' + entries.length + " jeu" + (several ? "x" : "") + " sélectionné" + (several ? "s" : "") + "</b><span>+" + total + " tix</span></p>" +
      '<div class="sellbar__actions">' +
      '<button type="button" class="btn btn--ghost btn--sm" data-sell-clear>Tout désélectionner</button>' +
      '<button type="button" class="btn btn--danger btn--sm" data-sell-picked>Vendre la sélection</button>' +
      "</div>";
    if (sellBarHTML !== html) {
      sellBarHTML = html;
      sellBar.innerHTML = html;
    }
  }

  function sellPickLabel(id, picked) {
    const card = TCG_BY_ID[id];
    const name = card ? card.name : "";
    return (picked ? "Retirer " : "Sélectionner ") + name + (picked ? " de la sélection" : " pour vendre");
  }

  /* Coche ou décoche une carte sans reconstruire la grille : toutes ses
     versions possédées en 1 exemplaire sont sélectionnées ensemble. */
  function toggleSellPick(button) {
    const id = button.dataset.sellPick;
    const card = TCG_BY_ID[id];
    if (!card || !state.user) return;
    const versions = singleVersions(id);
    if (!versions.length) return;
    const picked = !versions.every((variant) => !!state.sellPicks[pickKey(id, variant)]);
    versions.forEach((variant) => {
      if (picked) state.sellPicks[pickKey(id, variant)] = true;
      else delete state.sellPicks[pickKey(id, variant)];
    });
    button.setAttribute("aria-pressed", String(picked));
    button.setAttribute("aria-label", sellPickLabel(id, picked));
    button.title = picked ? "Retirer de la sélection" : "Sélectionner pour vendre";
    const cell = button.closest(".card-cell");
    if (cell) cell.classList.toggle("is-selling", picked);
    paintSellBar();
  }

  function clearSellPicks() {
    state.sellPicks = {};
    document.querySelectorAll("[data-sell-pick]").forEach((button) => {
      const id = button.dataset.sellPick;
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", sellPickLabel(id, false));
      button.title = "Sélectionner pour vendre";
      const cell = button.closest(".card-cell");
      if (cell) cell.classList.remove("is-selling");
    });
    paintSellBar();
    const next = document.querySelector("[data-sell-pick]");
    if (next) next.focus({ preventScroll: true });
  }

  function armSell(button) {
    const price = Number(button.dataset.sellPrice) || 0;
    button.dataset.armed = "1";
    button.textContent = "Confirmer · +" + price + " tix";
    button.classList.add("is-armed");
    clearTimeout(sellTimer);
    sellTimer = setTimeout(() => {
      if (!button.isConnected) return;
      button.dataset.armed = "";
      button.textContent = "Vendre un doublon";
      button.classList.remove("is-armed");
    }, 4000);
  }

  function resetSellLast(button) {
    if (!button) return;
    button.dataset.armed = "";
    button.classList.remove("is-armed");
    button.textContent = "Vendre ma seule copie";
  }

  /* Première confirmation : le bouton demande un second clic. */
  function armSellLast(button) {
    const price = Number(button.dataset.sellPrice) || 0;
    /* Un seul bouton armé à la fois : armer une autre ligne désarme la précédente. */
    document.querySelectorAll('[data-sell-last][data-armed="1"]').forEach((other) => {
      if (other !== button) resetSellLast(other);
    });
    button.dataset.armed = "1";
    button.textContent = "Confirmer · +" + price + " tix";
    button.classList.add("is-armed");
    clearTimeout(sellLastTimer);
    sellLastTimer = setTimeout(() => {
      if (button.isConnected) resetSellLast(button);
    }, 4000);
  }

  function sellConfirmHTML(entries) {
    const total = entries.reduce((sum, entry) => sum + entry.price, 0);
    if (entries.length === 1) {
      const entry = entries[0];
      const inTeam = state.team.indexOf(entry.card.id) !== -1;
      return (
        '<div class="sellconfirm">' +
        '<p class="sellconfirm__k">Vente définitive</p>' +
        '<h2 class="sellconfirm__title">Vendre ta seule copie de « ' + esc(entry.card.name) + " » ?</h2>" +
        '<p class="sellconfirm__text">Tu ne possèdes qu\'un exemplaire de cette carte en version <b>' + esc(versionName(entry.variant)) + "</b>. En confirmant, il quitte définitivement ta collection et tu reçois <b>+" + entry.price + " tix</b>.</p>" +
        (inTeam ? '<p class="sellconfirm__warn">' + icon("users") + "<span>Cette carte est dans ton équipe : elle en sera retirée.</span></p>" : "") +
        '<p class="sellconfirm__warn">' + icon("lock") + "<span>Cette vente ne peut pas être annulée.</span></p>" +
        '<div class="sellconfirm__actions">' +
        '<button type="button" class="btn btn--ghost" data-sell-cancel>Annuler</button>' +
        '<button type="button" class="btn btn--danger" data-sell-confirm>Vendre définitivement · +' + entry.price + " tix</button>" +
        "</div></div>"
      );
    }
    const teamCount = entries.filter((entry) => state.team.indexOf(entry.card.id) !== -1).length;
    return (
      '<div class="sellconfirm">' +
      '<p class="sellconfirm__k">Vente définitive</p>' +
      '<h2 class="sellconfirm__title">Vendre tes ' + entries.length + " jeux sélectionnés ?</h2>" +
      '<p class="sellconfirm__text">Tu n\'as qu\'un seul exemplaire de chacun. En confirmant, ils quittent définitivement ta collection et tu reçois <b>+' + total + " tix</b>.</p>" +
      '<ul class="sellconfirm__list">' +
      entries
        .map(
          (entry) =>
            "<li><span><b>" + esc(entry.card.name) + "</b>" + (entry.variant !== "base" ? " · " + esc(versionName(entry.variant)) : "") + "</span><em>+" + entry.price + " tix</em></li>"
        )
        .join("") +
      "</ul>" +
      (teamCount
        ? '<p class="sellconfirm__warn">' + icon("users") + "<span>" + (teamCount === 1 ? "Cette carte est dans ton équipe : elle en sera retirée." : "Ces " + teamCount + " cartes sont dans ton équipe : elles en seront retirées.") + "</span></p>"
        : "") +
      '<p class="sellconfirm__warn">' + icon("lock") + "<span>Cette vente ne peut pas être annulée.</span></p>" +
      '<div class="sellconfirm__actions">' +
      '<button type="button" class="btn btn--ghost" data-sell-cancel>Annuler</button>' +
      '<button type="button" class="btn btn--danger" data-sell-confirm>Vendre définitivement · +' + total + " tix</button>" +
      "</div></div>"
    );
  }

  /* Ouvre la confirmation pour une ou plusieurs ventes de seule copie. */
  function openSellConfirmFor(entries) {
    if (!sellDialog || !sellBody || !entries.length) return;
    sellPending = entries.map((entry) => ({ id: entry.card.id, variant: entry.variant, price: entry.price }));
    sellBusy = false;
    clearTimeout(sellLastTimer);
    sellBody.innerHTML = sellConfirmHTML(entries);
    sellDialog.setAttribute("aria-label", entries.length === 1 ? "Vendre ta seule copie de " + entries[0].card.name : "Vendre " + entries.length + " jeux sélectionnés");
    if (!sellDialog.open) sellDialog.showModal();
  }

  /* Seconde confirmation depuis la fiche d'une carte : le premier clic est
     consommé, après une annulation il faut recommencer. */
  function openSellConfirm(button) {
    const id = button.dataset.sellLast;
    const card = TCG_BY_ID[id];
    if (!card) return;
    const variant = button.dataset.sellVariant || "base";
    const price = Number(button.dataset.sellPrice) || sellPrice(card, variant);
    resetSellLast(button);
    openSellConfirmFor([{ card, variant, price }]);
  }

  /* Confirmation de la vente des jeux cochés dans la grille. */
  function openPickedConfirm() {
    const entries = pickedSingles();
    if (!entries.length) {
      paintSellBar();
      return;
    }
    openSellConfirmFor(entries);
  }

  function closeSellConfirm() {
    sellPending = null;
    sellBusy = false;
    if (sellDialog && sellDialog.open) sellDialog.close();
  }

  /* Vend les unes après les autres les copies confirmées : si une vente
     échoue, les suivantes restent sélectionnées pour réessayer. */
  async function sellPendingCopies(button) {
    if (sellBusy || !sellPending || !sellPending.length || !window.TCGApi || !state.user) return;
    const entries = sellPending.slice();
    sellBusy = true;
    button.disabled = true;
    button.textContent = entries.length > 1 ? "Vente en cours… (0/" + entries.length + ")" : "Vente en cours…";
    const done = [];
    let failure = null;
    for (let index = 0; index < entries.length; index += 1) {
      const entry = entries[index];
      try {
        const data = await TCGApi.sellLastCopy(entry.id, entry.variant);
        done.push({
          id: entry.id,
          variant: entry.variant,
          price: Number(data.price) || entry.price,
          removed: !!data.removedFromTeam
        });
        if (entries.length > 1) button.textContent = "Vente en cours… (" + done.length + "/" + entries.length + ")";
      } catch (error) {
        failure = error;
        break;
      }
    }
    const fresh = failure && failure.data && failure.data.user;
    if (fresh && window.TCGApi && typeof TCGApi.setUser === "function") TCGApi.setUser(fresh);
    done.forEach((entry) => {
      delete state.sellPicks[pickKey(entry.id, entry.variant)];
    });
    pruneSellPicks();
    closeSellConfirm();
    repaintKeepScroll();
    const total = done.reduce((sum, entry) => sum + entry.price, 0);
    const teamRemoved = done.filter((entry) => entry.removed).length;
    if (done.length === 1 && !failure) {
      const only = done[0];
      const card = TCG_BY_ID[only.id];
      toast(
        (card ? "« " + card.name + " » vendue" : "Carte vendue") +
          " · +" + only.price + " tix" +
          (only.removed ? " · retirée de l'équipe" : "")
      );
    } else if (done.length) {
      const left = entries.length - done.length;
      toast(
        done.length + " jeu" + (done.length > 1 ? "x" : "") + " vendu" + (done.length > 1 ? "s" : "") +
          " · +" + total + " tix" +
          (teamRemoved ? " · " + teamRemoved + " retiré" + (teamRemoved > 1 ? "s" : "") + " de l'équipe" : "") +
          (failure ? " · " + left + " non vendu" + (left > 1 ? "s" : "") + (failure.message ? " : " + failure.message : "") : "")
      );
    } else {
      toast((failure && failure.message) || "Vente impossible.");
    }
    const next = document.querySelector("[data-sell-pick]");
    if (next) next.focus({ preventScroll: true });
  }

  function repaintKeepScroll() {
    keepScroll = true;
    render();
  }

  function resetSellAll(button) {
    if (!button) return;
    button.dataset.armed = "";
    button.disabled = false;
    button.classList.remove("is-armed");
    button.innerHTML = icon("coin") + " Vendre tous les doublons";
  }

  function armSellAll(button) {
    const total = Number(button.dataset.sellTotal) || 0;
    button.dataset.armed = "1";
    button.textContent = "Confirmer · +" + total + " tix";
    button.classList.add("is-armed");
    clearTimeout(sellAllTimer);
    sellAllTimer = setTimeout(() => resetSellAll(button), 4000);
  }

  function sellAllDuplicates(button) {
    if (!window.TCGApi || !state.user) return;
    clearTimeout(sellAllTimer);
    button.disabled = true;
    TCGApi.sellAllDuplicates()
      .then((data) => {
        toast(data.sold + " doublon" + (data.sold > 1 ? "s" : "") + " vendu" + (data.sold > 1 ? "s" : "") + " · +" + data.total + " tix");
        repaintKeepScroll();
      })
      .catch((error) => {
        resetSellAll(button);
        toast(error.message || "Vente impossible.");
      });
  }

  function pickVariant(id, variant) {
    if (!window.TCGApi || !state.user) return;
    modalVariant = variant;
    paintModal();
    TCGApi.chooseVariant(id, variant)
      .then(() => repaintKeepScroll())
      .catch((error) => toast(error.message || "Changement impossible."));
  }

  function sellCard(id, variant) {
    if (!window.TCGApi || !state.user) return;
    TCGApi.sellDuplicate(id, variant)
      .then((data) => {
        toast("Doublon vendu · +" + data.price + " tix");
        if (modalCardId === id) paintModal();
        repaintKeepScroll();
      })
      .catch((error) => toast(error.message || "Vente impossible."));
  }

  function closeCard() {
    if (dialog.open) dialog.close();
    modalCardId = null;
  }

  /* ---------------- routeur ---------------- */

  /* Maintenance : les joueurs voient une page dédiée, l'admin garde le site. */
  let siteReloading = false;

  function maintenanceActive() {
    return !!(window.TCGApi && TCGApi.state.site && TCGApi.state.site.maintenance && !(state.user && state.user.admin));
  }

  function maintenanceView() {
    return (
      '<div class="wrap maintenance"><section class="maintenance__card">' +
      '<span class="maintenance__ico">' + icon("hourglass") + "</span>" +
      '<p class="panel__label">Maintenance</p>' +
      "<h1>Le site est en maintenance</h1>" +
      "<p>Blox TCG revient très bientôt. Merci de ta patience !</p>" +
      '<button type="button" class="btn btn--ghost" data-maintenance-retry>Réessayer</button>' +
      "</section></div>"
    );
  }

  function setTitle(route) {
    const titles = {
      home: "Blox TCG — le TCG des jeux Roblox",
      maintenance: "Maintenance — Blox TCG",
      connexion: "Connexion — Blox TCG",
      collection: "Les " + visibleCards().length + " cartes — Blox TCG",
      equipe: "Ton équipe — Blox TCG",
      jouer: "Combat — Blox TCG",
      boosters: "Boosters — Blox TCG",
      boutique: "Boutique — Blox TCG",
      compte: "Mon compte — Blox TCG",
      combat: "Combat — Blox TCG",
      classement: "Classement — Blox TCG",
      joueur: "Profil — Blox TCG",
      cadeau: "Cadeaux — Blox TCG",
      admin: "Administration — Blox TCG",
      regles: "Règles — Blox TCG"
    };
    document.title = titles[route] || titles.home;
  }

  function render() {
    const hash = (location.hash || "#/").replace(/^#\/?/, "");
    const segments = hash.split("/");
    const route = segments[0] || "home";
    closeCard();
    closeSheet();
    if (sellDialog && sellDialog.open) closeSellConfirm();
    if (maintenanceActive()) {
      if (window.TCGAccount && TCGAccount.closePack) TCGAccount.closePack();
      if (TCGBattle.hasBattle()) TCGBattle.leave();
      if (window.TCGPvP) TCGPvP.leave();
      lastRoute = "maintenance";
      document.body.dataset.route = "maintenance";
      setTitle("maintenance");
      main.innerHTML = maintenanceView();
      paintChrome();
      setNav("");
      if (window.TCGTheme) TCGTheme.sync();
      window.scrollTo(0, 0);
      return;
    }
    const routeChanged = route !== lastRoute;
    lastRoute = route;

    if (!state.user && AUTH_ROUTES[route]) {
      if (location.hash !== "#/connexion") {
        toast("Crée un compte pour jouer.");
        location.hash = "#/connexion";
        return;
      }
    }
    if (state.user && route === "connexion") {
      location.hash = "#/";
      return;
    }
    if (route === "combat" && !TCGBattle.hasBattle()) {
      toast("Lance un combat depuis l'écran Jouer.");
      location.hash = "#/jouer";
      return;
    }

    if (window.TCGAccount && TCGAccount.closePack) TCGAccount.closePack();
    document.body.dataset.route = route;
    if (route !== "combat") TCGBattle.leave();
    if (window.TCGPvP && route !== "jouer") TCGPvP.leave();
    setTitle(route);

    if (route === "connexion") {
      main.innerHTML = window.TCGAccount ? TCGAccount.authView(state.authMode) : '<p class="wrap">Connexion indisponible.</p>';
    } else if (route === "collection") {
      main.innerHTML = collectionView();
      paintCollection();
    } else if (route === "equipe") {
      main.innerHTML = teamView();
      paintTeam();
    } else if (route === "jouer") {
      main.innerHTML = playView();
      if (window.TCGPvP) TCGPvP.mount(document.getElementById("pvp-panel"));
    } else if (route === "boosters") {
      main.innerHTML = window.TCGAccount ? TCGAccount.boostersView() : '<p class="wrap">Boosters indisponibles.</p>';
    } else if (route === "boutique") {
      main.innerHTML = window.TCGAccount && TCGAccount.shopView ? TCGAccount.shopView() : '<p class="wrap">Boutique indisponible.</p>';
    } else if (route === "compte") {
      main.innerHTML = window.TCGAccount ? TCGAccount.accountView() : '<p class="wrap">Compte indisponible.</p>';
    } else if (route === "classement") {
      main.innerHTML = window.TCGRanking ? TCGRanking.view() : '<p class="wrap">Classement indisponible.</p>';
      if (window.TCGRanking) TCGRanking.mount();
    } else if (route === "joueur") {
      let who = "";
      try {
        who = decodeURIComponent(segments.slice(1).join("/"));
      } catch (error) {
        who = "";
      }
      if (!who) {
        toast("Joueur introuvable.");
        location.hash = "#/classement";
        return;
      }
      main.innerHTML = window.TCGRanking && TCGRanking.profileView ? TCGRanking.profileView(who) : '<p class="wrap">Profil indisponible.</p>';
      if (window.TCGRanking && TCGRanking.mountProfile) TCGRanking.mountProfile(who);
    } else if (route === "cadeau") {
      main.innerHTML = window.TCGGifts ? TCGGifts.view() : '<p class="wrap">Cadeaux indisponibles.</p>';
      if (window.TCGGifts) TCGGifts.mount();
    } else if (route === "admin") {
      main.innerHTML = window.TCGAdmin ? TCGAdmin.view() : '<p class="wrap">Administration indisponible.</p>';
      if (window.TCGAdmin) TCGAdmin.mount();
    } else if (route === "regles") {
      main.innerHTML = rulesView();
    } else if (route === "combat") {
      main.innerHTML = '<div class="wrap battle-wrap"><div id="battle-root"></div></div>';
      TCGBattle.mount();
    } else {
      main.innerHTML = state.user ? dashboardView() : guestHomeView();
    }

    /* L'admin garde le site ouvert pendant la maintenance : bandeau de rappel. */
    if (route !== "admin" && state.user && state.user.admin && window.TCGApi && TCGApi.state.site && TCGApi.state.site.maintenance) {
      main.innerHTML =
        '<div class="wrap maintbar"><p>' + icon("lock") + " Maintenance active : les joueurs voient la page de maintenance.</p>" +
        '<a class="btn btn--ghost btn--sm" href="#/admin">Gérer</a></div>' +
        main.innerHTML;
    }

    document.body.dataset.route = route;
    paintChrome();
    setNav(route);
    if (routeChanged) {
      main.classList.remove("page-in");
      void main.offsetWidth;
      main.classList.add("page-in");
    }
    if (window.TCGTheme) TCGTheme.sync();
    if (keepScroll) keepScroll = false;
    else window.scrollTo(0, 0);
  }

  /* ---------------- interactions ---------------- */

  /* Change le booster choisi sur l'accueil et garde le choix en mémoire. */
  function pickPack(id) {
    const next = id === "serie2" ? "serie2" : "lobby";
    if (state.packPick === next) return;
    state.packPick = next;
    try {
      localStorage.setItem(PACK_PICK_KEY, next);
    } catch (error) {
      /* stockage indisponible : le choix reste pour cette page */
    }
    if ((document.body.dataset.route || "home") === "home") {
      keepScroll = true;
      render();
      const again = document.querySelector('[data-pack-pick="' + next + '"]');
      if (again) {
        try {
          again.focus({ preventScroll: true });
        } catch (error) {
          /* focus impossible : le bouton reste sélectionné */
        }
      }
    }
  }

  function handleClick(event) {
    const packPick = event.target.closest("[data-pack-pick]");
    if (packPick) {
      pickPack(packPick.dataset.packPick);
      return;
    }
    if (event.target.closest("[data-sheet-open]")) {
      openSheet();
      return;
    }
    if (event.target.closest("[data-sheet-close]")) {
      closeSheet();
      return;
    }
    if (event.target.closest("#nav-sheet a")) {
      closeSheet();
    }
    const soloDiff = event.target.closest("[data-solo-diff]");
    if (soloDiff) {
      setSoloDifficulty(soloDiff.dataset.soloDiff);
      return;
    }
    if (event.target.closest("[data-solo-start]")) {
      startSolo();
      return;
    }
    if (event.target.closest("[data-solo-admin]")) {
      startAdminSolo();
      return;
    }
    const varPick = event.target.closest("[data-var-pick]");
    if (varPick && modalCardId) {
      pickVariant(modalCardId, varPick.dataset.varPick);
      return;
    }
    const sellPick = event.target.closest("[data-sell-pick]");
    if (sellPick) {
      toggleSellPick(sellPick);
      return;
    }
    if (event.target.closest("[data-sell-clear]")) {
      clearSellPicks();
      return;
    }
    if (event.target.closest("[data-sell-picked]")) {
      openPickedConfirm();
      return;
    }
    const sellAll = event.target.closest("[data-sell-all]");
    if (sellAll) {
      if (sellAll.dataset.armed !== "1") armSellAll(sellAll);
      else sellAllDuplicates(sellAll);
      return;
    }
    const sell = event.target.closest("[data-sell-card]");
    if (sell) {
      if (sell.dataset.armed !== "1") armSell(sell);
      else sellCard(sell.dataset.sellCard, sell.dataset.sellVariant);
      return;
    }
    const sellLast = event.target.closest("[data-sell-last]");
    if (sellLast) {
      if (sellLast.dataset.armed !== "1") armSellLast(sellLast);
      else openSellConfirm(sellLast);
      return;
    }
    if (event.target.closest("[data-sell-cancel]")) {
      if (!sellBusy) closeSellConfirm();
      return;
    }
    const sellConfirm = event.target.closest("[data-sell-confirm]");
    if (sellConfirm) {
      sellPendingCopies(sellConfirm);
      return;
    }
    const open = event.target.closest("[data-open-card]");
    if (open) {
      openCard(open.dataset.openCard);
      return;
    }
    const pick = event.target.closest("[data-pick]");
    if (pick) {
      handlePick(pick.dataset.pick);
      return;
    }
    const removeSlot = event.target.closest("[data-team-remove]");
    if (removeSlot) {
      const result = toggleTeam(removeSlot.dataset.teamRemove);
      if (result.removed) {
        paintTeam();
        toast("Carte retirée de l'équipe.");
      }
      return;
    }
    if (event.target.closest("[data-team-random]")) {
      if (!state.user) return;
      const team = randomOwnedTeam();
      if (team.length !== 3) {
        toast("Tu n'as pas assez de cartes pour une équipe complète.");
        return;
      }
      state.team = team;
      saveTeam();
      paintTeam();
      toast("Équipe aléatoire prête.");
      return;
    }
    if (event.target.closest("[data-team-fight]")) {
      startSolo();
      return;
    }
    const teamSeries = event.target.closest("[data-team-series-filter]");
    if (teamSeries) {
      state.teamSeries = teamSeries.dataset.teamSeriesFilter;
      paintTeam();
      return;
    }
    const teamFamily = event.target.closest("[data-team-family-filter]");
    if (teamFamily) {
      state.teamFamily = teamFamily.dataset.teamFamilyFilter;
      paintTeam();
      return;
    }
    const teamRarity = event.target.closest("[data-team-rarity-filter]");
    if (teamRarity) {
      state.teamRarity = teamRarity.dataset.teamRarityFilter;
      paintTeam();
      return;
    }
    if (event.target.closest("[data-team-reset]")) {
      state.teamQ = "";
      state.teamSeries = "all";
      state.teamFamily = "all";
      state.teamRarity = "all";
      state.teamSort = "rarity";
      const teamSearch = document.getElementById("team-search");
      if (teamSearch) teamSearch.value = "";
      const teamSort = document.getElementById("team-sort");
      if (teamSort) teamSort.value = "rarity";
      paintTeam();
      return;
    }
    const series = event.target.closest("[data-series-filter]");
    if (series) {
      state.series = series.dataset.seriesFilter;
      paintCollection();
      return;
    }
    const family = event.target.closest("[data-family-filter]");
    if (family) {
      state.family = family.dataset.familyFilter;
      paintCollection();
      return;
    }
    const rarity = event.target.closest("[data-rarity-filter]");
    if (rarity) {
      state.rarity = rarity.dataset.rarityFilter;
      paintCollection();
      return;
    }
    const ownedFilter = event.target.closest("[data-owned-filter]");
    if (ownedFilter) {
      state.ownedFilter = ownedFilter.dataset.ownedFilter;
      paintCollection();
      return;
    }
    if (event.target.closest("[data-reset-filters]")) {
      state.series = "all";
      state.family = "all";
      state.rarity = "all";
      state.ownedFilter = "all";
      state.q = "";
      const search = document.getElementById("card-search");
      if (search) search.value = "";
      paintCollection();
    }
  }

  document.addEventListener("click", handleClick);

  main.addEventListener("input", (event) => {
    if (event.target.id === "card-search") {
      state.q = event.target.value;
      paintCollection();
    } else if (event.target.id === "team-search") {
      state.teamQ = event.target.value;
      paintTeam();
    }
  });

  main.addEventListener("change", (event) => {
    if (event.target.id === "card-sort") {
      state.sort = event.target.value;
      paintCollection();
    } else if (event.target.id === "team-sort") {
      state.teamSort = event.target.value;
      paintTeam();
    }
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeCard();
      return;
    }
    if (event.target.closest("[data-close-modal]")) {
      closeCard();
      return;
    }
    const add = event.target.closest("[data-modal-add]");
    if (add) {
      const card = TCG_BY_ID[add.dataset.modalAdd];
      const result = toggleTeam(add.dataset.modalAdd);
      if (result.full) toast("Ton équipe est complète. Retire une carte d'abord.");
      else if (result.sameName) toast("Une seule carte « " + card.name + " » par équipe. Retire l'autre d'abord.");
      else if (result.locked) toast("Cette carte n'est pas encore dans ta collection.");
      else {
        toast(card.name + " rejoint ton équipe.");
        refreshModal();
        if (document.querySelector(".team-page")) paintTeam();
      }
      return;
    }
    const remove = event.target.closest("[data-modal-remove]");
    if (remove) {
      toggleTeam(remove.dataset.modalRemove);
      toast("Retiré de l'équipe.");
      refreshModal();
      if (document.querySelector(".team-page")) paintTeam();
    }
  });

  if (sellDialog) {
    sellDialog.addEventListener("click", (event) => {
      if (event.target === sellDialog && !sellBusy) closeSellConfirm();
    });
    sellDialog.addEventListener("cancel", (event) => {
      if (sellBusy) event.preventDefault();
    });
    sellDialog.addEventListener("close", () => {
      sellPending = null;
      sellBusy = false;
    });
  }

  document.addEventListener("keydown", (event) => {
    /* Flèches du clavier : passer d'un booster à l'autre dans le choix. */
    const radio = event.target && event.target.closest ? event.target.closest("[data-pack-pick]") : null;
    if (radio && /^Arrow(Left|Right|Up|Down)$/.test(event.key)) {
      event.preventDefault();
      const tiles = [...document.querySelectorAll("[data-pack-pick]")];
      const at = tiles.indexOf(radio);
      if (at === -1 || !tiles.length) return;
      const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
      const next = tiles[(at + step + tiles.length) % tiles.length];
      pickPack(next.dataset.packPick);
      return;
    }
    if (event.key === "Tab" && navSheet && !navSheet.hidden) {
      const focusables = [...navSheet.querySelectorAll("a[href], button:not([disabled])")];
      if (focusables.length) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }
    if (event.key !== "Escape") return;
    if (sellDialog && sellDialog.open) return;
    if (dialog.open) closeCard();
    else closeSheet();
  });

  window.addEventListener("tcg:user", (event) => {
    syncUser(event.detail);
    paintChrome();
    if (!state.user) {
      const route = document.body.dataset.route;
      if (AUTH_ROUTES[route]) location.hash = "#/";
    }
  });

  window.addEventListener("hashchange", render);

  let boosterClock = null;
  let boosterSyncing = false;
  let boosterRetryAt = 0;

  function boosterTick() {
    if (!state.user) return;
    const max = (window.TCGApi && TCGApi.state.maxBoosters) || 6;
    const stock = Number(state.user.boosters) || 0;
    const next = Number(state.user.nextBoosterAt) || 0;
    const remaining = Math.max(0, next - Date.now());
    document.querySelectorAll("[data-booster-countdown]").forEach((el) => {
      el.textContent = formatCountdown(remaining);
    });
    if (stock < max && next && remaining <= 0 && !boosterSyncing && Date.now() >= boosterRetryAt && !document.querySelector("dialog[open]") && window.TCGApi && TCGApi.hasToken()) {
      boosterSyncing = true;
      boosterRetryAt = Date.now() + 30000;
      TCGApi.refreshUser()
        .then(() => {
          boosterSyncing = false;
          const route = document.body.dataset.route;
          if (route === "home" || route === "boosters" || route === "boutique" || route === "compte") {
            keepScroll = true;
            render();
          }
        })
        .catch(() => {
          boosterSyncing = false;
        });
    }
  }

  function startBoosterClock() {
    if (boosterClock) return;
    boosterClock = setInterval(boosterTick, 1000);
  }

  window.addEventListener(
    "scroll",
    () => {
      if (topbar) topbar.classList.toggle("is-stuck", window.scrollY > 6);
    },
    { passive: true }
  );

  /* ---------------- API publique interne ---------------- */

  function setAuthMode(mode) {
    state.authMode = mode === "login" ? "login" : "signup";
    if (document.body.dataset.route === "connexion") render();
    else location.hash = "#/connexion";
  }

  window.TCGApp = {
    state: state,
    esc: esc,
    icon: icon,
    toast: toast,
    packPick: function () {
      return state.packPick;
    },
    refresh: render,
    refreshKeepScroll: function () {
      keepScroll = true;
      render();
    },
    go: function (hash) {
      if (location.hash === hash) render();
      else location.hash = hash;
    },
    setAuthMode: setAuthMode,
    user: function () {
      return state.user;
    },
    team: function () {
      return state.team.slice();
    },
    ownedCards: ownedCards,
    visibleCards: visibleCards,
    openCard: openCard,
    avatarColor: avatarColor,
    formatCountdown: formatCountdown,
    paintChrome: paintChrome
  };

  /* ---------------- démarrage ---------------- */

  /* Mise à jour du site : un petit message s'affiche puis la page s'actualise
     toute seule pour charger la nouvelle version. */
  let pageUpdating = false;
  let updateTimer = null;

  function startPageUpdate() {
    if (pageUpdating) return;
    pageUpdating = true;
    const banner = document.getElementById("update-banner");
    if (banner) {
      /* Ferme les fenêtres ouvertes (carte, booster…) pour que le message
         soit bien visible au-dessus, juste avant l'actualisation. */
      document.querySelectorAll("dialog[open]").forEach((el) => {
        if (el.id === "update-banner") return;
        try {
          el.close();
        } catch (error) {
          /* fenêtre déjà fermée */
        }
      });
      try {
        if (typeof banner.show === "function" && !banner.open) banner.show();
      } catch (error) {
        /* le message reste affiché sans le mode boîte de dialogue */
      }
      void banner.offsetWidth;
      banner.classList.add("is-on");
      const button = banner.querySelector("[data-update-now]");
      if (button) {
        try {
          button.focus({ preventScroll: true });
        } catch (error) {
          /* focus impossible : le bouton reste cliquable */
        }
      }
    }
    clearTimeout(updateTimer);
    updateTimer = setTimeout(() => {
      window.location.reload();
    }, 4000);
  }

  window.addEventListener("tcg:update", startPageUpdate);

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-update-now]")) return;
    clearTimeout(updateTimer);
    window.location.reload();
  });

  window.addEventListener("tcg:site", () => {
    if (siteReloading) return;
    const route = document.body.dataset.route;
    if (maintenanceActive()) {
      if (route !== "maintenance") render();
    } else if (route === "maintenance" || route === "admin") {
      render();
    }
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-maintenance-retry]")) return;
    if (!window.TCGApi || typeof TCGApi.loadSite !== "function") return;
    siteReloading = true;
    TCGApi.loadSite().then(() => {
      location.reload();
    });
  });

  function boot() {
    startBoosterClock();
    /* Vérifie le mode maintenance toutes les 20 s pour les joueurs déjà sur le site. */
    setInterval(() => {
      if (document.visibilityState === "hidden") return;
      if (window.TCGApi && typeof TCGApi.loadSite === "function") TCGApi.loadSite().catch(() => {});
    }, 20000);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && window.TCGApi && typeof TCGApi.loadSite === "function") TCGApi.loadSite().catch(() => {});
    });
    if (window.TCGApi && TCGApi.hasToken()) {
      main.innerHTML = '<div class="boot"><span class="boot__spark"></span><p>Connexion à ton compte…</p></div>';
      TCGApi.boot()
        .then(() => render())
        .catch(() => render());
    } else if (window.TCGApi && typeof TCGApi.loadSite === "function") {
      TCGApi.loadSite()
        .then(() => render())
        .catch(() => render());
    } else {
      render();
    }
    paintChrome();
  }

  boot();
})();
