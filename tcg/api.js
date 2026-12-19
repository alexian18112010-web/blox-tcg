/* Blox TCG — client de l'API des comptes, boosters, boutique et duels. */

(function () {
  "use strict";

  const TOKEN_KEY = "roblox-arena-session-v2";
  const state = {
    token: "",
    user: null,
    packs: [],
    maxBoosters: 6,
    boosterInterval: 60 * 60 * 1000,
    skipCost: 200,
    bundleCount: 10,
    bundleCost: 3000,
    openAllMax: 30,
    godPack: 3500,
    site: { maintenance: false, updatedAt: 0, updatedBy: "" },
    siteLoaded: false,
    booted: false
  };

  try {
    state.token = localStorage.getItem(TOKEN_KEY) || "";
  } catch (error) {
    state.token = "";
  }

  function storeToken(token) {
    state.token = token || "";
    try {
      if (state.token) localStorage.setItem(TOKEN_KEY, state.token);
      else localStorage.removeItem(TOKEN_KEY);
    } catch (error) {
      /* stockage indisponible */
    }
  }

  function setUser(user) {
    state.user = user || null;
    window.dispatchEvent(new CustomEvent("tcg:user", { detail: state.user }));
  }

  function setSite(site) {
    const next = site || {};
    const maintenance = !!next.maintenance;
    const updatedAt = Number(next.updatedAt) || 0;
    if (state.site.maintenance === maintenance && state.site.updatedAt === updatedAt) return;
    state.site = { maintenance, updatedAt, updatedBy: next.updatedBy || "" };
    window.dispatchEvent(new CustomEvent("tcg:site", { detail: state.site }));
  }

  async function loadSite() {
    try {
      const data = await request("/api/site");
      if (data && data.site) setSite(data.site);
    } catch (error) {
      /* statut indisponible : on garde l'état connu */
    }
    state.siteLoaded = true;
    return state.site;
  }

  async function request(path, options) {
    const config = options || {};
    const headers = Object.assign({}, config.headers || {});
    if (config.body !== undefined) headers["content-type"] = "application/json";
    if (state.token) headers.authorization = "Bearer " + state.token;

    let response;
    try {
      response = await fetch(path, {
        method: config.method || "GET",
        headers,
        body: config.body !== undefined ? JSON.stringify(config.body) : undefined
      });
    } catch (error) {
      const network = new Error("Le serveur ne répond pas. Vérifie qu'il est bien lancé.");
      network.status = 0;
      throw network;
    }

    let data = null;
    try {
      data = await response.json();
    } catch (error) {
      data = null;
    }

    if (!response.ok) {
      if (data && data.site && typeof data.site === "object") setSite(data.site);
      const failure = new Error((data && data.error) || "Une erreur est survenue.");
      failure.status = response.status;
      failure.data = data;
      throw failure;
    }
    return data;
  }

  function readPackConfig(data) {
    if (!data) return;
    if (data.maxBoosters) state.maxBoosters = data.maxBoosters;
    if (data.boosterInterval) state.boosterInterval = data.boosterInterval;
    if (data.skipCost) state.skipCost = data.skipCost;
    if (data.bundleCount) state.bundleCount = data.bundleCount;
    if (data.bundleCost) state.bundleCost = data.bundleCost;
    if (data.openAllMax) state.openAllMax = data.openAllMax;
    if (data.godPack) state.godPack = data.godPack;
    if (data.site) setSite(data.site);
  }

  async function loadPacks() {
    try {
      const data = await request("/api/packs");
      state.packs = data.packs || [];
      readPackConfig(data);
    } catch (error) {
      state.packs = [];
    }
    return state.packs;
  }

  async function boot() {
    if (!state.siteLoaded) await loadSite();
    if (!state.token) {
      state.booted = true;
      return null;
    }
    try {
      const data = await request("/api/me");
      state.user = data.user;
      state.packs = data.packs || state.packs;
      readPackConfig(data);
      if (!state.packs.length) await loadPacks();
      state.booted = true;
      window.dispatchEvent(new CustomEvent("tcg:user", { detail: state.user }));
      return state.user;
    } catch (error) {
      if (error.status === 401) {
        storeToken("");
        state.user = null;
      }
      if (error.data && error.data.site) setSite(error.data.site);
      state.booted = true;
      if (!state.site.maintenance) await loadPacks();
      return state.user;
    }
  }

  async function signup(name, password) {
    const data = await request("/api/signup", { method: "POST", body: { name, password } });
    storeToken(data.token);
    setUser(data.user);
    await loadPacks();
    return data.user;
  }

  async function login(name, password) {
    const data = await request("/api/login", { method: "POST", body: { name, password } });
    storeToken(data.token);
    setUser(data.user);
    await loadPacks();
    return data.user;
  }

  async function logout() {
    try {
      await request("/api/logout", { method: "POST", body: {} });
    } catch (error) {
      /* le jeton local suffit */
    }
    storeToken("");
    setUser(null);
  }

  async function saveTeam(team) {
    const data = await request("/api/team", { method: "POST", body: { team } });
    if (data.user) setUser(data.user);
    return data.user;
  }

  async function openPack(packId) {
    const data = await request("/api/packs/open", { method: "POST", body: { pack: packId || "lobby" } });
    if (data.user) setUser(data.user);
    return data;
  }

  async function skipBoosterWait() {
    const data = await request("/api/shop/skip", { method: "POST", body: {} });
    if (data.user) setUser(data.user);
    return data;
  }

  async function buyPack() {
    const data = await request("/api/packs/buy", { method: "POST", body: {} });
    if (data.user) setUser(data.user);
    return data;
  }

  async function openBundle(packId) {
    const data = await request("/api/packs/bundle", { method: "POST", body: { pack: packId || "lobby" } });
    if (data.user) setUser(data.user);
    return data;
  }

  async function openAllPack(packId) {
    const data = await request("/api/packs/open-all", { method: "POST", body: { pack: packId || "lobby" } });
    if (data.user) setUser(data.user);
    return data;
  }

  async function claimQuest(id) {
    const data = await request("/api/quests/claim", { method: "POST", body: { id } });
    if (data.user) setUser(data.user);
    return data;
  }

  async function refreshUser() {
    const data = await request("/api/me");
    if (data.packs) state.packs = data.packs;
    readPackConfig(data);
    if (data.user) setUser(data.user);
    return data.user;
  }

  async function soloResult(win) {
    const data = await request("/api/solo", { method: "POST", body: { win } });
    if (data.user) setUser(data.user);
    return data;
  }

  async function leaderboardFull() {
    const data = await request("/api/leaderboard");
    return { top: data.top || [], online: typeof data.online === "number" ? data.online : null };
  }

  async function adminOverview() {
    return request("/api/admin");
  }

  async function adminGrant(payload) {
    return request("/api/admin/grant", { method: "POST", body: payload });
  }

  async function setMaintenance(maintenance) {
    const data = await request("/api/admin/maintenance", { method: "POST", body: { maintenance: !!maintenance } });
    if (data.site) setSite(data.site);
    return state.site;
  }

  async function saveTitle(title) {
    const data = await request("/api/profile/title", { method: "POST", body: { title } });
    if (data.user) setUser(data.user);
    return data;
  }

  async function chooseVariant(card, variant) {
    const data = await request("/api/cards/variant", { method: "POST", body: { card, variant } });
    if (data.user) setUser(data.user);
    return data;
  }

  async function sellDuplicate(card, variant) {
    const data = await request("/api/cards/sell", { method: "POST", body: { card, variant } });
    if (data.user) setUser(data.user);
    return data;
  }

  async function sellAllDuplicates() {
    const data = await request("/api/cards/sell-all", { method: "POST", body: {} });
    if (data.user) setUser(data.user);
    return data;
  }

  async function player(name) {
    const data = await request("/api/players/" + encodeURIComponent(name));
    return data.player || null;
  }

  async function gifts() {
    return request("/api/gifts");
  }

  async function openGift(id) {
    const data = await request("/api/gifts/open", { method: "POST", body: { id } });
    if (data.user) setUser(data.user);
    return data;
  }

  async function openAllGifts() {
    const data = await request("/api/gifts/open", { method: "POST", body: { all: true } });
    if (data.user) setUser(data.user);
    return data;
  }

  function wsUrl() {
    const protocol = location.protocol === "https:" ? "wss:" : "ws:";
    return protocol + "//" + location.host + "/ws?token=" + encodeURIComponent(state.token);
  }

  window.TCGApi = {
    state: state,
    boot: boot,
    signup: signup,
    login: login,
    logout: logout,
    saveTeam: saveTeam,
    openPack: openPack,
    skipBoosterWait: skipBoosterWait,
    buyPack: buyPack,
    openBundle: openBundle,
    openAllPack: openAllPack,
    claimQuest: claimQuest,
    refreshUser: refreshUser,
    soloResult: soloResult,
    leaderboardFull: leaderboardFull,
    adminOverview: adminOverview,
    adminGrant: adminGrant,
    setMaintenance: setMaintenance,
    loadSite: loadSite,
    saveTitle: saveTitle,
    chooseVariant: chooseVariant,
    sellDuplicate: sellDuplicate,
    sellAllDuplicates: sellAllDuplicates,
    player: player,
    gifts: gifts,
    openGift: openGift,
    openAllGifts: openAllGifts,
    loadPacks: loadPacks,
    setUser: setUser,
    wsUrl: wsUrl,
    hasToken: function () {
      return !!state.token;
    }
  };
})();
