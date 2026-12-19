/* Blox TCG — recherche d'adversaire et combat entre deux joueurs. */

(function () {
  "use strict";

  let root = null;
  let socket = null;
  let room = null;
  let inBattle = false;
  let error = "";
  let online = null;
  let connecting = false;
  let pending = false;
  let pendingTimer = null;

  function $(selector, node) {
    return (node || document).querySelector(selector);
  }

  function app() {
    return window.TCGApp || null;
  }

  function user() {
    return window.TCGApi ? TCGApi.state.user : null;
  }

  function team() {
    const api = app();
    return api && typeof api.team === "function" ? api.team() : [];
  }

  function canPlay() {
    return !!user() && team().length === 3;
  }

  function toast(message) {
    const api = app();
    if (api && typeof api.toast === "function") api.toast(message);
  }

  function refreshApp() {
    const api = app();
    if (api && typeof api.refresh === "function") api.refresh();
  }

  function setError(message) {
    error = message || "";
    paintError();
  }

  function paintError() {
    if (!root) return;
    const box = $("[data-pvp-error]", root);
    if (!box) return;
    box.textContent = error;
    box.hidden = !error;
  }

  function paintOnline() {
    if (!root) return;
    const badge = $("[data-pvp-online]", root);
    if (!badge) return;
    badge.textContent = online == null ? "Connexion…" : online + " connecté" + (online > 1 ? "s" : "");
  }

  function controlsHTML() {
    if (room) {
      return (
        '<div class="pvp__waiting">' +
        '<p class="pvp__wait-k">Recherche d\'un adversaire</p>' +
        '<div class="pvp__wait-row"><span class="pvp__spinner" aria-hidden="true"></span><span>On cherche un joueur connecté…</span></div>' +
        '<p class="pvp__wait-txt">Garde cette page ouverte. Le duel démarre dès qu\'un joueur arrive.</p>' +
        '<button type="button" class="btn btn--plain btn--sm" data-pvp-cancel>Annuler la recherche</button>' +
        "</div>"
      );
    }

    const disabled = !canPlay() ? " disabled" : "";
    return (
      '<div class="pvp__actions">' +
      '<button type="button" class="btn btn--primary" data-pvp-quick' + disabled + ">" + (window.TCGUI ? TCGUI.icon("swords") : "") + " Défier quelqu'un</button>" +
      '<a class="modecard__link" href="#/classement">Voir le classement</a>' +
      "</div>" +
      (canPlay()
        ? ""
        : '<p class="pvp__need"><a href="#/equipe">Complète ton équipe de 3 cartes</a> pour lancer un duel.</p>')
    );
  }

  function renderLobby() {
    if (!root) return;
    root.innerHTML =
      '<section class="modecard modecard--pvp">' +
      '<div class="modecard__head"><span class="tag tag--blue">' + (window.TCGUI ? TCGUI.icon("users") : "") + " Duel en ligne</span>" +
      '<span class="pvp__online" data-pvp-online>Connexion…</span></div>' +
      "<h2>Défie quelqu'un</h2>" +
      '<p class="modecard__txt">Un clic : le serveur te met face à un autre joueur connecté. Chacun joue avec sa collection et son compte.</p>' +
      controlsHTML() +
      '<p class="pvp__error" data-pvp-error hidden></p>' +
      "</section>";
    paintOnline();
    paintError();
  }

  function connect() {
    if (!user() || !window.TCGApi) return;
    if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) return;
    let url = "";
    try {
      url = TCGApi.wsUrl();
    } catch (err) {
      setError("Le serveur de duels est indisponible.");
      return;
    }
    connecting = true;
    let ws;
    try {
      ws = new WebSocket(url);
    } catch (err) {
      connecting = false;
      setError("Le serveur de duels est indisponible.");
      paintOnline();
      return;
    }
    socket = ws;
    const mine = ws;

    ws.addEventListener("open", () => {
      if (socket !== mine) return;
      connecting = false;
      setError("");
      paintOnline();
    });

    ws.addEventListener("message", (event) => {
      if (socket !== mine) return;
      let msg = null;
      try {
        msg = JSON.parse(event.data);
      } catch (err) {
        return;
      }
      handleMessage(msg);
    });

    ws.addEventListener("close", (event) => {
      if (socket !== mine) return;
      socket = null;
      connecting = false;
      if (event && event.code === 4003) {
        toast("Ton compte est banni.");
        if (window.TCGApi && typeof TCGApi.logout === "function") TCGApi.logout();
        return;
      }
      if (inBattle) {
        backToLobby("La connexion au serveur a été perdue.");
      } else {
        setError("Connexion perdue. Clique sur Réessayer.");
        renderLobby();
      }
    });

    ws.addEventListener("error", () => {
      if (socket !== mine) return;
      connecting = false;
      paintOnline();
    });
  }

  function send(message) {
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      setError("La connexion n'est pas encore prête. Réessaie dans un instant.");
      connect();
      return false;
    }
    socket.send(JSON.stringify(message));
    return true;
  }

  function markPending() {
    pending = true;
    clearTimeout(pendingTimer);
    pendingTimer = setTimeout(() => {
      pending = false;
      pendingTimer = null;
    }, 2500);
  }

  function clearPending() {
    pending = false;
    clearTimeout(pendingTimer);
    pendingTimer = null;
  }

  function handleMessage(msg) {
    if (!msg || !msg.type) return;
    if (msg.type === "online") {
      online = msg.count;
      paintOnline();
      return;
    }
    if (msg.type === "pvp:queue") {
      clearPending();
      room = { code: msg.code, state: null };
      error = "";
      renderLobby();
      return;
    }
    if (msg.type === "pvp:start") {
      clearPending();
      room = room || { code: msg.code };
      room.code = msg.code;
      room.state = msg.state;
      room.mySide = msg.mySide;
      inBattle = true;
      startBattle();
      return;
    }
    if (msg.type === "pvp:update") {
      if (inBattle && window.TCGBattle) TCGBattle.remoteUpdate(msg.state, msg.events);
      return;
    }
    if (msg.type === "pvp:end") {
      if (msg.user && window.TCGApi) TCGApi.setUser(msg.user);
      if (window.TCGBattle) TCGBattle.remoteUpdate(msg.state, msg.events, { reward: msg.reward, won: msg.won, titleWon: msg.titleWon || "" });
      room = null;
      toast((msg.won ? "Duel gagné" : "Duel perdu") + " · +" + msg.reward + " tix" + (msg.titleWon ? " · Titre débloqué : " + msg.titleWon : ""));
      return;
    }
    if (msg.type === "pvp:error") {
      clearPending();
      if (inBattle && window.TCGBattle && msg.state) TCGBattle.remoteError(msg.state);
      setError(msg.message || "Action impossible.");
      toast(msg.message || "Action impossible.");
      return;
    }
    if (msg.type === "pvp:left") {
      clearPending();
      if (inBattle) {
        backToLobby(msg.message || "Le duel est terminé.");
      } else {
        room = null;
        setError(msg.message || "");
        renderLobby();
      }
    }
  }

  function startBattle() {
    const main = document.getElementById("main");
    if (!main || !room) return;
    document.body.classList.add("in-battle");
    main.innerHTML = '<div class="wrap battle-wrap"><div id="battle-root"></div></div>';
    if (!window.TCGBattle) {
      backToLobby("L'écran de combat n'est pas disponible.");
      return;
    }
    TCGBattle.startRemote({
      state: room.state,
      mySide: room.mySide,
      onAction: function (action) {
        send({ type: "pvp:action", action: action });
      },
      onLeave: function () {
        if (room) send({ type: "pvp:leave" });
        backToLobby();
      }
    });
  }

  function backToLobby(message) {
    clearPending();
    if (socket) {
      const current = socket;
      socket = null;
      try {
        current.close();
      } catch (err) {
        /* déjà fermé */
      }
    }
    inBattle = false;
    room = null;
    document.body.classList.remove("in-battle");
    if (message) toast(message);
    refreshApp();
  }

  function quickMatch() {
    if (pending) return;
    if (!canPlay()) {
      toast("Choisis d'abord trois cartes possédées.");
      return;
    }
    error = "";
    if (!send({ type: "pvp:quick", team: team() })) return;
    markPending();
    setError("");
  }

  function handleClick(event) {
    if (event.target.closest("[data-pvp-quick]")) {
      quickMatch();
      return;
    }
    if (event.target.closest("[data-pvp-cancel]")) {
      if (room) send({ type: "pvp:leave" });
      room = null;
      error = "";
      renderLobby();
    }
  }

  function mount(container) {
    if (!container) return;
    root = container;
    if (inBattle) return;
    renderLobby();
    root.addEventListener("click", handleClick);
    connect();
  }

  function leave() {
    clearPending();
    if (socket) {
      const current = socket;
      socket = null;
      try {
        current.close();
      } catch (err) {
        /* déjà fermé */
      }
    }
    inBattle = false;
    room = null;
    error = "";
    root = null;
    document.body.classList.remove("in-battle");
  }

  window.TCGPvP = {
    mount: mount,
    leave: leave
  };
})();
