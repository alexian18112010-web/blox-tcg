/* Blox TCG — page Cadeaux : ouvrir les cadeaux de l'admin et envoyer des tix
   à un autre joueur. */

(function () {
  "use strict";

  let busy = false;
  let sending = false;
  let data = null;
  let error = "";

  function icon(name) {
    return window.TCGUI ? TCGUI.icon(name) : "";
  }

  function current() {
    return window.TCGApi ? TCGApi.state.user : null;
  }

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function num(value) {
    return Number(value) || 0;
  }

  function toast(message) {
    if (window.TCGApp && typeof TCGApp.toast === "function") TCGApp.toast(message);
  }

  function dateText(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  }

  function amounts(gift) {
    const parts = [];
    if (num(gift.tix)) parts.push("<b>" + num(gift.tix) + " tix</b>");
    if (num(gift.boosters)) parts.push("<b>" + num(gift.boosters) + " booster" + (num(gift.boosters) > 1 ? "s" : "") + "</b>");
    return parts.length ? parts.join(" + ") : "<b>Rien</b>";
  }

  function giftHTML(gift, index) {
    return (
      '<article class="gift" style="--i:' + index + '" data-gift="' + esc(gift.id) + '">' +
      '<span class="gift__ico">' + icon("gift") + "</span>" +
      '<div class="gift__body">' + amounts(gift) +
      (gift.message ? '<p class="gift__msg" data-no-i18n>' + esc(gift.message) + "</p>" : "") +
      "<small>de " + esc(gift.from || "admin") + (gift.at ? " · " + dateText(gift.at) : "") + "</small></div>" +
      '<button type="button" class="btn btn--primary btn--sm" data-gift-open="' + esc(gift.id) + '">Ouvrir</button>' +
      "</article>"
    );
  }

  function paint() {
    const box = document.querySelector("[data-gifts]");
    if (!box) return;
    if (error) {
      box.innerHTML =
        '<div class="empty"><p>' + esc(error) + "</p>" +
        '<button type="button" class="btn btn--ghost btn--sm" data-gifts-retry>Réessayer</button></div>';
      return;
    }
    if (!data) {
      box.innerHTML = '<p class="gifts__loading">Chargement des cadeaux…</p>';
      return;
    }
    const gifts = data.gifts || [];
    const countEl = document.querySelector("[data-gifts-count]");
    if (countEl) countEl.textContent = gifts.length;
    if (!gifts.length) {
      box.innerHTML =
        '<div class="empty gifts__empty"><span class="gifts__empty-ico">' + icon("gift") + "</span>" +
        "<h2>Aucun cadeau pour l'instant</h2>" +
        "<p>L'admin peut t'envoyer des tix ou des boosters. Ils apparaîtront ici.</p>" +
        '<a class="btn btn--ghost" href="#/">Retour à l\'accueil</a></div>';
      return;
    }
    box.innerHTML =
      '<div class="gifts__bar"><span class="count">' + gifts.length + " cadeau" + (gifts.length > 1 ? "x" : "") + "</span>" +
      (gifts.length > 1 ? '<button type="button" class="btn btn--ghost btn--sm" data-gifts-all>Tout ouvrir</button>' : "") +
      "</div>" +
      gifts.map(giftHTML).join("");
  }

  function load() {
    if (busy || !current()) return;
    busy = true;
    error = "";
    TCGApi.gifts()
      .then((result) => {
        busy = false;
        data = result;
        paint();
      })
      .catch((err) => {
        busy = false;
        data = null;
        error = err.message || "Impossible de charger les cadeaux.";
        paint();
      });
  }

  function grantedText(granted, left) {
    const parts = [];
    if (num(granted.tix)) parts.push("+" + num(granted.tix) + " tix");
    if (num(granted.boosters)) parts.push("+" + num(granted.boosters) + " booster" + (num(granted.boosters) > 1 ? "s" : ""));
    let text = parts.length ? parts.join(" et ") + "." : "Cadeau ouvert.";
    if (num(left)) {
      text += " Réserve pleine : " + num(left) + " booster" + (num(left) > 1 ? "s" : "") + " gardé" + (num(left) > 1 ? "s" : "") + " dans le cadeau.";
    }
    return text;
  }

  function openOne(id) {
    if (busy) return;
    const card = document.querySelector('[data-gift="' + id + '"]');
    if (card) card.classList.add("is-opening");
    busy = true;
    TCGApi.openGift(id)
      .then((result) => {
        const granted = result.granted || {};
        toast(grantedText(granted, result.left));
        setTimeout(() => {
          busy = false;
          data = { gifts: result.gifts || [] };
          paint();
        }, 220);
      })
      .catch((err) => {
        busy = false;
        if (card) card.classList.remove("is-opening");
        toast(err.message || "Impossible d'ouvrir le cadeau.");
      });
  }

  function openAll() {
    if (busy) return;
    busy = true;
    TCGApi.openAllGifts()
      .then((result) => {
        busy = false;
        const granted = result.granted || {};
        toast(grantedText(granted, result.left));
        data = { gifts: result.gifts || [] };
        paint();
      })
      .catch((err) => {
        busy = false;
        toast(err.message || "Impossible d'ouvrir les cadeaux.");
      });
  }

  function sendMsg(text, tone) {
    const box = document.querySelector("[data-send-msg]");
    if (!box) return;
    box.textContent = text || "";
    box.hidden = !text;
    box.dataset.tone = tone || "";
  }

  function paintBalance(user) {
    const el = document.querySelector("[data-send-balance]");
    if (el && user) el.textContent = String(Number(user.coins) || 0);
  }

  function sendTix(form) {
    if (sending) return;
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
    const me = current();
    if (me && amount > (Number(me.coins) || 0)) {
      sendMsg("Tu n'as pas assez de tix.", "error");
      return;
    }
    sending = true;
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    TCGApi.sendTix(name, amount)
      .then((result) => {
        paintBalance(result.user);
        const text = result.sent + " tix envoyés à " + result.to + ".";
        sendMsg(text, "ok");
        toast(text);
        form.reset();
      })
      .catch((err) => sendMsg(err.message || "Impossible d'envoyer les tix.", "error"))
      .then(() => {
        sending = false;
        if (button) button.disabled = false;
      });
  }

  function sendHTML() {
    const user = current();
    const coins = user ? Number(user.coins) || 0 : 0;
    return (
      '<section class="gifts__send">' +
      '<div class="gifts__send-head"><div><h2>Envoyer des tix</h2>' +
      "<p>Envoie des tix à un autre joueur. Le montant part tout de suite de ton solde.</p></div>" +
      '<span class="gifts__balance">Solde : <b data-send-balance>' + coins + "</b> tix</span></div>" +
      '<form class="gifts__sendform" data-send-form>' +
      '<label class="field"><span>Pseudo</span><input name="name" type="text" placeholder="Pseudo du joueur" autocomplete="off" required></label>' +
      '<label class="field"><span>Montant</span><input name="amount" type="number" min="1" step="1" placeholder="100" inputmode="numeric" required></label>' +
      '<button type="submit" class="btn btn--primary">' + icon("arrow") + " Envoyer</button>" +
      "</form>" +
      '<p class="admin__msg" data-send-msg hidden></p>' +
      "</section>"
    );
  }

  function view() {
    return (
      '<header class="page-head wrap">' +
      '<p class="crumbs"><a href="#/">Accueil</a><span>/</span><span>Cadeaux</span></p>' +
      '<div class="page-head__row"><div><h1>Cadeaux</h1>' +
      "<p>Les tix et les boosters envoyés par l'admin. Ouvre-les pour les recevoir.</p></div>" +
      '<span class="count">' + icon("gift") + ' <b data-gifts-count>0</b> à ouvrir</span></div></header>' +
      '<div class="wrap gifts">' +
      sendHTML() +
      '<div class="gifts__list" data-gifts><p class="gifts__loading">Chargement des cadeaux…</p></div>' +
      "</div>"
    );
  }

  function mount() {
    if (!current()) return;
    paintBalance(current());
    paint();
    load();
  }

  document.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-send-form]");
    if (!form) return;
    event.preventDefault();
    sendTix(form);
  });

  document.addEventListener("click", (event) => {
    const one = event.target.closest("[data-gift-open]");
    if (one) {
      openOne(one.dataset.giftOpen);
      return;
    }
    if (event.target.closest("[data-gifts-all]")) {
      openAll();
      return;
    }
    if (event.target.closest("[data-gifts-retry]")) {
      load();
    }
  });

  window.TCGGifts = {
    view: view,
    mount: mount
  };
})();
