/* Blox TCG — administration réservée à kaboubois. */

(function () {
  "use strict";

  let busy = false;
  let granting = false;
  let maintBusy = false;
  let exporting = false;
  let data = null;
  let error = "";

  function icon(name) {
    return window.TCGUI ? TCGUI.icon(name) : "";
  }

  function app() {
    return window.TCGApp || null;
  }

  function current() {
    return window.TCGApi ? TCGApi.state.user : null;
  }

  function allowed() {
    const account = current();
    return !!(account && account.admin);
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

  function color(name) {
    const api = app();
    if (api && typeof api.avatarColor === "function") return api.avatarColor(name);
    return "#2F4BFF";
  }

  function initial(name) {
    return String(name || "?").slice(0, 1).toUpperCase();
  }

  function memberSince(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
  }

  function toast(message) {
    const api = app();
    if (api && typeof api.toast === "function") api.toast(message);
  }

  function message(text, tone) {
    const box = document.querySelector("[data-admin-msg]");
    if (!box) return;
    box.textContent = text || "";
    box.hidden = !text;
    box.dataset.tone = tone || "";
  }

  function kpi(label, value) {
    return '<div class="stat"><span>' + label + "</span><b>" + value + "</b></div>";
  }

  function backupLabel(info) {
    const count = info ? num(info.count) : 0;
    const lastAt = info ? num(info.lastAt) : 0;
    if (!count) return "Aucune sauvegarde";
    const when = lastAt ? new Date(lastAt).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";
    return count + " sauvegarde" + (count > 1 ? "s" : "") + (when ? " · dernière " + when : "");
  }

  function rowsHTML(users, maxBoosters) {
    return users
      .map((row) => {
        const me = current() && String(current().name).toLowerCase() === String(row.name).toLowerCase();
        return (
          "<tr" + (me ? ' class="is-me"' : "") + ">" +
          '<td><span class="rank__who"><span class="rank__av" style="--av:' + color(row.name) + '">' + esc(initial(row.name)) + "</span>" +
          '<span class="admin__who"><b data-no-i18n>' + esc(row.name) + "</b>" +
          '<small class="admin__since">' + (row.createdAt ? "depuis le " + memberSince(row.createdAt) : "compte local") + "</small></span>" +
          (me ? '<span class="rank__me">toi</span>' : "") +
          (num(row.gifts) ? '<span class="admin__gift" title="Cadeaux en attente">' + icon("gift") + num(row.gifts) + "</span>" : "") +
          "</span></td>" +
          '<td><b class="rank__num">' + num(row.coins) + "</b></td>" +
          '<td><span class="admin__stock"><b>' + num(row.boosters) + "</b><small>" + (Number(row.boosters) > maxBoosters ? "boosters" : "/ " + num(maxBoosters)) + "</small></span></td>" +
          '<td class="admin__wide">' + num(row.cards) + " / " + TCG_SET.total + "</td>" +
          '<td class="admin__wide">' + num(row.wins) + " - " + num(row.losses) + "</td>" +
          "<td>" + num(row.pvpWins) + " - " + num(row.pvpLosses) + "</td>" +
          '<td class="admin__action"><button type="button" class="btn btn--ghost btn--sm" data-admin-pick="' + esc(row.name) + '">' + icon("plus") + " Donner</button></td>" +
          "</tr>"
        );
      })
      .join("");
  }

  function paint() {
    const table = document.querySelector("[data-admin-table]");
    const kpis = document.querySelector("[data-admin-kpis]");
    const count = document.querySelector("[data-admin-count]");
    const list = document.querySelector("#admin-players");
    if (!table) return;

    const backup = document.querySelector("[data-admin-backup]");
    if (error) {
      table.innerHTML =
        '<div class="empty"><p>' + esc(error) + "</p>" +
        '<button type="button" class="btn btn--ghost btn--sm" data-admin-retry>Réessayer</button></div>';
      if (kpis) kpis.innerHTML = kpi("Joueurs", "—") + kpi("Tix en circulation", "—") + kpi("Duels joués", "—") + kpi("Prêts à jouer", "—");
      if (count) count.textContent = "—";
      if (backup) backup.textContent = "—";
      return;
    }

    if (!data) {
      table.innerHTML = '<p class="admin__loading">Chargement des comptes…</p>';
      return;
    }

    const users = data.users || [];
    const totals = data.totals || {};
    if (kpis) {
      kpis.innerHTML =
        kpi("Joueurs", num(totals.players)) +
        kpi("Tix en circulation", num(totals.coins)) +
        kpi("Duels joués", num(totals.pvpWins) + num(totals.pvpLosses)) +
        kpi("Prêts à jouer", num(data.online));
    }
    if (count) count.textContent = users.length + " compte" + (users.length > 1 ? "s" : "");
    if (backup) backup.textContent = backupLabel(data.backups);
    if (list) list.innerHTML = users.map((row) => '<option value="' + esc(row.name) + '"></option>').join("");
    if (!users.length) {
      table.innerHTML = '<p class="admin__loading">Aucun compte.</p>';
      return;
    }
    table.innerHTML =
      '<table class="admin__table"><thead><tr>' +
      "<th>Joueur</th><th>Tix</th><th>Boosters</th><th class=\"admin__wide\">Cartes</th><th class=\"admin__wide\">Solo</th><th>Duels</th><th></th>" +
      "</tr></thead><tbody>" + rowsHTML(users, num(totals.maxBoosters) || 6) + "</tbody></table>";
  }

  function load() {
    if (busy || !allowed()) return;
    busy = true;
    error = "";
    TCGApi.adminOverview()
      .then((result) => {
        busy = false;
        data = result;
        paint();
      })
      .catch((err) => {
        busy = false;
        data = null;
        error = err.message || "Impossible de charger les comptes.";
        paint();
      });
  }

  function denialHTML() {
    return (
      '<div class="wrap admin-gate">' +
      '<section class="admin__denied">' +
      '<span class="admin__denied-ico">' + icon("lock") + "</span>" +
      "<h1>Accès réservé</h1>" +
      "<p>Cette page est privée. Seul l'administrateur du jeu peut l'ouvrir.</p>" +
      '<a class="btn btn--ghost" href="#/">Retour à l\'accueil</a>' +
      "</section></div>"
    );
  }

  function view() {
    if (!current()) {
      return (
        '<div class="wrap admin-gate"><section class="admin__denied">' +
        '<span class="admin__denied-ico">' + icon("lock") + "</span>" +
        "<h1>Connexion requise</h1><p>Connecte-toi pour ouvrir cette page.</p>" +
        '<a class="btn btn--primary" href="#/connexion">Se connecter</a>' +
        "</section></div>"
      );
    }
    if (!allowed()) return denialHTML();
    const site = (window.TCGApi && TCGApi.state.site) || {};
    const maint = !!site.maintenance;

    return (
      '<header class="page-head wrap">' +
      '<p class="crumbs"><a href="#/">Accueil</a><span>/</span><span>Administration</span></p>' +
      '<div class="page-head__row"><div><h1>Administration</h1>' +
      "<p>Les comptes, les tix et les boosters. Page réservée à kaboubois.</p></div>" +
      '<span class="count">' + icon("shield") + " Accès admin</span></div></header>" +
      '<div class="wrap admin">' +
      '<div class="admin__kpis" data-admin-kpis>' + kpi("Joueurs", "—") + kpi("Tix en circulation", "—") + kpi("Duels joués", "—") + kpi("Prêts à jouer", "—") + "</div>" +
      '<section class="admin__panel admin__panel--maint' + (maint ? " is-on" : "") + '">' +
      '<div class="admin__panel-head"><div><p class="panel__label">Site</p><h2>Mode maintenance</h2></div>' +
      '<span class="count" data-admin-maint-state>' + (maint ? "Maintenance active" : "Site ouvert") + "</span></div>" +
      '<p class="admin__maint-txt">' +
      (maint
        ? "Le site est fermé aux joueurs : ils voient une page de maintenance et ne peuvent plus jouer. Toi, tu gardes accès au site et au bouton ci-dessous."
        : "Ferme le site aux joueurs le temps de faire des changements. Toi, tu gardes accès au site.") +
      "</p>" +
      '<button type="button" class="btn ' + (maint ? "btn--primary" : "btn--ghost") + '" data-admin-maintenance="' + (maint ? "off" : "on") + '">' +
      icon(maint ? "check" : "lock") + " " + (maint ? "Désactiver la maintenance" : "Activer la maintenance") + "</button>" +
      "</section>" +
      '<section class="admin__panel">' +
      '<div class="admin__panel-head"><div><p class="panel__label">Données</p><h2>Sauvegardes et export</h2></div>' +
      '<span class="count" data-admin-backup>—</span></div>' +
      '<p class="admin__maint-txt">Le serveur enregistre une copie de secours des comptes toutes les heures (72 gardées) et à chaque redémarrage. Tu peux aussi télécharger un fichier JSON complet.</p>' +
      '<button type="button" class="btn btn--ghost" data-admin-export>' + icon("arrow") + " Exporter les comptes (JSON)</button>" +
      "</section>" +
      '<section class="admin__panel">' +
      '<div class="admin__panel-head"><div><p class="panel__label">Créditer</p><h2>Donner des tix ou des boosters</h2></div>' +
      '<label class="admin__all"><input type="checkbox" data-admin-all> Tous les joueurs</label></div>' +
      '<form class="admin__form" data-admin-form>' +
      '<label class="field"><span>Pseudo</span><input name="name" type="text" list="admin-players" placeholder="kaboubois" autocomplete="off" required></label>' +
      '<label class="field"><span>Tix</span><input name="tix" type="number" min="0" max="100000" step="10" value="100" inputmode="numeric"></label>' +
      '<label class="field"><span>Boosters</span><input name="boosters" type="number" min="0" max="100" value="0" inputmode="numeric"></label>' +
      '<label class="field"><span>Message (optionnel)</span><input name="message" type="text" maxlength="200" placeholder="Un petit mot pour le joueur" autocomplete="off"></label>' +
      '<button type="submit" class="btn btn--primary" data-admin-submit>' + icon("plus") + " Créditer</button>" +
      '<datalist id="admin-players"></datalist>' +
      "</form>" +
      '<p class="admin__msg" data-admin-msg hidden></p>' +
      "</section>" +
      '<section class="admin__panel">' +
      '<div class="admin__panel-head"><div><p class="panel__label">Joueurs</p><h2>Les comptes</h2></div><span class="count" data-admin-count>—</span></div>' +
      '<div class="admin__tablewrap" data-admin-table><p class="admin__loading">Chargement des comptes…</p></div>' +
      "</section>" +
      '<p class="admin__note">' + icon("lock") + " Le serveur vérifie le compte à chaque requête : les autres joueurs reçoivent un refus.</p>" +
      "</div>"
    );
  }

  function grant(form) {
    if (granting) return;
    const toggle = document.querySelector("[data-admin-all]");
    const all = !!(toggle && toggle.checked);
    const name = String(form.querySelector('input[name="name"]').value || "").trim();
    const tix = Math.max(0, Math.trunc(Number(form.querySelector('input[name="tix"]').value) || 0));
    const boosters = Math.max(0, Math.trunc(Number(form.querySelector('input[name="boosters"]').value) || 0));
    const message = String(form.querySelector('input[name="message"]').value || "").trim().slice(0, 200);
    if (!all && !name) {
      message("Choisis un joueur.", "error");
      return;
    }
    if (!tix && !boosters) {
      message("Indique des tix ou des boosters.", "error");
      return;
    }
    granting = true;
    const button = form.querySelector("[data-admin-submit]");
    if (button) button.disabled = true;
    TCGApi.adminGrant(all ? { all: true, tix, boosters, message } : { name, tix, boosters, message })
      .then((result) => {
        const parts = [];
        if (tix) parts.push("+" + tix + " tix");
        if (boosters) parts.push("+" + boosters + " booster" + (boosters > 1 ? "s" : ""));
        const amount = parts.length ? parts.join(" et ") : "rien";
        if (result.all) {
          const count = Number(result.count) || 0;
          message("Cadeau envoyé à " + count + " joueur" + (count > 1 ? "s" : "") + " : " + amount + ".", "ok");
          toast("Cadeaux envoyés à " + count + " joueur" + (count > 1 ? "s" : "") + ".");
          TCGApi.refreshUser().catch(() => {});
          load();
          return;
        }
        const row = result.user;
        message("Cadeau envoyé à " + row.name + " : " + amount + ". Il l'ouvrira dans Cadeaux.", "ok");
        toast("Cadeau envoyé à " + row.name + ".");
        TCGApi.refreshUser().catch(() => {});
        load();
      })
      .catch((err) => message(err.message || "Impossible de créditer.", "error"))
      .then(() => {
        granting = false;
        if (button) button.disabled = false;
      });
  }

  function setMaintenance(on) {
    if (maintBusy || !allowed()) return;
    maintBusy = true;
    const button = document.querySelector("[data-admin-maintenance]");
    if (button) button.disabled = true;
    TCGApi.setMaintenance(on)
      .then(() => {
        maintBusy = false;
        toast(on ? "Maintenance activée : le site est fermé aux joueurs." : "Maintenance désactivée : le site est ouvert.");
        if (app() && typeof app().refreshKeepScroll === "function") app().refreshKeepScroll();
        else if (app() && typeof app().refresh === "function") app().refresh();
      })
      .catch((err) => {
        maintBusy = false;
        if (button) button.disabled = false;
        toast(err.message || "Impossible de changer la maintenance.");
      });
  }

  function exportData() {
    if (exporting || !allowed()) return;
    const api = window.TCGApi;
    const token = (api && api.state && api.state.token) || "";
    if (!token) {
      message("Reconnecte-toi pour exporter les comptes.", "error");
      return;
    }
    exporting = true;
    const button = document.querySelector("[data-admin-export]");
    if (button) button.disabled = true;
    fetch("/api/admin/export", { headers: { authorization: "Bearer " + token } })
      .then(async (response) => {
        if (!response.ok) {
          let text = "Export impossible.";
          try {
            const body = await response.json();
            if (body && body.error) text = body.error;
          } catch (error) {
            /* réponse illisible */
          }
          throw new Error(text);
        }
        const blob = await response.blob();
        const stamp = new Date().toISOString().slice(0, 10);
        const filename = "blox-tcg-comptes-" + stamp + ".json";
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        message("Export téléchargé : " + filename + ". Garde ce fichier privé (il contient les comptes et les mots de passe chiffrés).", "ok");
        toast("Export téléchargé.");
      })
      .catch((err) => {
        message(err.message || "Export impossible.", "error");
        toast(err.message || "Export impossible.");
      })
      .then(() => {
        exporting = false;
        if (button) button.disabled = false;
      });
  }

  function mount() {
    if (!allowed()) return;
    paint();
    load();
  }

  document.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-admin-form]");
    if (!form) return;
    event.preventDefault();
    grant(form);
  });

  document.addEventListener("change", (event) => {
    const toggle = event.target.closest("[data-admin-all]");
    if (!toggle) return;
    const form = document.querySelector("[data-admin-form]");
    if (!form) return;
    const input = form.querySelector('input[name="name"]');
    input.disabled = toggle.checked;
    input.placeholder = toggle.checked ? "Tous les comptes" : "kaboubois";
    if (toggle.checked) input.value = "";
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-admin-export]")) {
      exportData();
      return;
    }
    const maint = event.target.closest("[data-admin-maintenance]");
    if (maint) {
      if (maint.disabled) return;
      setMaintenance(maint.dataset.adminMaintenance === "on");
      return;
    }
    if (event.target.closest("[data-admin-retry]")) {
      load();
      return;
    }
    const pick = event.target.closest("[data-admin-pick]");
    if (!pick) return;
    const form = document.querySelector("[data-admin-form]");
    if (!form) return;
    const toggle = document.querySelector("[data-admin-all]");
    if (toggle && toggle.checked) {
      toggle.checked = false;
      const nameInput = form.querySelector('input[name="name"]');
      nameInput.disabled = false;
      nameInput.placeholder = "kaboubois";
    }
    form.querySelector('input[name="name"]').value = pick.dataset.adminPick;
    const tixField = form.querySelector('input[name="tix"]');
    tixField.focus();
    tixField.select();
  });

  window.TCGAdmin = {
    view: view,
    mount: mount
  };
})();
