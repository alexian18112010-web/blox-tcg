/* Blox TCG — administration réservée aux administrateurs. */

(function () {
  "use strict";

  let busy = false;
  let granting = false;
  let managing = false;
  let deductArmed = false;
  let deductTimer = null;
  let banArmed = false;
  let banTimer = null;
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

  function logWhen(value) {
    const date = new Date(num(value));
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  /* Une ligne du journal des actions administrateur. */
  function logLine(entry) {
    const by = "<b>" + esc(entry.by || "admin") + "</b>";
    const target = "<b>" + esc(entry.target || "?") + "</b>";
    const tix = num(entry.tix);
    const boosters = num(entry.boosters);
    let ico = "shield";
    let cls = "";
    let text = "";
    switch (entry.action) {
      case "grant":
        ico = "gift";
        cls = "grant";
        text = by + " a donné " + esc(amountsLabel(tix, boosters)) + " à " + target;
        break;
      case "grant-all": {
        ico = "users";
        cls = "grant";
        const n = num(entry.count);
        text = by + " a donné " + esc(amountsLabel(tix, boosters)) + " à tous les joueurs (" + n + " compte" + (n > 1 ? "s" : "") + ")";
        break;
      }
      case "deduct": {
        ico = "down";
        cls = "deduct";
        const asked = amountsLabel(num(entry.askedTix), num(entry.askedBoosters));
        const removed = amountsLabel(tix, boosters);
        if (!removed) text = by + " a essayé de retirer " + esc(asked) + " à " + target + " (solde vide)";
        else if (asked && asked !== removed) text = by + " a retiré " + esc(removed) + " à " + target + " (demandé : " + esc(asked) + ")";
        else text = by + " a retiré " + esc(removed) + " à " + target;
        break;
      }
      case "ban":
        ico = "lock";
        cls = "ban";
        text = by + " a banni " + target;
        break;
      case "unban":
        ico = "check";
        cls = "unban";
        text = by + " a débanni " + target;
        break;
      case "maintenance":
        ico = "shield";
        cls = "maintenance";
        text = by + (entry.on ? " a activé la maintenance" : " a désactivé la maintenance");
        break;
      case "export":
        ico = "arrow";
        cls = "export";
        text = by + " a exporté les comptes (JSON)";
        break;
      default:
        text = by + " · " + esc(entry.action || "action inconnue");
    }
    const note = entry.message ? '<span class="admin__log-note">« ' + esc(entry.message) + " »</span>" : "";
    const when = logWhen(entry.at);
    return (
      '<li class="admin__log-row">' +
      '<span class="admin__log-ico' + (cls ? " admin__log-ico--" + cls : "") + '">' + icon(ico) + "</span>" +
      '<div class="admin__log-body"><p>' + text + "</p>" + note +
      (when ? "<small>" + esc(when) + "</small>" : "") +
      "</div></li>"
    );
  }

  function logHTML(entries) {
    if (!Array.isArray(entries) || !entries.length) {
      return '<p class="admin__log-empty">Aucune action enregistrée pour le moment. Les dons, retraits, bannissements, maintenances et exports apparaîtront ici.</p>';
    }
    return '<ul class="admin__log-list">' + entries.map(logLine).join("") + "</ul>";
  }

  function rowsHTML(users, maxBoosters) {
    return users
      .map((row) => {
        const me = current() && String(current().name).toLowerCase() === String(row.name).toLowerCase();
        const banned = !!row.banned;
        const adminRow = !!row.admin;
        const protectedRow = isProtected(row);
        const rowClass = [me ? "is-me" : "", banned ? "is-banned" : ""].filter(Boolean).join(" ");
        const banMeta = row.bannedBy
          ? " title=\"" + esc("Banni par " + row.bannedBy + (row.bannedAt ? " le " + memberSince(row.bannedAt) : "")) + "\""
          : "";
        return (
          "<tr" + (rowClass ? ' class="' + rowClass + '"' : "") + ">" +
          '<td><span class="rank__who"><span class="rank__av" style="--av:' + color(row.name) + '">' + esc(initial(row.name)) + "</span>" +
          '<span class="admin__who"><b>' + esc(row.name) + "</b>" +
          '<small class="admin__since">' + (row.createdAt ? "depuis le " + memberSince(row.createdAt) : "compte local") + "</small></span>" +
          (me ? '<span class="rank__me">toi</span>' : adminRow ? '<span class="rank__me">admin</span>' : "") +
          (banned ? '<span class="admin__ban"' + banMeta + ">" + icon("lock") + " Banni</span>" : "") +
          (num(row.gifts) ? '<span class="admin__gift" title="Cadeaux en attente">' + icon("gift") + num(row.gifts) + "</span>" : "") +
          "</span></td>" +
          '<td><b class="rank__num">' + num(row.coins) + "</b></td>" +
          '<td><span class="admin__stock"><b>' + num(row.boosters) + "</b><small>" + (Number(row.boosters) > maxBoosters ? "boosters" : "/ " + num(maxBoosters)) + "</small></span></td>" +
          '<td class="admin__wide">' + num(row.cards) + " / " + TCG_SET.total + "</td>" +
          '<td class="admin__wide">' + num(row.wins) + " - " + num(row.losses) + "</td>" +
          "<td>" + num(row.pvpWins) + " - " + num(row.pvpLosses) + "</td>" +
          '<td class="admin__action"><span class="admin__actions">' +
          '<button type="button" class="btn btn--ghost btn--sm" data-admin-pick="' + esc(row.name) + '">' + icon("plus") + " Donner</button>" +
          (protectedRow ? "" : '<button type="button" class="btn btn--ghost btn--sm" data-admin-manage-pick="' + esc(row.name) + '">' + icon("shield") + " Gérer</button>") +
          "</span></td>" +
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
    const logBox = document.querySelector("[data-admin-log]");
    const logCount = document.querySelector("[data-admin-log-count]");
    if (!table) return;
    syncManage();

    const backup = document.querySelector("[data-admin-backup]");
    if (error) {
      table.innerHTML =
        '<div class="empty"><p>' + esc(error) + "</p>" +
        '<button type="button" class="btn btn--ghost btn--sm" data-admin-retry>Réessayer</button></div>';
      if (kpis) kpis.innerHTML = kpi("Joueurs", "—") + kpi("Tix en circulation", "—") + kpi("Duels joués", "—") + kpi("Prêts à jouer", "—");
      if (count) count.textContent = "—";
      if (backup) backup.textContent = "—";
      if (logBox) logBox.innerHTML = '<p class="admin__log-empty">Journal indisponible.</p>';
      if (logCount) logCount.textContent = "—";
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
    if (count) {
      const bannedCount = users.filter((row) => row.banned).length;
      count.textContent =
        users.length +
        " compte" +
        (users.length > 1 ? "s" : "") +
        (bannedCount ? " · " + bannedCount + " banni" + (bannedCount > 1 ? "s" : "") : "");
    }
    if (backup) backup.textContent = backupLabel(data.backups);
    const logEntries = Array.isArray(data.log) ? data.log : [];
    const totalLog = num(data.logCount) || logEntries.length;
    if (logBox) logBox.innerHTML = logHTML(logEntries);
    if (logCount) logCount.textContent = totalLog + " action" + (totalLog > 1 ? "s" : "");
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

  /* Cartes exclusives aux administrateurs : elles sont dans leur collection
     et n'apparaissent ni dans les boosters ni pour les joueurs. */
  function adminCardsHTML() {
    const cards = typeof TCG_ADMIN_CARDS !== "undefined" ? TCG_ADMIN_CARDS : [];
    if (!cards.length) return "";
    return (
      '<section class="admin__panel">' +
      '<div class="admin__panel-head"><div><p class="panel__label">Bonus admin</p><h2>Cartes exclusives</h2></div>' +
      '<span class="count">' + cards.length + " cartes</span></div>" +
      '<p class="admin__maint-txt">' + cards.map((card) => card.name).join(", ") + " : ces cartes ne sortent dans aucun booster. Elles sont ajoutées à la collection de chaque compte administrateur et restent invisibles pour les joueurs." + "</p>" +
      '<a class="btn btn--ghost" href="#/collection">' + icon("cards") + " Voir mes cartes</a>" +
      "</section>"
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
      "<p>Les comptes, les tix, les boosters et les bannissements. Page réservée aux administrateurs.</p></div>" +
      '<span class="count">' + icon("shield") + " Accès admin</span></div></header>" +
      '<div class="wrap admin">' +
      '<div class="admin__kpis" data-admin-kpis>' + kpi("Joueurs", "—") + kpi("Tix en circulation", "—") + kpi("Duels joués", "—") + kpi("Prêts à jouer", "—") + "</div>" +
      adminCardsHTML() +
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
      '<label class="field"><span>Pseudo</span><input name="name" type="text" list="admin-players" placeholder="Pseudo du joueur" autocomplete="off" required></label>' +
      '<label class="field"><span>Tix</span><input name="tix" type="number" min="0" max="100000" step="10" value="100" inputmode="numeric"></label>' +
      '<label class="field"><span>Boosters</span><input name="boosters" type="number" min="0" max="100" value="0" inputmode="numeric"></label>' +
      '<label class="field"><span>Message (optionnel)</span><input name="message" type="text" maxlength="200" placeholder="Un petit mot pour le joueur" autocomplete="off"></label>' +
      '<button type="submit" class="btn btn--primary" data-admin-submit>' + icon("plus") + " Créditer</button>" +
      '<datalist id="admin-players"></datalist>' +
      "</form>" +
      '<p class="admin__msg" data-admin-msg hidden></p>' +
      "</section>" +
      '<section class="admin__panel admin__panel--manage">' +
      '<div class="admin__panel-head"><div><p class="panel__label">Gérer</p><h2>Retirer des tix ou des boosters, bannir</h2></div>' +
      '<span class="count" data-admin-manage-state>Choisis un joueur</span></div>' +
      '<form class="admin__form admin__form--manage" data-admin-manage-form novalidate>' +
      '<label class="field"><span>Pseudo</span><input name="name" type="text" list="admin-players" placeholder="Pseudo du joueur" autocomplete="off" required></label>' +
      '<label class="field"><span>Tix à retirer</span><input name="tix" type="number" min="0" max="100000" step="10" value="0" inputmode="numeric"></label>' +
      '<label class="field"><span>Boosters à retirer</span><input name="boosters" type="number" min="0" max="100" value="0" inputmode="numeric"></label>' +
      '<button type="submit" class="btn btn--danger admin__danger" data-admin-deduct>' + icon("down") + " Retirer</button>" +
      '<button type="button" class="btn btn--ghost admin__danger" data-admin-ban-toggle disabled>' + icon("lock") + " Bannir le compte</button>" +
      "</form>" +
      '<p class="admin__maint-txt admin__manage-hint">Retire des tix ou des boosters au joueur choisi, ou bannis son compte. Un compte banni est déconnecté et ne peut plus se connecter ni jouer.</p>' +
      '<p class="admin__msg" data-admin-manage-msg hidden></p>' +
      "</section>" +
      '<section class="admin__panel">' +
      '<div class="admin__panel-head"><div><p class="panel__label">Joueurs</p><h2>Les comptes</h2></div><span class="count" data-admin-count>—</span></div>' +
      '<div class="admin__tablewrap" data-admin-table><p class="admin__loading">Chargement des comptes…</p></div>' +
      "</section>" +
      '<section class="admin__panel">' +
      '<div class="admin__panel-head"><div><p class="panel__label">Suivi</p><h2>Journal des actions</h2></div>' +
      '<span class="count" data-admin-log-count>—</span></div>' +
      '<p class="admin__maint-txt">Chaque don, retrait, bannissement, passage en maintenance ou export est enregistré ici, avec son auteur et son heure. Seules les 100 dernières actions sont affichées.</p>' +
      '<div data-admin-log><p class="admin__loading">Chargement du journal…</p></div>' +
      "</section>" +
      '<p class="admin__note">' + icon("lock") + " Le serveur vérifie le compte à chaque requête : les autres joueurs reçoivent un refus et les comptes bannis sont bloqués." + "</p>" +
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
    const note = String(form.querySelector('input[name="message"]').value || "").trim().slice(0, 200);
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
    TCGApi.adminGrant(all ? { all: true, tix, boosters, message: note } : { name, tix, boosters, message: note })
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

  function findUser(name) {
    const key = String(name || "").trim().toLowerCase();
    if (!key || !data || !Array.isArray(data.users)) return null;
    return data.users.find((row) => String(row.name).toLowerCase() === key) || null;
  }

  function isSelf(row) {
    const me = current();
    return !!(row && me && String(row.name).toLowerCase() === String(me.name).toLowerCase());
  }

  function isProtected(row) {
    return !!(row && (row.admin || isSelf(row)));
  }

  function amountsLabel(tix, boosters) {
    const parts = [];
    if (tix) parts.push(tix + " tix");
    if (boosters) parts.push(boosters + " booster" + (boosters > 1 ? "s" : ""));
    return parts.join(" et ");
  }

  function setManageMsg(text, tone) {
    const box = document.querySelector("[data-admin-manage-msg]");
    if (!box) return;
    box.textContent = text || "";
    box.hidden = !text;
    box.dataset.tone = tone || "";
  }

  function manageParts() {
    const form = document.querySelector("[data-admin-manage-form]");
    if (!form) return null;
    const name = String(form.querySelector('input[name="name"]').value || "").trim();
    const row = findUser(name);
    const tix = Math.max(0, Math.trunc(Number(form.querySelector('input[name="tix"]').value) || 0));
    const boosters = Math.max(0, Math.trunc(Number(form.querySelector('input[name="boosters"]').value) || 0));
    return { form, name, row, tix, boosters };
  }

  function syncManage() {
    const parts = manageParts();
    if (!parts) return;
    const { form, name, row } = parts;
    const state = document.querySelector("[data-admin-manage-state]");
    if (state) {
      if (!name) state.textContent = "Choisis un joueur";
      else if (!row) state.textContent = "Joueur introuvable";
      else state.textContent = num(row.coins) + " tix · " + num(row.boosters) + " boosters" + (row.banned ? " · Banni" : "");
    }
    const btn = form.querySelector("[data-admin-ban-toggle]");
    if (!btn) return;
    if (!row) {
      btn.disabled = true;
      btn.className = "btn btn--ghost admin__danger";
      btn.innerHTML = icon("lock") + " Bannir le compte";
    } else if (isProtected(row)) {
      btn.disabled = true;
      btn.className = "btn btn--ghost admin__danger";
      btn.innerHTML = icon("shield") + " Compte admin protégé";
    } else if (row.banned) {
      btn.disabled = false;
      btn.className = "btn btn--lime admin__danger";
      btn.innerHTML = icon("check") + " Débannir le compte";
    } else {
      btn.disabled = false;
      btn.className = "btn btn--danger admin__danger";
      btn.innerHTML = icon("lock") + " Bannir le compte";
    }
    btn.classList.remove("is-armed");
  }

  function resetArms() {
    clearTimeout(deductTimer);
    clearTimeout(banTimer);
    deductArmed = false;
    banArmed = false;
    const deductBtn = document.querySelector("[data-admin-deduct]");
    if (deductBtn) {
      deductBtn.classList.remove("is-armed");
      deductBtn.innerHTML = icon("down") + " Retirer";
    }
    syncManage();
  }

  function deductFromManage() {
    if (managing) return;
    const parts = manageParts();
    if (!parts) return;
    const { form, name, row, tix, boosters } = parts;
    if (!name) {
      setManageMsg("Choisis un joueur.", "error");
      return;
    }
    if (!row) {
      setManageMsg("Joueur introuvable.", "error");
      return;
    }
    if (!tix && !boosters) {
      setManageMsg("Indique des tix ou des boosters à retirer.", "error");
      return;
    }
    if (tix > 100000) {
      setManageMsg("Maximum 100 000 tix retirés par action.", "error");
      return;
    }
    if (boosters > 100) {
      setManageMsg("Maximum 100 boosters retirés par action.", "error");
      return;
    }
    const deductBtn = form.querySelector("[data-admin-deduct]");
    const banBtn = form.querySelector("[data-admin-ban-toggle]");
    if (!deductArmed) {
      deductArmed = true;
      if (deductBtn) {
        deductBtn.classList.add("is-armed");
        deductBtn.innerHTML = icon("check") + " Confirmer le retrait";
      }
      setManageMsg("Clique encore sur « Confirmer le retrait » pour enlever " + amountsLabel(tix, boosters) + " à " + row.name + ".", "warn");
      clearTimeout(deductTimer);
      deductTimer = setTimeout(() => {
        if (!deductArmed) return;
        deductArmed = false;
        if (deductBtn) {
          deductBtn.classList.remove("is-armed");
          deductBtn.innerHTML = icon("down") + " Retirer";
        }
      }, 5000);
      return;
    }
    clearTimeout(deductTimer);
    deductArmed = false;
    managing = true;
    if (deductBtn) deductBtn.disabled = true;
    if (banBtn) banBtn.disabled = true;
    TCGApi.adminAccount({ action: "deduct", name: row.name, tix, boosters })
      .then((result) => {
        const removed = result.removed || { tix: 0, boosters: 0 };
        const actual = amountsLabel(removed.tix, removed.boosters) || "rien (solde déjà vide)";
        const user = result.user || row;
        setManageMsg(
          "Retiré à " + user.name + " : " + actual + ". Nouveau solde : " + num(user.coins) + " tix et " + num(user.boosters) + " boosters.",
          "ok"
        );
        toast("Retiré à " + user.name + " : " + actual + ".");
        form.querySelector('input[name="tix"]').value = "0";
        form.querySelector('input[name="boosters"]').value = "0";
        if (current() && String(current().name).toLowerCase() === String(user.name).toLowerCase()) TCGApi.refreshUser().catch(() => {});
        load();
      })
      .catch((err) => setManageMsg(err.message || "Impossible de retirer les tix ou les boosters.", "error"))
      .then(() => {
        managing = false;
        if (deductBtn) {
          deductBtn.disabled = false;
          deductBtn.classList.remove("is-armed");
          deductBtn.innerHTML = icon("down") + " Retirer";
        }
        if (banBtn) banBtn.disabled = false;
        syncManage();
      });
  }

  function toggleBan() {
    if (managing) return;
    const parts = manageParts();
    if (!parts) return;
    const { form, name, row } = parts;
    if (!name) {
      setManageMsg("Choisis un joueur.", "error");
      return;
    }
    if (!row) {
      setManageMsg("Joueur introuvable.", "error");
      return;
    }
    if (isSelf(row)) {
      setManageMsg("Impossible de bannir le compte administrateur.", "error");
      return;
    }
    const btn = form.querySelector("[data-admin-ban-toggle]");
    const deductBtn = form.querySelector("[data-admin-deduct]");
    if (!row.banned && !banArmed) {
      banArmed = true;
      if (btn) {
        btn.classList.add("is-armed");
        btn.innerHTML = icon("lock") + " Confirmer le bannissement";
      }
      setManageMsg("Clique encore sur le bouton pour bannir " + row.name + ". Son compte sera déconnecté et il ne pourra plus se connecter ni jouer.", "warn");
      clearTimeout(banTimer);
      banTimer = setTimeout(() => {
        if (!banArmed) return;
        banArmed = false;
        syncManage();
      }, 5000);
      return;
    }
    clearTimeout(banTimer);
    banArmed = false;
    managing = true;
    if (btn) btn.disabled = true;
    if (deductBtn) deductBtn.disabled = true;
    const action = row.banned ? "unban" : "ban";
    TCGApi.adminAccount({ action, name: row.name })
      .then((result) => {
        const user = result.user || row;
        if (user.banned) {
          setManageMsg(user.name + " est banni. Son compte est déconnecté et ne peut plus se connecter.", "ok");
          toast(user.name + " est banni.");
        } else {
          setManageMsg(user.name + " est débanni. Il peut se reconnecter et jouer.", "ok");
          toast(user.name + " est débanni.");
        }
        load();
      })
      .catch((err) => setManageMsg(err.message || "Impossible de changer le bannissement.", "error"))
      .then(() => {
        managing = false;
        if (btn) btn.disabled = false;
        if (deductBtn) deductBtn.disabled = false;
        syncManage();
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
        load();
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
    const manageForm = event.target.closest("[data-admin-manage-form]");
    if (manageForm) {
      event.preventDefault();
      deductFromManage();
      return;
    }
    const form = event.target.closest("[data-admin-form]");
    if (!form) return;
    event.preventDefault();
    grant(form);
  });

  document.addEventListener("input", (event) => {
    if (!event.target.closest("[data-admin-manage-form]")) return;
    resetArms();
    setManageMsg("", "");
  });

  document.addEventListener("change", (event) => {
    if (event.target.closest("[data-admin-manage-form]")) {
      resetArms();
      setManageMsg("", "");
      return;
    }
    const toggle = event.target.closest("[data-admin-all]");
    if (!toggle) return;
    const form = document.querySelector("[data-admin-form]");
    if (!form) return;
    const input = form.querySelector('input[name="name"]');
    input.disabled = toggle.checked;
    input.placeholder = toggle.checked ? "Tous les comptes" : "Pseudo du joueur";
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
    const banToggle = event.target.closest("[data-admin-ban-toggle]");
    if (banToggle) {
      if (banToggle.disabled) return;
      toggleBan();
      return;
    }
    const managePick = event.target.closest("[data-admin-manage-pick]");
    if (managePick) {
      const manageForm = document.querySelector("[data-admin-manage-form]");
      if (!manageForm) return;
      resetArms();
      setManageMsg("", "");
      manageForm.querySelector('input[name="name"]').value = managePick.dataset.adminManagePick;
      syncManage();
      if (typeof manageForm.scrollIntoView === "function") manageForm.scrollIntoView({ block: "center", behavior: "smooth" });
      const tixField = manageForm.querySelector('input[name="tix"]');
      if (tixField) {
        tixField.focus({ preventScroll: true });
        tixField.select();
      }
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
      nameInput.placeholder = "Pseudo du joueur";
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
