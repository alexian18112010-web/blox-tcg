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

  function titleTag(entry) {
    const label = entry && entry.titleName ? String(entry.titleName) : "";
    return label ? '<span class="rank__title">' + esc(label) + "</span>" : "";
  }

  function profileLink(name) {
    return "#/joueur/" + encodeURIComponent(name);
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
          const cards = num(entry.cards);
          return (
            '<article class="rank__pod rank__pod--' + place + '">' +
            '<span class="rank__medal">' + place + "</span>" +
            '<span class="rank__av" style="--av:' + color(entry.name) + '">' + esc(initial(entry.name)) + "</span>" +
            "<b data-no-i18n>" + esc(entry.name) + "</b>" +
            titleTag(entry) +
            '<span class="rank__podscore">' + cards + " / " + TCG_SET.total + " cartes</span>" +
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
        const cardsPct = Math.round((num(entry.cards) / TCG_SET.total) * 100);
        return (
          "<tr" + (me ? ' class="is-me"' : "") + ">" +
          '<td class="rank__pos"><span class="rank__n">' + (index + 1) + "</span></td>" +
          '<td><span class="rank__who"><span class="rank__av" style="--av:' + color(entry.name) + '">' + esc(initial(entry.name)) + "</span>" +
          '<a class="rank__name" data-no-i18n href="' + profileLink(entry.name) + '">' + esc(entry.name) + "</a>" +
          titleTag(entry) + (me ? '<span class="rank__me">toi</span>' : "") + "</span></td>" +
          '<td class="rank__cards"><span class="rank__coll"><b>' + num(entry.cards) + " / " + TCG_SET.total +
          '</b><span class="rank__bar" aria-hidden="true"><i style="width:' + cardsPct + '%"></i></span></span></td>' +
          '<td><b class="rank__num">' + num(entry.pvpWins) + '</b><small class="rank__small">' + pvpLosses + " perdu" + (pvpLosses > 1 ? "s" : "") + "</small></td>" +
          '<td class="rank__wide"><b class="rank__num">' + num(entry.wins) + '</b><small class="rank__small">' + losses + " défaite" + (losses > 1 ? "s" : "") + "</small></td>" +
          "</tr>"
        );
      })
      .join("");
  }

  function tableHTML(list) {
    return (
      '<div class="rank__tablewrap"><table class="rank__table">' +
      '<thead><tr><th class="rank__pos">#</th><th>Joueur</th><th class="rank__cards">Cartes</th><th>Duels</th><th class="rank__wide">Solo</th></tr></thead>' +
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
      "<p>Le nombre de cartes possédées fait monter. Les duels gagnés puis les victoires solo départagent les égalités. L'argent ne compte pas.</p></div>" +
      '<span class="count">' + icon("trophy") + " 2 séries · " + TCG_CARDS.length + " cartes</span></div></header>" +
      '<div class="wrap rank">' +
      '<div class="rank__kpis" data-rank-kpis>' + kpi("Joueurs", "—") + kpi("Duels joués", "—") + kpi("Cartes en jeu", "—") + "</div>" +
      '<section class="rank__panel">' +
      '<div class="rank__head"><div><p class="panel__label">Classement général</p><h2>Les meilleurs joueurs</h2></div>' +
      '<span class="count" data-rank-count>Connexion…</span></div>' +
      '<div data-rank-body><p class="rank__loading">Chargement du classement…</p></div>' +
      "</section>" +
      '<p class="rank__note">' + icon("bulb") + " Tous les comptes apparaissent. Le classement se fait sur le nombre de cartes : les tix ne comptent pas.</p>" +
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

  /* ---------------- profil public ---------------- */

  let profile = null;
  let profileError = "";
  let profileWanted = "";
  let profileBusy = false;

  function since(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "date inconnue";
    return date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  }

  function profileBody() {
    if (profileError) {
      return (
        '<div class="empty"><p>' + esc(profileError) + "</p>" +
        '<a class="btn btn--ghost btn--sm" href="#/classement">Retour au classement</a></div>'
      );
    }
    if (!profile) return '<p class="rank__loading">Chargement du profil…</p>';
    const p = profile;
    const duels = num(p.pvpWins) + num(p.pvpLosses);
    const rate = duels ? Math.round((num(p.pvpWins) / duels) * 100) : 0;
    const solo = num(p.wins) + num(p.losses);
    const team = (p.team || []).map((id) => TCG_BY_ID[id]).filter(Boolean);
    const rarities = Object.keys(TCG_RARITIES)
      .map((key) => ({ key, name: TCG_RARITIES[key].name, color: TCG_RARITIES[key].color, n: num(p.rarities && p.rarities[key]) }))
      .filter((row) => row.n > 0);
    return (
      '<div class="profile__id">' +
      '<span class="profile__av" style="--av:' + color(p.name) + '">' + esc(initial(p.name)) + "</span>" +
      "<div><h2 data-no-i18n>" + esc(p.name) + "</h2>" +
      (p.titleName ? '<span class="titlebadge">' + esc(p.titleName) + "</span>" : '<span class="profile__notitle">Aucun titre choisi</span>') +
      "<p>Rang #" + num(p.rank) + " sur " + num(p.total) + " · membre depuis le " + since(p.createdAt) + "</p></div>" +
      "</div>" +
      '<div class="profile__stats">' +
      kpi("Duels gagnés", num(p.pvpWins)) +
      kpi("Taux de victoire", rate + " %") +
      kpi("Combats solo", solo) +
      kpi("Cartes", num(p.cards) + " / " + TCG_SET.total) +
      kpi("Boosters ouverts", num(p.packsOpened)) +
      kpi("Tix", num(p.coins)) +
      "</div>" +
      '<div class="profile__team"><h2>Son équipe</h2>' +
      (team.length
        ? '<div class="profile__cards">' + team.map((card) => '<div class="card-cell">' + TCGUI.card(card) + "</div>").join("") + "</div>"
        : '<p class="profile__none">Équipe non définie.</p>') +
      "</div>" +
      '<div class="profile__rar"><h2>Sa collection</h2>' +
      (rarities.length
        ? '<ul class="profile__rarlist">' +
          rarities
            .map(
              (row) =>
                '<li><i style="background:' + row.color + '"></i>' + esc(row.name) + " <b>" + row.n + "</b></li>"
            )
            .join("") +
          "</ul>"
        : '<p class="profile__none">Aucune carte pour le moment.</p>') +
      "</div>"
    );
  }

  function paintProfile() {
    const body = document.querySelector("[data-profile-body]");
    const nameEl = document.querySelector("[data-profile-name]");
    const subEl = document.querySelector("[data-profile-sub]");
    if (nameEl && profile) nameEl.textContent = profile.name;
    if (subEl && profile) {
      subEl.textContent = profile.titleName
        ? "Titre : " + profile.titleName
        : "Ce joueur n'a pas encore choisi de titre.";
    }
    if (body) body.innerHTML = profileBody();
  }

  function loadProfile(name) {
    if (!window.TCGApi || typeof TCGApi.player !== "function") {
      profileError = "Le profil est indisponible.";
      paintProfile();
      return;
    }
    profileWanted = name;
    profileBusy = true;
    profile = null;
    profileError = "";
    paintProfile();
    TCGApi.player(name)
      .then((player) => {
        profileBusy = false;
        if (profileWanted !== name) return;
        profile = player;
        paintProfile();
      })
      .catch((err) => {
        profileBusy = false;
        if (profileWanted !== name) return;
        profileError = err.message || "Ce profil est introuvable.";
        paintProfile();
      });
  }

  function profileView(name) {
    profile = null;
    profileError = "";
    profileWanted = name || "";
    return (
      '<header class="page-head wrap">' +
      '<p class="crumbs"><a href="#/">Accueil</a><span>/</span><a href="#/classement">Classement</a><span>/</span><span' + (name ? " data-no-i18n" : "") + ">" +
      esc(name || "Profil") + "</span></p>" +
      '<div class="page-head__row"><div><h1 data-profile-name' + (name ? " data-no-i18n" : "") + ">" + esc(name || "Profil") + "</h1>" +
      '<p data-profile-sub>Profil du joueur</p></div>' +
      '<a class="btn btn--ghost btn--sm" href="#/classement">' + icon("trophy") + " Classement</a></div></header>" +
      '<div class="wrap profile"><section class="profile__panel" data-profile-body>' +
      '<p class="rank__loading">Chargement du profil…</p></section></div>'
    );
  }

  function mountProfile(name) {
    if (!name) {
      profileError = "Choisis un joueur dans le classement.";
      paintProfile();
      return;
    }
    loadProfile(name);
  }

  window.TCGRanking = {
    view: view,
    mount: mount,
    profileView: profileView,
    mountProfile: mountProfile
  };
})();
