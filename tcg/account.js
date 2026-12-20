/* Blox TCG — connexion, boutique et compte. */

(function () {
  "use strict";

  const icon = function (name) {
    return window.TCGUI ? TCGUI.icon(name) : "";
  };

  function tixLogo() {
    return window.TCGUI && TCGUI.tix ? TCGUI.tix() : icon("coin");
  }

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function app() {
    return window.TCGApp || null;
  }

  function user() {
    return window.TCGApi ? TCGApi.state.user : null;
  }

  /* Catalogue visible : inclut les cartes Admin pour un compte administrateur. */
  function visibleCards() {
    const current = user();
    if (typeof TCG_ADMIN_CARDS !== "undefined" && current && current.admin) return TCG_CARDS.concat(TCG_ADMIN_CARDS);
    return TCG_CARDS;
  }

  function packs() {
    return window.TCGApi ? TCGApi.state.packs : [];
  }

  function toast(message) {
    const api = app();
    if (api && typeof api.toast === "function") api.toast(message);
  }

  let packBusy = false;
  let shopBusy = false;
  let sendBusy = false;
  let packDialog = null;
  let packBody = null;
  let buyTimer = null;

  function resetBuyButton(button) {
    if (!button) return;
    delete button.dataset.armed;
    button.classList.remove("is-armed");
    if (button.dataset.armedHtml) {
      button.innerHTML = button.dataset.armedHtml;
      delete button.dataset.armedHtml;
    }
  }

  function getPackDialog() {
    if (!packDialog) packDialog = document.getElementById("pack-modal");
    if (!packBody) packBody = document.getElementById("pack-body");
    return packDialog;
  }

  /* ---------------- connexion ---------------- */

  function authView(mode) {
    const signup = mode !== "login";
    return (
      '<div class="wrap auth">' +
      '<section class="auth__pitch">' +
      "<h1>Entre dans<br><em>l'arène.</em></h1>" +
      "<p class=\"auth__lede\">Crée ton compte, reçois six cartes et six boosters, puis compose ton équipe de trois jeux. Gagne des tix et défie d'autres joueurs.</p>" +
      '<ul class="auth__list">' +
      "<li>" + icon("check") + " 6 cartes offertes</li>" +
      "<li>" + icon("check") + " 6 boosters offerts</li>" +
      "<li>" + icon("check") + " Duels privés entre comptes</li>" +
      "</ul>" +
      '<div class="auth__deck" aria-hidden="true">' +
      ["blox-fruits", "doors", "piggy"]
        .map(
          (id, index) =>
            '<span class="auth__mini auth__mini--' + (index + 1) + '">' + TCG_ART.svg(TCG_BY_ID[id]) + "<b>" + TCG_BY_ID[id].name + "</b></span>"
        )
        .join("") +
      "</div>" +
      '<p class="auth__legal">Projet de fan, non affilié à Roblox. Pas d\'email, pas de publicité.</p>' +
      "</section>" +
      '<section class="auth__panel">' +
      '<div class="auth__tabs" role="tablist" aria-label="Connexion ou création de compte">' +
      '<button type="button" class="auth__tab' + (signup ? " is-on" : "") + '" data-auth-mode="signup" role="tab" aria-selected="' + signup + '">Créer un compte</button>' +
      '<button type="button" class="auth__tab' + (!signup ? " is-on" : "") + '" data-auth-mode="login" role="tab" aria-selected="' + !signup + '">Se connecter</button>' +
      "</div>" +
      "<h2>" + (signup ? "Nouveau joueur" : "Bon retour") + "</h2>" +
      '<p class="auth__sub">' + (signup ? "Choisis un pseudo et un mot de passe. C'est tout." : "Retrouve ta collection, ton équipe et tes tix.") + "</p>" +
      '<form class="auth__form" data-auth-form data-mode="' + (signup ? "signup" : "login") + '">' +
      '<label class="field"><span>Pseudo</span><input name="name" type="text" required minlength="3" maxlength="16" pattern="[A-Za-z0-9_]{3,16}" autocomplete="username" placeholder="Ex. BloxFan" ' + (signup ? "autofocus" : "") + "></label>" +
      '<label class="field"><span>Mot de passe</span><input name="password" type="password" required minlength="4" maxlength="72" autocomplete="' + (signup ? "new-password" : "current-password") + '" placeholder="4 caractères minimum"></label>' +
      '<p class="auth__error" data-auth-error hidden></p>' +
      '<button type="submit" class="btn btn--primary btn--lg auth__submit" data-auth-submit>' +
      (signup ? "Créer mon compte" : "Se connecter") +
      "</button>" +
      "</form>" +
      '<p class="auth__switch">' +
      (signup ? "Déjà un compte ?" : "Pas encore de compte ?") +
      ' <button type="button" class="link" data-auth-mode="' + (signup ? "login" : "signup") + '">' + (signup ? "Se connecter" : "Créer un compte") + "</button></p>" +
      '<div class="auth__perks"><span>' + icon("lock") + " Compte local</span><span>" + icon("box") + " 6 boosters offerts</span><span>" + icon("users") + " Duels privés</span></div>" +
      "</section>" +
      "</div>"
    );
  }

  function showAuthError(message) {
    const error = document.querySelector("[data-auth-error]");
    if (!error) return;
    error.textContent = message || "";
    error.hidden = !message;
  }

  async function handleAuthSubmit(event) {
    const form = event.target.closest("[data-auth-form]");
    if (!form) return;
    event.preventDefault();
    if (!window.TCGApi) {
      showAuthError("Le serveur de comptes n'est pas disponible.");
      return;
    }
    const mode = form.dataset.mode === "login" ? "login" : "signup";
    const name = form.querySelector('[name="name"]').value.trim();
    const password = form.querySelector('[name="password"]').value;
    const button = form.querySelector("[data-auth-submit]");
    if (!name || !password) {
      showAuthError("Remplis ton pseudo et ton mot de passe.");
      return;
    }
    if (password.length < 4) {
      showAuthError("Le mot de passe doit faire au moins 4 caractères.");
      return;
    }
    showAuthError("");
    if (button) {
      button.disabled = true;
      button.dataset.original = button.innerHTML;
      button.innerHTML = '<span class="spinner"></span> ' + (mode === "signup" ? "Création…" : "Connexion…");
    }
    try {
      const account = mode === "signup" ? await TCGApi.signup(name, password) : await TCGApi.login(name, password);
      toast(mode === "signup" ? "Compte créé · 6 cartes + 6 boosters offerts !" : "Content de te revoir, " + account.name + " !");
      if (app()) app().go("#/");
    } catch (error) {
      showAuthError(error.message || "Impossible de créer ce compte.");
      if (button) {
        button.disabled = false;
        button.innerHTML = button.dataset.original;
      }
    }
  }

  /* ---------------- boosters ---------------- */

  function maxBoosters() {
    return (window.TCGApi && TCGApi.state.maxBoosters) || 6;
  }

  function countdownText(ms) {
    return window.TCGApp ? TCGApp.formatCountdown(ms) : "";
  }

  function skipCost() {
    return (window.TCGApi && TCGApi.state.skipCost) || 200;
  }

  function bundleCount() {
    return (window.TCGApi && TCGApi.state.bundleCount) || 10;
  }

  function bundleCost() {
    return (window.TCGApi && TCGApi.state.bundleCost) || 3000;
  }

  function godPackDenom() {
    return (window.TCGApi && TCGApi.state.godPack) || 3500;
  }

  function openAllMax() {
    return (window.TCGApi && TCGApi.state.openAllMax) || 30;
  }

  /* Prix lisible : 3000 -> "3 000". */
  function formatTix(value) {
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  }

  /* Visuel du booster : le pack bleu pour la Série 1, le pack violet pour la Série 2. */
  function packArt(pack) {
    return pack && pack.series === 2 ? "assets/booster-pack-s2.svg" : "assets/booster-pack.png";
  }

  function packGodText(pack) {
    if (pack && pack.godText) return pack.godText;
    return pack && pack.series === 2 ? "5 légendaires ou mythiques + 1 carte mythique" : "5 légendaires ou mythiques + 1 carte promo";
  }

  function packCard(pack) {
    const current = user();
    if (!current) return "";
    const series = (typeof TCG_SERIES !== "undefined" && TCG_SERIES[pack.series]) || { short: "Série 1", color: "#2F4BFF" };
    const guarantee = TCG_RARITIES[pack.guarantee] || TCG_RARITIES.rare;
    const bCount = bundleCount();
    const bCost = bundleCost();
    const coins = Number(current.coins) || 0;
    const canBundle = coins >= bCost;
    const missingBundle = Math.max(0, bCost - coins);
    const reserve = Math.max(0, Number(current.boosters) || 0);
    const allMax = openAllMax();
    const allCount = Math.min(reserve, allMax);
    return (
      '<article class="pack pack--' + esc(pack.id) + '" style="--pack:' + pack.accent + '">' +
      '<div class="pack__art pack__art--photo">' +
      '<img class="pack__photo" src="' + packArt(pack) + '" alt="' + esc(pack.name) + '" width="440" height="592" loading="lazy" decoding="async">' +
      "</div>" +
      '<div class="pack__body">' +
      '<span class="tag pack__tag">' + icon("box") + " " + esc(series.short) + " · " + (Number(pack.total) || 0) + " cartes</span>" +
      "<h2>" + esc(pack.name) + "</h2>" +
      '<p class="pack__tagline">' + esc(pack.tagline) + "</p>" +
      '<p class="pack__godline">' + icon("sparkles") + " <span><b>God pack</b> · 1 booster sur " + formatTix(godPackDenom()) + " : " + esc(packGodText(pack)) + ".</span></p>" +
      '<div class="pack__meta"><span>' + pack.count + " cartes</span><span>" + guarantee.name + " minimum</span><span>1 booster</span></div>" +
      '<ul class="pack__odds">' +
      pack.odds
        .map(
          (odd) =>
            '<li><i style="background:' + odd.color + '"></i><span>' + esc(odd.label) + "</span><b>" + odd.chance + " %</b></li>"
        )
        .join("") +
      "</ul>" +
      (typeof TCG_VARIANTS !== "undefined"
        ? '<p class="pack__finishk">Finitions possibles</p>' +
          '<ul class="pack__odds">' +
          Object.keys(TCG_VARIANTS)
            .map((key) => {
              const variant = TCG_VARIANTS[key];
              return '<li><i style="background:' + variant.color + '"></i><span>' + esc(variant.name) + "</span><b>" + variant.chance + " %</b></li>";
            })
            .join("") +
          "</ul>" +
          '<p class="pack__finishnote">Une finition change l\'aspect de la carte, pas ses statistiques.</p>'
        : "") +
      '<div class="pack__actions">' +
      '<button type="button" class="btn btn--pack openbtn pack__open" style="--pk:' + esc(pack.accent || "#2F4BFF") + '" data-pack-buy="' + esc(pack.id) + '"' +
      (reserve ? "" : ' disabled title="Ta réserve est vide : le prochain booster gratuit arrive bientôt."') + ">" +
      icon("box") + " " + (reserve ? "Ouvrir ce booster" : "Réserve vide") + "</button>" +
      '<button type="button" class="btn btn--ghost openbtn pack__bundle" data-bundle-pack="' + esc(pack.id) + '"' +
      (canBundle ? "" : ' disabled title="Il te manque ' + missingBundle + ' tix"') + ">" +
      icon("sparkles") + " " + (canBundle ? "Pack ×" + bCount + " · " + formatTix(bCost) + " tix" : "Pack ×" + bCount + " · " + formatTix(missingBundle) + " tix manquants") +
      "</button>" +
      (reserve >= 2
        ? '<button type="button" class="btn btn--ghost openbtn pack__openall" data-open-all-pack="' + esc(pack.id) + '" title="Ouvre toute ta réserve d\'un coup dans cette série, sans tix.">' +
          icon("box") + " Tout ouvrir · " + allCount + " booster" + (allCount > 1 ? "s" : "") + (reserve > allMax ? " sur " + reserve : "") + "</button>"
        : "") +
      "</div></div></article>"
    );
  }

  function boostersView() {
    const current = user();
    if (!current) return "";
    const catalog = packs();
    const owned = current.owned.length;
    const totalCards = visibleCards().length;
    const max = maxBoosters();
    const total = Math.max(0, Number(current.boosters) || 0);
    const full = total >= max;
    const nextIn = Math.max(0, (Number(current.nextBoosterAt) || 0) - Date.now());
    const cost = skipCost();
    const coins = Number(current.coins) || 0;
    const canBuy = !full && coins >= cost;
    const missing = Math.max(0, cost - coins);
    const bCost = bundleCost();
    const bCount = bundleCount();
    const canBundle = coins >= bCost;
    const missingBundle = Math.max(0, bCost - coins);
    return (
      '<header class="page-head wrap">' +
      '<p class="crumbs"><a href="#/">Accueil</a><span>/</span><span>Boosters</span></p>' +
      '<div class="page-head__row"><div><h1>Boosters</h1><p>Deux boosters : la Série 1 en bleu (Lobby, 182 cartes) et la Série 2 en violet (250 cartes). Choisis ton booster ci-dessous puis appuie sur « Ouvrir ce booster ». Ta réserve est commune : un booster gratuit toutes les heures, six maximum. Avec des tix : un booster en plus (' + cost + " tix) s'il reste de la place, ou le pack ×" + bCount + " (" + formatTix(bCost) + " tix) de la série choisie.</p></div>" +
      '<div class="page-head__side"><span class="coinbalance">' + tixLogo() + " <b data-user-coins>" + current.coins + "</b> tix</span>" +
      '<span class="count"><b>' + (total > max ? total : total + " / " + max) + "</b> boosters</span>" +
      '<a class="btn btn--ghost btn--sm" href="#/collection">Ma collection</a></div></div></header>' +
      '<div class="wrap shop">' +
      '<section class="openbar">' +
      '<div class="openbar__stock"><p class="panel__label">Ta réserve</p>' +
      "<b>" + (total ? total + " booster" + (total > 1 ? "s" : "") + " prêt" + (total > 1 ? "s" : "") : "Réserve vide") + "</b>" +
      '<span class="openbar__timer">' + icon("hourglass") +
      (full
        ? " Réserve pleine (" + total + " boosters)"
        : " Prochain gratuit dans <b data-booster-countdown>" + countdownText(nextIn) + "</b>") +
      "</span></div>" +
      '<div class="openbar__actions">' +
      '<span class="openbar__pickhint">' + icon("down") + " Choisis ton booster ci-dessous : Série 1 en bleu, Série 2 en violet.</span>" +
      '<button type="button" class="btn btn--ghost openbtn" data-buy-pack="lobby"' + (canBuy ? "" : ' disabled title="' + (full ? "Réserve pleine : ouvre un booster avant d'en acheter un autre." : "Il te manque " + missing + " tix") + '"') + ">" +
      icon("bolt") + " " + (full ? "Réserve pleine · " + total + " boosters" : canBuy ? "Acheter un booster · " + cost + " tix" : "Pas assez de tix · " + cost + " tix") + "</button>" +
      "</div></section>" +
      '<div class="shop__progress">' +
      '<div class="shop__progress-copy"><p class="panel__label">Ta collection</p><b>' + owned + " / " + totalCards + " cartes</b></div>" +
      '<div class="progress"><i style="width:' + Math.round((owned / totalCards) * 100) + '%"></i></div>' +
      '<p class="shop__progress-note">' + (owned < totalCards ? totalCards - owned + " cartes à trouver" : "Collection complète, bravo !") + "</p></div>" +
      (catalog.length
        ? '<div class="packgrid packgrid--double">' + catalog.map(packCard).join("") + "</div>"
        : '<div class="empty"><p>Les boosters sont indisponibles. Recharge la page.</p></div>') +
      '<div class="shop__note">' +
      '<span class="shop__note-ico">' + icon("bulb") + "</span>" +
      "<div><b>Comment ça marche ?</b><p>Deux boosters séparent les séries : la Série 1 en bleu (Lobby, 182 cartes dont les 6 promos OG) et la Série 2 en violet (250 cartes). Choisis le booster que tu veux ouvrir : chaque carte a son bouton « Ouvrir ce booster ». Chaque booster contient 6 cartes de sa série, dont une rare minimum, avec 1 chance sur " + formatTix(godPackDenom()) + " d'être un god pack : 5 légendaires ou mythiques + 1 carte promo en Série 1, ou + 1 carte mythique en Série 2. Les 6 cartes promo OG (Pizza Place, Natural Disaster Survival, Murder Mystery 2…) sortent dans les boosters de la Série 1. Un doublon reste dans ta collection : il se revend depuis la fiche de la carte ou avec « Vendre tous les doublons ». Tu peux aussi vendre ta seule copie d'une version depuis la fiche de la carte, ou cocher des cartes en 1 exemplaire dans la page Cartes puis cliquer sur « Vendre la sélection » : la vente demande une confirmation définitive et chaque exemplaire vendu quitte ta collection et ton équipe. Le prix dépend de la rareté et de la finition. Un booster gratuit est ajouté chaque heure tant que ta réserve n'est pas pleine. Ouvre-le ici ou directement depuis l'accueil, en choisissant la série. « Tout ouvrir » ouvre toute ta réserve d'un coup dans la série choisie, sans tix (" + openAllMax() + " boosters maximum par clic). Avec des tix, « Acheter un booster » ajoute un booster à ta réserve s'il reste de la place (six boosters maximum) : il s'ouvre quand tu veux, et le minuteur du booster gratuit ne bouge pas. « Pack ×" + bCount + " » ouvre " + bCount + " boosters d'une série tout de suite pour " + formatTix(bCost) + " tix, chacun avec sa chance de god pack. La boutique permet aussi de passer l'attente du prochain booster gratuit pour " + cost + " tix.</p></div>" +
      "</div></div>"
    );
  }

  function shopView() {
    const current = user();
    if (!current) return "";
    const max = maxBoosters();
    const total = Math.max(0, Number(current.boosters) || 0);
    const stock = Math.min(total, max);
    const full = total >= max;
    const nextIn = Math.max(0, (Number(current.nextBoosterAt) || 0) - Date.now());
    const cost = skipCost();
    const canBuy = !full && current.coins >= cost;
    const missing = Math.max(0, cost - current.coins);
    return (
      '<header class="page-head wrap">' +
      '<p class="crumbs"><a href="#/">Accueil</a><span>/</span><span>Boutique</span></p>' +
      '<div class="page-head__row"><div><h1>Boutique</h1><p>Dépense tes tix pour gagner du temps.</p></div>' +
      '<div class="page-head__side"><span class="coinbalance">' + tixLogo() + " <b data-user-coins>" + current.coins + "</b> tix</span>" +
      '<span class="count"><b>' + (total > max ? total : total + " / " + max) + "</b> boosters</span></div></div></header>" +
      '<div class="wrap shopboutique">' +
      '<section class="tixsend">' +
      '<div class="tixsend__head"><div><h2>Envoyer des tix</h2>' +
      "<p>Envoie des tix à un autre joueur. Il les reçoit tout de suite, sans cadeau à ouvrir.</p></div>" +
      '<span class="tixsend__balance">Solde : <b data-send-balance>' + (Number(current.coins) || 0) + "</b> tix</span></div>" +
      '<form class="tixsend__form" data-send-form>' +
      '<label class="field"><span>Pseudo</span><input name="name" type="text" placeholder="Pseudo du joueur" autocomplete="off" required></label>' +
      '<label class="field"><span>Montant</span><input name="amount" type="number" min="1" step="1" placeholder="100" inputmode="numeric" required></label>' +
      '<button type="submit" class="btn btn--primary">' + icon("arrow") + " Envoyer</button>" +
      "</form>" +
      '<p class="admin__msg" data-send-msg hidden></p>' +
      "</section>" +
      '<section class="offer">' +
      '<div class="offer__art"><img src="assets/booster-pack.png" alt="Booster Série 1" width="440" height="592" loading="lazy" decoding="async"></div>' +
      '<div class="offer__body">' +
      '<span class="tag tag--blue">' + icon("hourglass") + " Boosters</span>" +
      "<h2>Passer le temps d'un booster</h2>" +
      '<p class="offer__txt">Ton prochain booster arrive tout de suite. Tu gardes ta réserve de six.</p>' +
      '<div class="offer__state"><span><b>' + (total > max ? total : stock + " / " + max) + "</b> prêts</span>" +
      "<span>" + (full ? "Réserve pleine" : "Prochain dans <b data-booster-countdown>" + countdownText(nextIn) + "</b>") + "</span></div>" +
      '<div class="offer__foot"><div class="offer__price"><b>' + cost + "</b><span>tix</span></div>" +
      '<button type="button" class="btn btn--primary" data-shop-skip' + (canBuy ? "" : " disabled") + ">" +
      icon("bolt") + " " + (full ? "Réserve pleine" : missing ? "Pas assez de tix" : "Passer le temps") + "</button></div>" +
      '<p class="offer__note">' +
      (full ? "Ouvre un booster pour libérer une place : la réserve est limitée à six boosters." : missing ? "Il te manque " + missing + " tix. Gagne-en en combat." : "Un clic demande une confirmation avant de payer " + cost + " tix.") +
      "</p></div></section>" +
      '<p class="shopboutique__legal">Les tix se gagnent en combat solo et en duel. Aucun achat réel.</p>' +
      "</div>"
    );
  }

  function sendMsg(text, tone) {
    const box = document.querySelector("[data-send-msg]");
    if (!box) return;
    box.textContent = text || "";
    box.hidden = !text;
    box.dataset.tone = tone || "";
  }

  function paintSendBalance(coins) {
    const el = document.querySelector("[data-send-balance]");
    if (el) el.textContent = String(Number(coins) || 0);
  }

  function sendTix(form) {
    if (sendBusy || !window.TCGApi) return;
    const name = String(form.querySelector('input[name="name"]').value || "").trim();
    const amount = Math.max(0, Math.trunc(Number(form.querySelector('input[name="amount"]').value) || 0));
    if (!name) {
      sendMsg("Choisis un joueur.", "error");
      return;
    }
    if (!amount) {
      sendMsg("Indique un montant positif.", "error");
      return;
    }
    const me = user();
    if (me && amount > (Number(me.coins) || 0)) {
      sendMsg("Tu n'as pas assez de tix.", "error");
      return;
    }
    sendBusy = true;
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    TCGApi.sendTix(name, amount)
      .then((result) => {
        paintSendBalance(result.user && result.user.coins);
        const text = result.sent + " tix envoyés à " + result.to + ".";
        sendMsg(text, "ok");
        toast(text);
        form.reset();
      })
      .catch((err) => sendMsg(err.message || "Impossible d'envoyer les tix.", "error"))
      .then(() => {
        sendBusy = false;
        if (button) button.disabled = false;
      });
  }

  async function buySkipBooster() {
    if (shopBusy || !window.TCGApi) return;
    shopBusy = true;
    try {
      await TCGApi.skipBoosterWait();
      toast("Booster prêt ! Il t'attend sur l'accueil.");
    } catch (error) {
      if (error.data && error.data.user) TCGApi.setUser(error.data.user);
      toast(error.message || "Impossible de passer le temps.");
    } finally {
      shopBusy = false;
      if (app() && typeof app().refreshKeepScroll === "function") app().refreshKeepScroll();
    }
  }

  function openPack(packId) {
    if (packBusy || !window.TCGApi) return;
    const pack = packs().find((item) => item.id === packId) || packs()[0];
    const current = user();
    if (!pack || !current) return;
    if ((Number(current.boosters) || 0) < 1) {
      toast("Ton prochain booster n'est pas encore prêt.");
      return;
    }
    const dialog = getPackDialog();
    if (!dialog) return;
    packBusy = true;
    packBody.innerHTML =
      '<div class="packopen"><div class="packopen__art packopen__art--photo"><img src="' + packArt(pack) + '" alt="" aria-hidden="true"><i class="packopen__pulse"></i></div>' +
      '<p class="packopen__k">Ouverture du ' + esc(pack.name) + "…</p>" +
      '<p class="packopen__hint">Les cartes arrivent.</p></div>';
    if (!dialog.open) dialog.showModal();

    const wait = new Promise((resolve) => setTimeout(resolve, 750));
    Promise.all([TCGApi.openPack(pack.id), wait])
      .then(([data]) => {
        packBusy = false;
        startReveal(pack, data);
      })
      .catch((error) => {
        packBusy = false;
        if (error.data && error.data.user && window.TCGApi) TCGApi.setUser(error.data.user);
        packBody.innerHTML =
          '<div class="packopen packopen--error"><p class="packopen__k">Booster impossible</p>' +
          "<p>" + esc(error.message || "Réessaie dans un instant.") + "</p>" +
          '<button type="button" class="btn btn--primary" data-close-pack>Fermer</button></div>';
      });
  }

  /* Achat d'un booster avec des tix : il s'ajoute à la réserve s'il reste de
     la place (six boosters maximum) et s'ouvre plus tard. */
  async function buyBooster() {
    if (shopBusy || !window.TCGApi) return;
    const cost = skipCost();
    const current = user();
    if (current && (Number(current.boosters) || 0) >= maxBoosters()) {
      toast("Ta réserve est pleine (" + maxBoosters() + " boosters). Ouvre-en un avant d'en acheter un autre.");
      return;
    }
    if (current && (Number(current.coins) || 0) < cost) {
      toast("Il te faut " + cost + " tix pour acheter un booster.");
      return;
    }
    shopBusy = true;
    try {
      await TCGApi.buyPack();
      toast("Booster acheté ! Ouvre-le quand tu veux.");
      if (app() && typeof app().refreshKeepScroll === "function") app().refreshKeepScroll();
      else if (app() && typeof app().refresh === "function") app().refresh();
    } catch (error) {
      if (error.data && error.data.user) TCGApi.setUser(error.data.user);
      toast(error.message || "Impossible d'acheter un booster.");
      if (app() && typeof app().refreshKeepScroll === "function") app().refreshKeepScroll();
    } finally {
      shopBusy = false;
    }
  }

  /* Pack ×10 : paie 3 000 tix, ouvre 10 boosters d'un coup et affiche le
     résumé groupé (60 cartes, 10 boosters, god packs signalés). */
  function openBundle(packId) {
    if (packBusy || shopBusy || !window.TCGApi) return;
    const count = bundleCount();
    const cost = bundleCost();
    const current = user();
    if (!current) return;
    const pack = packs().find((item) => item.id === (packId || "lobby")) || packs()[0];
    if (!pack) return;
    if ((Number(current.coins) || 0) < cost) {
      toast("Il te faut " + formatTix(cost) + " tix pour ouvrir " + count + " boosters.");
      return;
    }
    const dialog = getPackDialog();
    if (!dialog) return;
    packBusy = true;
    packBody.innerHTML =
      '<div class="packopen"><div class="packopen__art packopen__art--photo"><img src="' + packArt(pack) + '" alt="" aria-hidden="true"><i class="packopen__pulse"></i></div>' +
      '<p class="packopen__k">Ouverture de ' + count + " boosters · " + esc(pack.name) + "…</p>" +
      '<p class="packopen__hint">' + formatTix(cost) + " tix · les cartes arrivent.</p></div>";
    if (!dialog.open) dialog.showModal();
    const wait = new Promise((resolve) => setTimeout(resolve, 900));
    Promise.all([TCGApi.openBundle(pack.id), wait])
      .then(([data]) => {
        packBusy = false;
        showBundleSummary(data, pack);
      })
      .catch((error) => {
        packBusy = false;
        if (error.data && error.data.user && window.TCGApi) TCGApi.setUser(error.data.user);
        packBody.innerHTML =
          '<div class="packopen packopen--error"><p class="packopen__k">Pack ×' + count + ' impossible</p>' +
          "<p>" + esc(error.message || "Réessaie dans un instant.") + "</p>" +
          '<button type="button" class="btn btn--primary" data-close-pack>Fermer</button></div>';
      });
  }

  /* « Tout ouvrir » : ouvre toute la réserve dans la série choisie, sans tix. */
  function openAllReserve(packId) {
    if (packBusy || shopBusy || !window.TCGApi) return;
    const current = user();
    if (!current) return;
    const pack = packs().find((item) => item.id === (packId || "lobby")) || packs()[0];
    if (!pack) return;
    const reserve = Math.max(0, Number(current.boosters) || 0);
    if (reserve < 1) {
      toast("Ton prochain booster n'est pas encore prêt.");
      return;
    }
    const count = Math.min(reserve, openAllMax());
    const dialog = getPackDialog();
    if (!dialog) return;
    packBusy = true;
    packBody.innerHTML =
      '<div class="packopen"><div class="packopen__art packopen__art--photo"><img src="' + packArt(pack) + '" alt="" aria-hidden="true"><i class="packopen__pulse"></i></div>' +
      '<p class="packopen__k">Ouverture de ' + count + " booster" + (count > 1 ? "s" : "") + " · " + esc(pack.name) + "…</p>" +
      '<p class="packopen__hint">Réserve ouverte d\'un coup · les cartes arrivent.</p></div>';
    if (!dialog.open) dialog.showModal();
    const wait = new Promise((resolve) => setTimeout(resolve, 900));
    Promise.all([TCGApi.openAllPack(pack.id), wait])
      .then(([data]) => {
        packBusy = false;
        showBundleSummary(data, pack, { reserve: true });
      })
      .catch((error) => {
        packBusy = false;
        if (error.data && error.data.user && window.TCGApi) TCGApi.setUser(error.data.user);
        packBody.innerHTML =
          '<div class="packopen packopen--error"><p class="packopen__k">Ouverture impossible</p>' +
          "<p>" + esc(error.message || "Réessaie dans un instant.") + "</p>" +
          '<button type="button" class="btn btn--primary" data-close-pack>Fermer</button></div>';
      });
  }

  let reveal = null;
  let revealDown = null;

  const GOD_BANNER_TEXT = "God pack ! 5 légendaires ou mythiques + 1 carte promo";

  /* Bannière commune aux god packs (ouverture simple et pack ×10). */
  function godBannerHTML(text) {
    return '<p class="godbanner" role="status">' + icon("sparkles") + " " + (text || GOD_BANNER_TEXT) + "</p>";
  }

  function revealHTML(pack, data) {
    const cards = data.cards || [];
    const current = data.user || user();
    const god = !!data.god;
    return (
      '<div class="reveal" data-reveal>' +
      '<div class="reveal__head">' +
      '<p class="reveal__k">' + esc(pack.name) + " · " + (god ? "god pack" : cards.length + " cartes") + "</p>" +
      '<span class="reveal__count" data-reveal-count aria-live="polite">1 / ' + cards.length + "</span>" +
      "</div>" +
      (god ? godBannerHTML("God pack ! " + packGodText(pack)) : "") +
      '<div class="reveal__stage" data-reveal-stage role="button" tabindex="0" aria-label="Voir la carte suivante">' +
      cards
        .map((entry, index) => {
          const card = TCG_BY_ID[entry.id];
          const rarity = TCG_RARITIES[card.rarity];
          const variant = entry.variant ? TCG_VARIANTS[entry.variant] : null;
          return (
            '<div class="reveal__card' + (index === 0 ? " is-top" : "") + '" data-reveal-card="' + index + '" style="--rc:' + rarity.color + (variant ? ";--vc:" + variant.color : "") + '">' +
            '<span class="reveal__badge ' + (entry.isNew ? "is-new" : "is-dup") + '">' +
            (entry.isNew ? "Nouvelle" : entry.newVersion ? "Nouvelle version" : "Doublon ×" + entry.copies) + "</span>" +
            TCGUI.card(card, { variant: entry.variant }) +
            "</div>"
          );
        })
        .join("") +
      "</div>" +
      '<p class="reveal__hint">' + icon("arrow") + " Clique ou glisse pour voir la suivante</p>" +
      '<div class="reveal__foot">' +
      '<button type="button" class="btn btn--ghost btn--sm" data-reveal-all>Tout révéler</button>' +
      '<span class="reveal__coins">' + tixLogo() + " <b>" + current.coins + "</b> tix</span>" +
      "</div></div>"
    );
  }

  function startReveal(pack, data) {
    reveal = { pack, data, index: 0, busy: false };
    packBody.innerHTML = revealHTML(pack, data);
    const stage = packBody.querySelector("[data-reveal-stage]");
    const cards = packBody.querySelectorAll("[data-reveal-card]");
    if (!stage || !cards.length) return;
    stage.addEventListener("pointerdown", (event) => {
      revealDown = { x: event.clientX, y: event.clientY };
    });
    stage.addEventListener("pointercancel", () => {
      revealDown = null;
    });
    stage.addEventListener("pointerup", (event) => {
      if (!revealDown) return;
      const dx = event.clientX - revealDown.x;
      const dy = event.clientY - revealDown.y;
      revealDown = null;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) nextReveal(dx < 0 ? -1 : 1);
      else if (Math.abs(dx) < 12 && Math.abs(dy) < 12) nextReveal(1);
    });
    stage.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        nextReveal(1);
      }
    });
  }

  function nextReveal(dir) {
    if (!reveal || reveal.busy) return;
    const state = reveal;
    const cards = packBody.querySelectorAll("[data-reveal-card]");
    const current = cards[state.index];
    if (!current) return;
    state.busy = true;
    current.classList.add(dir < 0 ? "is-out-left" : "is-out-right");
    setTimeout(() => {
      if (reveal !== state) return;
      current.classList.remove("is-top", "is-out-left", "is-out-right");
      current.classList.add("is-gone");
      state.index += 1;
      const next = cards[state.index];
      if (!next) {
        state.busy = false;
        showPackSummary(state.pack, state.data);
        return;
      }
      next.classList.add("is-top");
      const count = packBody.querySelector("[data-reveal-count]");
      if (count) count.textContent = state.index + 1 + " / " + state.data.cards.length;
      state.busy = false;
    }, 230);
  }

  function showPackSummary(pack, data) {
    reveal = null;
    const current = data.user || user();
    const newCount = data.cards.filter((card) => card.isNew).length;
    const dupCount = data.cards.filter((card) => !card.isNew && !card.newVersion).length;
    const freshCount = data.cards.filter((card) => card.newVersion).length;
    const variantCount = data.cards.filter((card) => card.variant).length;
    packBody.innerHTML =
      '<div class="packopened">' +
      '<p class="packopened__k">' + esc(pack.name) + " · " + (data.god ? "god pack" : "ouvert") + "</p>" +
      "<h2>" + newCount + " nouvelle" + (newCount > 1 ? "s" : "") + " carte" + (newCount > 1 ? "s" : "") + "</h2>" +
      (data.god ? godBannerHTML() : "") +
      '<p class="packopened__sub">' +
      (dupCount > 0
        ? dupCount + " doublon" + (dupCount > 1 ? "s" : "") + " gardé" + (dupCount > 1 ? "s" : "") + " dans ta collection."
        : "Toutes les cartes rejoignent ta collection.") +
      (freshCount > 0 ? " " + freshCount + " nouvelle" + (freshCount > 1 ? "s" : "") + " finition" + (freshCount > 1 ? "s" : "") + "." : "") +
      (variantCount > 0 ? " " + variantCount + " variante" + (variantCount > 1 ? "s" : "") + " dans ce booster." : "") +
      "</p>" +
      (window.matchMedia("(max-width: 620px)").matches
        ? '<div class="packgrid packgrid--mini">' + data.cards.map(miniCardHTML).join("") + "</div>"
        : '<div class="packgrid packgrid--cards">' +
          data.cards
            .map((entry, index) => {
              const card = TCG_BY_ID[entry.id];
              const rarity = TCG_RARITIES[card.rarity];
              const variant = entry.variant ? TCG_VARIANTS[entry.variant] : null;
              return (
                '<div class="packcard packcard--' + card.rarity + '" style="--i:' + index + ";--rc:" + rarity.color + (variant ? ";--vc:" + variant.color : "") + '">' +
                '<span class="packcard__badge ' + (entry.isNew || entry.newVersion ? "is-new" : "is-dup") + '">' +
                (entry.isNew ? "Nouvelle" : entry.newVersion ? "Nouvelle version" : "Doublon ×" + entry.copies) + "</span>" +
                TCGUI.card(card, { variant: entry.variant }) +
                "</div>"
              );
            })
            .join("") +
          "</div>") +
      '<div class="packopened__foot">' +
      '<span class="packopened__coins">' + tixLogo() + " <b>" + current.coins + "</b> tix · <b>" + current.boosters + "</b> boosters</span>" +
      '<button type="button" class="btn btn--primary" data-close-pack>Continuer</button>' +
      "</div>" +
      '<p class="packopened__next">' +
      (current.boosters >= maxBoosters()
        ? "Réserve pleine."
        : "Prochain booster dans <b data-booster-countdown>" + countdownText(Math.max(0, (Number(current.nextBoosterAt) || 0) - Date.now())) + "</b>") +
      "</p></div>";
  }

  function closePack() {
    if (packBusy) return;
    reveal = null;
    const dialog = getPackDialog();
    if (dialog && dialog.open) dialog.close();
    if (packBody) packBody.innerHTML = "";
  }

  function miniCardHTML(entry) {
    const card = TCG_BY_ID[entry.id];
    const rarity = TCG_RARITIES[card.rarity];
    const variant = entry.variant ? TCG_VARIANTS[entry.variant] : null;
    return (
      '<div class="minicard' + (variant ? " minicard--var minicard--var-" + entry.variant : "") + (card.rarity === "promo" ? " minicard--promo" : "") + '" style="--rc:' + rarity.color + (variant ? ";--vc:" + variant.color : "") + '">' +
      '<span class="minicard__flag ' + (entry.isNew || entry.newVersion ? "is-new" : "is-dup") + '">' +
      (entry.isNew ? "NEW" : entry.newVersion ? "VAR" : "×" + entry.copies) + "</span>" +
      '<span class="minicard__art">' + TCG_ART.svg(card) + (card.rarity === "promo" ? '<span class="minicard__promo">Promo OG</span>' : "") + "</span>" +
      '<span class="minicard__name">' + card.name + "</span>" +
      '<span class="minicard__rar">' + rarity.name + (variant ? " · " + variant.name : "") + "</span>" +
      "</div>"
    );
  }

  function showBundleSummary(data, pack, opts) {
    const options = opts || {};
    reveal = null;
    const list = Array.isArray(data.packs) ? data.packs : [];
    const current = data.user || user();
    const all = [];
    list.forEach((bundle) => {
      (bundle.cards || []).forEach((entry) => all.push(entry));
    });
    const newCount = all.filter((entry) => entry.isNew).length;
    const godIndexes = [];
    list.forEach((bundle, index) => {
      if (bundle.god) godIndexes.push(index + 1);
    });
    const godLine = godIndexes.length
      ? "God pack" + (godIndexes.length > 1 ? "s" : "") + " : booster" + (godIndexes.length > 1 ? "s" : "") + " " + godIndexes.join(", ")
      : "";
    const remaining = Math.max(0, Number(current.boosters) || 0);
    const heading = options.reserve
      ? "Réserve ouverte · " + list.length + " booster" + (list.length > 1 ? "s" : "") + (pack ? " · " + esc(pack.name) : "")
      : "Pack ×" + list.length + (pack ? " · " + esc(pack.name) : "") + " · ouvert";
    const subText = options.reserve
      ? all.length + " cartes ouvertes dans " + list.length + " booster" + (list.length > 1 ? "s" : "") + ". " +
        (remaining > 0
          ? "Il reste " + remaining + " booster" + (remaining > 1 ? "s" : "") + " dans ta réserve."
          : "Ta réserve est vide : le prochain booster gratuit arrive bientôt.")
      : all.length + " cartes ouvertes dans " + list.length + " boosters. Chaque booster garde sa chance de god pack.";
    packBody.innerHTML =
      '<div class="packopened packopened--bundle" data-bundle-summary>' +
      '<p class="packopened__k">' + heading + "</p>" +
      "<h2>" + newCount + " nouvelle" + (newCount > 1 ? "s" : "") + " carte" + (newCount > 1 ? "s" : "") + "</h2>" +
      (godIndexes.length ? godBannerHTML(godLine + " (" + packGodText(pack) + ")") : "") +
      '<p class="packopened__sub">' + subText + "</p>" +
      '<div class="bundlegrid">' +
      list
        .map(
          (pack, index) =>
            '<section class="bundlepack' + (pack.god ? " bundlepack--god" : "") + '">' +
            '<div class="bundlepack__head"><b>Booster ' + (index + 1) + "</b>" +
            (pack.god ? '<span class="godtag">' + icon("sparkles") + " God pack</span>" : "") +
            "</div>" +
            '<div class="bundlepack__cards">' + (pack.cards || []).map(miniCardHTML).join("") + "</div>" +
            "</section>"
        )
        .join("") +
      "</div>" +
      '<div class="packopened__foot">' +
      '<span class="packopened__coins">' + tixLogo() + " <b>" + current.coins + "</b> tix · <b>" + current.boosters + "</b> boosters</span>" +
      '<button type="button" class="btn btn--primary" data-close-pack>Continuer</button>' +
      "</div></div>";
  }

  function handleClosePack() {
    if (packBusy) return;
    closePack();
    const route = document.body.dataset.route;
    if (!app() || (route !== "home" && route !== "boosters" && route !== "compte")) return;
    if (typeof app().refreshKeepScroll === "function") app().refreshKeepScroll();
    else app().refresh();
  }

  /* ---------------- compte ---------------- */

  function memberSince(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "un jour";
    return date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  }

  function titlesHTML(current) {
    const list = Array.isArray(current.titles) ? current.titles : [];
    if (!list.length) return "";
    const off = '<button type="button" class="titlepick' + (current.title ? "" : " is-on") + '" data-title-pick="" aria-pressed="' + (!current.title) + '">' +
      '<span class="titlepick__name">Aucun titre</span><span class="titlepick__how">Rester discret</span></button>';
    return (
      off +
      list
        .map((title) => {
          const on = current.title === title.id;
          const how = title.how + (title.progress ? " · " + title.progress : "");
          return (
            '<button type="button" class="titlepick' + (on ? " is-on" : "") + (title.unlocked ? "" : " is-locked") + (title.staff ? " titlepick--staff" : "") + (title.special ? " titlepick--special" : "") + '" data-title-pick="' + title.id + '" aria-pressed="' + on + '"' +
            (title.unlocked ? "" : " disabled") + ' title="' + esc(how) + '">' +
            '<span class="titlepick__name">' + esc(title.name) + "</span>" +
            '<span class="titlepick__how">' + (title.unlocked ? (on ? "Titre affiché" : "Débloqué") : esc(how)) + "</span>" +
            (title.unlocked ? '<span class="titlepick__tip">Débloqué : ' + esc(title.how) + '</span><span class="titlepick__touch">Débloqué : ' + esc(title.how) + "</span>" : "") +
            "</button>"
          );
        })
        .join("")
    );
  }

  function chooseTitle(id) {
    if (!window.TCGApi || typeof TCGApi.saveTitle !== "function") return;
    TCGApi.saveTitle(id)
      .then(() => {
        toast(id ? "Titre enregistré." : "Titre retiré.");
        if (app() && typeof app().refreshKeepScroll === "function") app().refreshKeepScroll();
      })
      .catch((error) => toast(error.message || "Impossible de changer de titre."));
  }

  let questBusy = false;
  function claimQuest(id) {
    if (questBusy || !id || !window.TCGApi || typeof TCGApi.claimQuest !== "function") return;
    questBusy = true;
    const button = document.querySelector('[data-quest-claim="' + id + '"]');
    if (button) button.disabled = true;
    TCGApi.claimQuest(id)
      .then((data) => {
        questBusy = false;
        toast("+" + data.reward + " tix récupérés !");
        if (app() && typeof app().refreshKeepScroll === "function") app().refreshKeepScroll();
        else if (app() && typeof app().refresh === "function") app().refresh();
      })
      .catch((error) => {
        questBusy = false;
        if (error.data && error.data.user && window.TCGApi) TCGApi.setUser(error.data.user);
        toast(error.message || "Impossible de récupérer la récompense.");
        if (app() && typeof app().refreshKeepScroll === "function") app().refreshKeepScroll();
      });
  }

  function accountView() {
    const current = user();
    if (!current) return "";
    const allCards = visibleCards();
    const totalCards = allCards.length;
    const owned = current.owned.length;
    const played = current.wins + current.losses;
    const ownedSet = new Set(current.owned);
    const seriesIds = [1, 2].concat(current.admin && typeof TCG_SERIES !== "undefined" && TCG_SERIES[3] ? [3] : []);
    const seriesRows = seriesIds.map((num) => {
      const meta = (typeof TCG_SERIES !== "undefined" && TCG_SERIES[num]) || { name: "Série " + num, color: "#2F4BFF" };
      const pool = allCards.filter((card) => (card.series || 1) === num);
      const have = pool.filter((card) => ownedSet.has(card.id)).length;
      return { meta, have, total: pool.length, pct: pool.length ? Math.round((have / pool.length) * 100) : 0 };
    });
    return (
      '<header class="page-head wrap">' +
      '<p class="crumbs"><a href="#/">Accueil</a><span>/</span><span>Compte</span></p>' +
      '<div class="page-head__row"><div><h1>Mon compte</h1><p>Ta collection, tes tix et tes résultats, au même endroit.</p></div>' +
      '<div class="page-head__side">' +
      '<button type="button" class="btn btn--ghost btn--sm" data-theme-toggle aria-pressed="false">' +
      '<svg class="icon theme-toggle__moon" aria-hidden="true"><use href="#i-moon"></use></svg>' +
      '<svg class="icon theme-toggle__sun" aria-hidden="true"><use href="#i-sun"></use></svg>' +
      '<span data-theme-label>Mode sombre</span></button>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-account-logout>' + icon("logout") + " Se déconnecter</button></div></div></header>" +
      '<div class="wrap account">' +
      '<section class="account__card">' +
      '<div class="account__avatar" style="--av:' + (app() ? app().avatarColor(current.name) : "#2F4BFF") + '"><span>' + esc(current.name.slice(0, 1).toUpperCase()) + "</span></div>" +
      '<div class="account__id"><p class="panel__label">Joueur</p><h2>' + esc(current.name) + "</h2>" +
      "<p>Membre depuis le " + memberSince(current.createdAt) + " · compte local</p>" +
      (current.titleName ? '<span class="titlebadge">' + esc(current.titleName) + "</span>" : "") +
      "</div>" +
      '<div class="account__coins">' + tixLogo() + ' <b data-user-coins>' + current.coins + "</b><span>tix</span></div>" +
      "</section>" +
      '<div class="account__stats">' +
      '<div class="stat"><span>Cartes possédées</span><b>' + owned + " / " + totalCards + "</b></div>" +
      '<div class="stat"><span>Boosters ouverts</span><b>' + current.packsOpened + "</b></div>" +
      '<div class="stat"><span>Victoires solo</span><b>' + current.wins + "</b></div>" +
      '<div class="stat"><span>Défaites solo</span><b>' + current.losses + "</b></div>" +
      '<div class="stat"><span>Duels gagnés</span><b>' + current.pvpWins + "</b></div>" +
      '<div class="stat"><span>Duels perdus</span><b>' + current.pvpLosses + "</b></div>" +
      "</div>" +
      '<section class="account__panel account__panel--title">' +
      '<div class="account__panel-head"><div><p class="panel__label">Profil</p><h2>Titre affiché</h2></div>' +
      '<a class="btn btn--ghost btn--sm" href="#/joueur/' + encodeURIComponent(current.name) + '">Voir mon profil</a></div>' +
      '<p class="account__note">' +
      (current.titleName ? "Ton titre apparaît sous ton pseudo, ici et dans le classement." : "Choisis un titre : les autres joueurs le verront dans le classement et sur ton profil.") +
      "</p>" +
      '<div class="titles">' + titlesHTML(current) + "</div>" +
      "</section>" +
      '<section class="account__panel">' +
      '<div class="account__panel-head"><div><p class="panel__label">Progression</p><h2>Collection</h2></div><span class="count">' + owned + " / " + totalCards + "</span></div>" +
      '<div class="progress"><i style="width:' + Math.round((owned / totalCards) * 100) + '%"></i></div>' +
      '<p class="account__note">' + (owned < totalCards ? "Ouvre des boosters pour trouver les " + (totalCards - owned) + " cartes manquantes." : "Tu possèdes toutes les cartes disponibles. Bien joué !") + "</p>" +
      '<ul class="seriesprog">' +
      seriesRows
        .map(
          (row) =>
            '<li><div class="seriesprog__head"><span><i style="background:' + row.meta.color + '"></i>' + esc(row.meta.name) + "</span><b>" + row.have + " / " + row.total + "</b></div>" +
            '<div class="progress"><i style="width:' + row.pct + '%"></i></div></li>'
        )
        .join("") +
      "</ul>" +
      '<div class="account__actions"><a class="btn btn--primary" href="#/boosters">' + icon("box") + " Ouvrir un booster</a>" +
      '<a class="btn btn--ghost" href="#/collection">Voir ma collection</a>' +
      '<a class="btn btn--ghost" href="#/jouer">' + icon("swords") + " Combat</a>" +
      '<a class="btn btn--ghost" href="#/classement">' + icon("trophy") + " Classement</a>" +
      '<a class="btn btn--ghost" href="#/cadeau">' + icon("gift") + " Cadeaux</a>" +
      '<a class="btn btn--ghost" href="#/boutique">' + icon("shop") + " Boutique</a>" +
      (current.admin ? '<a class="btn btn--lime" href="#/admin">' + icon("shield") + " Administration</a>" : "") +
      "</div>" +
      "</section>" +
      '<section class="account__panel account__panel--tips"><p class="panel__label">' + icon("bulb") + " Astuce</p>" +
      '<p>' + (current.boosters > 0
        ? "Tu as " + current.boosters + " booster" + (current.boosters > 1 ? "s" : "") + " prêt" + (current.boosters > 1 ? "s" : "") + ". Ouvre-les depuis l'accueil ou la page Boosters."
        : "Ta réserve se recharge : un booster gratuit arrive chaque heure, six maximum.") +
      " Pense aux quêtes du jour sur l'accueil : jusqu'à 300 tix à récupérer." + "</p>" +
      '<p class="account__played">' + played + " combat" + (played > 1 ? "s" : "") + " solo terminé" + (played > 1 ? "s" : "") + ".</p></section>" +
      "</div>"
    );
  }

  async function logout() {
    if (!window.TCGApi) return;
    await TCGApi.logout();
    toast("Tu es déconnecté. À bientôt !");
    if (app()) app().go("#/");
  }

  /* ---------------- événements ---------------- */

  document.addEventListener("click", (event) => {
    const mode = event.target.closest("[data-auth-mode]");
    if (mode) {
      if (app()) app().setAuthMode(mode.dataset.authMode);
      return;
    }
    const buy = event.target.closest("[data-pack-buy]");
    if (buy) {
      openPack(buy.dataset.packBuy);
      return;
    }
    const buyTix = event.target.closest("[data-buy-pack], [data-bundle-pack]");
    if (buyTix) {
      if (buyTix.disabled) return;
      const isBundle = buyTix.hasAttribute("data-bundle-pack");
      const price = isBundle ? bundleCost() : skipCost();
      if (buyTix.dataset.armed !== "1") {
        buyTix.dataset.armed = "1";
        buyTix.classList.add("is-armed");
        if (!buyTix.dataset.armedHtml) buyTix.dataset.armedHtml = buyTix.innerHTML;
        buyTix.innerHTML = icon("check") + " Confirmer · " + formatTix(price) + " tix";
        if (buyTimer) clearTimeout(buyTimer);
        buyTimer = setTimeout(() => {
          buyTimer = null;
          document.querySelectorAll("[data-buy-pack][data-armed='1'], [data-bundle-pack][data-armed='1']").forEach(resetBuyButton);
        }, 4000);
        return;
      }
      resetBuyButton(buyTix);
      if (isBundle) openBundle(buyTix.dataset.bundlePack || "lobby");
      else buyBooster();
      return;
    }
    const openAll = event.target.closest("[data-open-all-pack]");
    if (openAll) {
      if (openAll.disabled) return;
      openAllReserve(openAll.dataset.openAllPack || "lobby");
      return;
    }
    const questClaim = event.target.closest("[data-quest-claim]");
    if (questClaim) {
      if (questClaim.disabled) return;
      claimQuest(questClaim.dataset.questClaim || "");
      return;
    }
    const skip = event.target.closest("[data-shop-skip]");
    if (skip) {
      if (skip.disabled) return;
      if (skip.dataset.armed !== "1") {
        skip.dataset.armed = "1";
        skip.classList.add("is-armed");
        skip.innerHTML = icon("check") + " Confirmer · " + skipCost() + " tix";
        return;
      }
      buySkipBooster();
      return;
    }
    if (event.target.closest("[data-reveal-all]")) {
      if (reveal) showPackSummary(reveal.pack, reveal.data);
      return;
    }
    if (event.target.closest("[data-close-pack]")) {
      handleClosePack();
      return;
    }
    if (event.target.closest("[data-account-logout]")) {
      logout();
      return;
    }
    const titlePick = event.target.closest("[data-title-pick]");
    if (titlePick) {
      if (titlePick.disabled) return;
      chooseTitle(titlePick.dataset.titlePick || "");
    }
  });

  document.addEventListener("submit", handleAuthSubmit);

  document.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-send-form]");
    if (!form) return;
    event.preventDefault();
    sendTix(form);
  });

  document.addEventListener("click", (event) => {
    const dialog = getPackDialog();
    if (dialog && dialog.open && event.target === dialog) handleClosePack();
  });

  document.addEventListener("keydown", (event) => {
    const dialog = getPackDialog();
    if (!dialog || !dialog.open) return;
    if (event.key !== "Escape") return;
    event.preventDefault();
    if (packBusy) return;
    handleClosePack();
  });

  document.addEventListener("DOMContentLoaded", getPackDialog);

  window.TCGAccount = {
    authView: authView,
    boostersView: boostersView,
    shopView: shopView,
    accountView: accountView,
    openPack: openPack,
    closePack: closePack
  };
})();
