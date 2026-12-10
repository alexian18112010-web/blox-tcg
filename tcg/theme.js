/* Blox TCG — thème clair / sombre, mémorisé dans le navigateur. */

(function () {
  "use strict";

  const KEY = "roblox-arena-theme";
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function stored() {
    try {
      const value = localStorage.getItem(KEY);
      return value === "dark" || value === "light" ? value : "";
    } catch (error) {
      return "";
    }
  }

  function current() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  function syncButtons(theme) {
    const dark = theme === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", dark ? "true" : "false");
      button.setAttribute("title", dark ? "Passer en mode clair" : "Passer en mode sombre");
      button.setAttribute("aria-label", dark ? "Passer en mode clair" : "Passer en mode sombre");
      const label = button.querySelector("[data-theme-label]");
      if (label) label.textContent = dark ? "Mode clair" : "Mode sombre";
    });
  }

  function apply(theme, persist) {
    const next = theme === "dark" ? "dark" : "light";
    root.dataset.theme = next;
    root.style.colorScheme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#0B1020" : "#F3F5FF");
    syncButtons(next);
    if (persist) {
      try {
        localStorage.setItem(KEY, next);
      } catch (error) {
        /* stockage indisponible */
      }
    }
  }

  function toggle() {
    apply(current() === "dark" ? "light" : "dark", true);
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest ? event.target.closest("[data-theme-toggle]") : null;
    if (button) toggle();
  });

  if (media && media.addEventListener) {
    media.addEventListener("change", (event) => {
      if (!stored()) apply(event.matches ? "dark" : "light", false);
    });
  }

  document.addEventListener("DOMContentLoaded", () => apply(current(), false));
  apply(current(), false);

  window.TCGTheme = {
    toggle: toggle,
    apply: apply,
    current: current,
    sync: () => apply(current(), false)
  };
})();
