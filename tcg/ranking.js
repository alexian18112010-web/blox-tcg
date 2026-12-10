/* Blox TCG — classement des joueurs. */

(function () {
  "use strict";

  let busy = false;
  let data = null;
  let error = "";

  function icon(name) {
    return window.TCGUI ? TCGUI.icon(name) : "";
  }

  function app() {
    return window.TCGApp || null;
  }

  function user() {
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

  function color(name) {
    const api = app();
    if (api && typeof api.avatarColor === "function") return api.avatarColor(name);
    return "#2F4BFF";
  }

  function initial(name) {
    return String(name || "?").slice(0, 1).toUpperCase();
  }

  function isMe(name) {
    const current = user();
    return !!current && String(current.name).toLowerCase() === String(name).toLowerCase();
  }

  function kpi(label, value) {
    return '<div class="stat"><span>' + label + "</span><b>" + value + "</b></div>";
  }

  function podiumHTML(list) {
    if (list.length < 3) return "";
    const order = [list[1], list[0], list[2]];
    const places = [2, 1, 3];
    return (
      '<section class="rank__podium" aria-label="Podium">' +
      order
        .map((entry, index) => {
          const place = places[index];
          const wins = num(entry.pvpWins);
          return (
            '<article class="rank__pod rank__pod--' + place + '">' +
            '<span class="rank__medal">' + place + "</span>" +
            '<span class="rank__av" style="--av:' + color(entry.name) + '">' + esc(initial(entry.name)) + "</span>" +
            "<b>" + esc(entry.name) + "</b>" +
            '<span class="rank__podscore">' + wins + " duel" + (wins > 1 ? "s" : "") + " gagné" + (wins > 1 ? "s" : "") + "</span>" +
            "</article>"
          );
        })
        .join("") +
      "</section>"
    );
  }

  function rowsHTML(list) {
    return list
      .map((entry, index) => {
        const me = isMe(entry.name);
        const pvpLosses = num(entry.pvpLosses);
        const losses = num(entry.losses);
        return (
          "<tr" + (me ? ' class="is-me"' : "") + ">" +
          '<td class="rank__pos"><span class="rank__n">' + (index + 1) + "</span></td>" +
          '<td><span class="rank__who"><span class="rank__av" style="--av:' + color(entry.name) + '">' + esc(initial(entry.name)) + "</span><b class=\"rank__name\">" + esc(entry.name) + "</b>" + (me ? '<span class="rank__me">toi</span>' : "") + "</span></td>" +
          '<td><b class="rank__num">' + num(entry.pvpWins) + '</b><small class="rank__small">' + pvpLosses + " perdu" + (pvpLosses > 1 ? "s" : "") + "</small></td>" +
          '<td><b class="rank__num">' + num(entry.wins) + '</b><small class="rank__small">' + losses + " défaite" + (losses > 1 ? "s" : "") + "</small></td>" +
          '<td class="rank__wide">' + num(entry.cards) + " / " + TCG_SET.total + "</td>" +
          '<td class="rank__wide">' + num(entry.coins) + "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  function tableHTML(list) {
    return (
      '<div class="rank__tablewrap"><table class="rank__table">' +
      '<thead><tr><th class="rank__pos">#</th><th>Joueur</th><th>Duels</th><th>Solo</th><th class="rank__wide">Cartes</th><th class="rank__wide">Tix</th></tr></thead>' +
      "<tbody>" + rowsHTML(list) + "</tbody></table></div>"
    );
  }

  function bodyHTML() {
    if (error) {
      return (
        '<div class="empty"><p>' + esc(error) + "</p>" +
        '<button type="button" class="btn btn--ghost btn--sm" data-rank-retry>Réessayer</button></div>'
      );
    }
    if (!data) return '<p class="rank__loading">Chargement du classement…</p>';
    const list = data.top || [];
    if (!list.length) {
      return (
        '<div class="empty"><p>Personne au classement pour le moment.</p>' +
        '<a class="btn btn--primary btn--sm" href="#/jouer">' + icon("swords") + " Défier quelqu'un</a></div>"
      );
    }
    return podiumHTML(list) + tableHTML(list);
  }

  function paint() {
    const body = document.querySelector("[data-rank-body]");
    const kpis = document.querySelector("[data-rank-kpis]");
    const count = document.querySelector("[data-rank-count]");
    if (!body) return;

    const list = data && data.top ? data.top : null;
    const players = data ? (typeof data.total === "number" ? data.total : list ? list.length : 0) : null;
    if (kpis) {
      const duels = list ? list.reduce((sum, entry) => sum + num(entry.pvpWins) + num(entry.pvpLosses), 0) : 0;
      const cards = list ? list.reduce((sum, entry) => sum + num(entry.cards), 0) : 0;
      kpis.innerHTML =
        kpi("Joueurs", players == null ? "—" : players) +
        kpi("Duels joués", list ? duels : "—") +
        kpi("Cartes en jeu", list ? cards : "—");
    }
    if (count) {
      count.textContent = players == null ? "Connexion…" : players + " joueur" + (players > 1 ? "s" : "");
    }
    body.innerHTML = bodyHTML();
  }

  function load() {
    if (busy) return;
    if (!window.TCGApi || typeof TCGApi.leaderboardFull !== "function") {
      error = "Le classement est indisponible.";
      paint();
      return;
    }
    busy = true;
    error = "";
    paint();
    TCGApi.leaderboardFull()
      .then((result) => {
        busy = false;
        data = result;
        paint();
      })
      .catch((err) => {
        busy = false;
        data = null;
        error = err.message || "Impossible de charger le classement.";
        paint();
      });
  }

  function view() {
    return (
      '<header class="page-head wrap">' +
      '<p class="crumbs"><a href="#/">Accueil</a><span>/</span><span>Classement</span></p>' +
      '<div class="page-head__row"><div><h1>Classement</h1>' +
      "<p>Les duels gagnés font monter. Les victoires solo départagent les égalités.</p></div>" +
      '<span class="count">' + icon("trophy") + " Série Lobby</span></div></header>" +
      '<div class="wrap rank">' +
      '<div class="rank__kpis" data-rank-kpis>' + kpi("Joueurs", "—") + kpi("Duels joués", "—") + kpi("Cartes en jeu", "—") + "</div>" +
      '<section class="rank__panel">' +
      '<div class="rank__head"><div><p class="panel__label">Classement général</p><h2>Les meilleurs joueurs</h2></div>' +
      '<span class="count" data-rank-count>Connexion…</span></div>' +
      '<div data-rank-body><p class="rank__loading">Chargement du classement…</p></div>' +
      "</section>" +
      '<p class="rank__note">' + icon("bulb") + " Tous les comptes apparaissent. Un duel gagné rapporte 75 tix et fait monter au classement.</p>" +
      "</div>"
    );
  }

  function mount() {
    paint();
    load();
  }

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-rank-retry]")) load();
  });

  window.TCGRanking = {
    view: view,
    mount: mount
  };
})();
