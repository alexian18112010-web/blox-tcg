(function () {
  "use strict";

  const app = document.getElementById("view");
  const masthead = document.querySelector(".masthead");
  const pillars = SITE.pillars;
  const byId = new Map(pillars.map((p) => [p.id, p]));
  const totalPages = pillars.reduce((n, p) => n + p.pages.length, 0);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let firstRender = true;
  let mapObserver = null;
  let mapFrame = 0;

  const icon = (name, cls) =>
    `<svg class="icon${cls ? " " + cls : ""}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;

  const styleOf = (p) =>
    `--c1:${p.c1};--c2:${p.c2};--accent:${p.accent};--head-ink:${p.ink}`;

  const pad = (n) => String(n).padStart(2, "0");

  /* ---------------- vues ---------------- */

  function branchCard(p, index) {
    return `
      <article class="branch" style="${styleOf(p)};--i:${index}">
        <div class="branch__head">
          <div class="branch__top">
            <span class="branch__num">canal ${p.num}</span>
            <span class="branch__icon">${icon(p.icon)}</span>
          </div>
          <h2 class="branch__title"><a href="#/section/${p.id}">${p.name}</a></h2>
          <p class="branch__tagline">${p.tagline}</p>
        </div>
        <ul class="branch__links">
          ${p.pages
            .map(
              (pg) => `
            <li>
              <a href="#/page/${p.id}/${pg.slug}">
                <span class="link__ico">${icon(pg.icon)}</span>
                <span class="link__label">${pg.title}</span>
                ${icon("arrow", "link__arrow")}
              </a>
            </li>`
            )
            .join("")}
        </ul>
        <a class="branch__foot" href="#/section/${p.id}">
          <span>${p.pages.length} pages</span>
          <span>Ouvrir la branche ${icon("arrow")}</span>
        </a>
      </article>`;
  }

  function homeView() {
    return `
      <section class="hero">
        <div class="wrap">
          <div class="hero__grid">
            <div>
              <p class="hero__kicker">${SITE.home.kicker}</p>
              <h1>${SITE.home.title}</h1>
            </div>
            <aside class="hero__aside">
              <p>${SITE.home.lede}</p>
              <a class="cta" href="${SITE.home.ctaHref}">${SITE.home.ctaLabel} ${icon("arrow")}</a>
            </aside>
          </div>
          <div class="plan-head">
            <span>plan du site</span>
            <span><strong>${pillars.length} branches</strong> / ${totalPages} pages</span>
          </div>
        </div>
      </section>

      <div class="wrap">
        <section class="map" id="plan" aria-label="Plan du portfolio">
          <div class="map__wires" aria-hidden="true"><svg></svg></div>
          <div class="map__node">
            <span class="map__node-ico">${icon("home")}</span>
            <span class="map__node-txt">
              <strong>Page d'accueil</strong>
              <span>${pillars.length} branches / ${totalPages} pages</span>
            </span>
            <span class="map__dot" aria-hidden="true"></span>
          </div>
          <div class="map__grid">
            ${pillars.map(branchCard).join("")}
          </div>
        </section>
      </div>`;
  }

  function sectionView(p) {
    return `
      <div class="wrap page">
        <nav class="crumbs" aria-label="Fil d'Ariane">
          <a href="#/">Accueil</a><span class="sep">/</span><span>${p.name}</span>
        </nav>

        <header class="channel" style="${styleOf(p)}">
          <p class="channel__num">canal ${p.num} / ${p.pages.length} pages</p>
          <div class="channel__title">
            <span class="channel__ico">${icon(p.icon)}</span>
            <h1>${p.name}</h1>
          </div>
          <p class="channel__intro">${p.intro}</p>
        </header>

        <div class="ports">
          ${p.pages
            .map(
              (pg, i) => `
            <a class="port" href="#/page/${p.id}/${pg.slug}" style="${styleOf(p)}">
              <span class="port__top">
                <span class="port__num">page ${pad(i + 1)}</span>
                <span class="port__ico">${icon(pg.icon)}</span>
              </span>
              <h2>${pg.title}</h2>
              <p>${pg.lede}</p>
              <span class="port__go">Lire la page ${icon("arrow")}</span>
            </a>`
            )
            .join("")}
        </div>
      </div>`;
  }

  function pageView(p, pg) {
    const index = p.pages.indexOf(pg);
    const prev = p.pages[index - 1];
    const next = p.pages[index + 1];
    const others = p.pages
      .map(
        (item) => `
        <li>
          <a href="#/page/${p.id}/${item.slug}"${item === pg ? ' aria-current="page"' : ""}>${item.title}</a>
        </li>`
      )
      .join("");

    return `
      <div class="wrap page">
        <nav class="crumbs" aria-label="Fil d'Ariane">
          <a href="#/">Accueil</a><span class="sep">/</span>
          <a href="#/section/${p.id}">${p.name}</a><span class="sep">/</span>
          <span>${pg.title}</span>
        </nav>

        <article class="sheet" style="${styleOf(p)}">
          <p class="sheet__chan">canal ${p.num} / ${p.name}</p>
          <h1>${pg.title}</h1>
          <p class="sheet__lede">${pg.lede}</p>
          <div class="sheet__body">
            <div class="prose">${pg.body}</div>
            <aside class="rail" aria-label="Pages de la branche">
              <p class="rail__label">Dans cette branche</p>
              <ul>${others}</ul>
              <p class="rail__meta">
                <span>page ${pad(index + 1)} / ${pad(p.pages.length)}</span>
                <span>${p.short}</span>
              </p>
            </aside>
          </div>
        </article>

        <nav class="pager" aria-label="Pages voisines">
          ${
            prev
              ? `<a href="#/page/${p.id}/${prev.slug}"><span class="pager__k">Page précédente</span><span class="pager__t">${prev.title}</span></a>`
              : `<span class="pager__empty" aria-hidden="true"></span>`
          }
          ${
            next
              ? `<a class="next" href="#/page/${p.id}/${next.slug}"><span class="pager__k">Page suivante</span><span class="pager__t">${next.title}</span></a>`
              : `<span class="pager__empty" aria-hidden="true"></span>`
          }
        </nav>

        <div class="page-foot">
          <a href="#/section/${p.id}">${icon("back")} Retour à ${p.name}</a>
          <span class="page-foot__hint">${pg.title} / ${p.short}</span>
        </div>
      </div>`;
  }

  function lostView() {
    return `
      <div class="wrap page">
        <div class="lost">
          <p class="crumbs" style="padding-top:0;margin-bottom:10px">Erreur 404</p>
          <h1>Cette page n'est pas sur le plan.</h1>
          <p>Le lien est peut-être ancien, ou l'adresse contient une faute. Revenez au plan pour choisir une branche.</p>
          <p><a href="#/">Revenir à la page d'accueil</a> ou <a href="#/section/presentation">lire ma présentation</a>.</p>
        </div>
      </div>`;
  }

  /* ---------------- navigation ---------------- */

  function setNav(section) {
    document.querySelectorAll(".nav a").forEach((a) => {
      a.removeAttribute("aria-current");
      if (section === "home" && a.getAttribute("href") === "#/") {
        a.setAttribute("aria-current", "page");
      }
      if (section === "contact" && a.getAttribute("href") === "#/section/contact") {
        a.setAttribute("aria-current", "page");
      }
    });
  }

  function mount(html, title, opts) {
    const options = opts || {};
    if (mapObserver) {
      mapObserver.disconnect();
      mapObserver = null;
    }
    app.innerHTML = html;
    document.title = title;
    setNav(options.nav || null);

    if (!firstRender && !reduceMotion && app.animate) {
      app.animate(
        [
          { opacity: 0.35, transform: "translateY(7px)" },
          { opacity: 1, transform: "none" }
        ],
        { duration: 260, easing: "cubic-bezier(.2,.7,.2,1)" }
      );
    }

    if (options.plan) {
      requestAnimationFrame(() => {
        document.getElementById("plan")?.scrollIntoView();
      });
    } else {
      window.scrollTo(0, 0);
    }

    if (!firstRender) app.focus({ preventScroll: true });
    firstRender = false;

    if (options.home) setupMap();
  }

  /* ---------------- câbles du plan ---------------- */

  function setupMap() {
    const map = app.querySelector(".map");
    if (!map) return;

    requestAnimationFrame(() => {
      map.classList.add("is-ready");
      drawWires(map);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => requestAnimationFrame(() => drawWires(map)));
    }

    mapObserver = new ResizeObserver(() => {
      cancelAnimationFrame(mapFrame);
      mapFrame = requestAnimationFrame(() => drawWires(map));
    });
    mapObserver.observe(map);
  }

  function drawWires(map) {
    const svg = map.querySelector(".map__wires svg");
    const node = map.querySelector(".map__node");
    const cards = Array.from(map.querySelectorAll(".map__grid > .branch"));
    if (!svg || !node || cards.length < 2) return;

    const box = map.getBoundingClientRect();
    const nodeBox = node.getBoundingClientRect();
    const cardBoxes = cards.map((card) => card.getBoundingClientRect());
    const oneRow = cardBoxes.every((r) => Math.abs(r.top - cardBoxes[0].top) < 2);
    const wideEnough = window.matchMedia("(min-width: 860px)").matches;

    if (!oneRow || !wideEnough) {
      svg.innerHTML = "";
      return;
    }

    const W = Math.round(box.width);
    const H = Math.round(box.height);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("width", W);
    svg.setAttribute("height", H);

    const nodeCx = nodeBox.left - box.left + nodeBox.width / 2;
    const nodeBottom = nodeBox.bottom - box.top;
    const cardTop = cardBoxes[0].top - box.top;
    const busY = Math.min(nodeBottom + 32, cardTop - 22);
    const centers = cardBoxes.map((r) => r.left - box.left + r.width / 2);
    const wire = "rgba(190, 214, 255, .30)";

    const parts = [];
    parts.push(
      `<path d="M ${nodeCx} ${nodeBottom} V ${busY}" fill="none" stroke="${wire}" stroke-width="1.3" />`
    );
    parts.push(
      `<path d="M ${centers[0]} ${busY} H ${centers[centers.length - 1]}" fill="none" stroke="${wire}" stroke-width="1.3" />`
    );

    cards.forEach((card, i) => {
      const accent = getComputedStyle(card).getPropertyValue("--accent").trim();
      const cx = centers[i];
      parts.push(
        `<path d="M ${cx} ${busY} V ${cardTop}" fill="none" stroke="${accent}" stroke-width="1.4" stroke-opacity=".65" />`
      );
      parts.push(`<circle cx="${cx}" cy="${busY}" r="2.2" fill="${accent}" fill-opacity=".9" />`);
      parts.push(`<circle cx="${cx}" cy="${cardTop}" r="2.6" fill="${accent}" />`);
    });

    svg.innerHTML = parts.join("");

    if (!reduceMotion) {
      svg.querySelectorAll("path").forEach((path, i) => {
        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
        path.animate(
          [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
          {
            duration: 520,
            delay: 60 + i * 55,
            easing: "cubic-bezier(.3,.7,.3,1)",
            fill: "forwards"
          }
        );
      });
    }
  }

  /* ---------------- routeur ---------------- */

  function router() {
    const parts = (location.hash.replace(/^#\/?/, "") || "")
      .split("/")
      .filter(Boolean);

    if (parts.length === 0) {
      mount(homeView(), `${SITE.name} — ${SITE.subtitle}`, { home: true, nav: "home" });
      return;
    }

    if (parts[0] === "plan") {
      mount(homeView(), `${SITE.name} — Plan du site`, { home: true, plan: true, nav: "home" });
      return;
    }

    if (parts[0] === "section" && parts[1]) {
      const pillar = byId.get(parts[1]);
      if (!pillar) {
        mount(lostView(), "Page introuvable — Portfolio", {});
        return;
      }
      mount(sectionView(pillar), `${pillar.name} — ${SITE.name}`, {
        nav: pillar.id === "contact" ? "contact" : null
      });
      return;
    }

    if (parts[0] === "page" && parts[1] && parts[2]) {
      const pillar = byId.get(parts[1]);
      const page = pillar ? pillar.pages.find((item) => item.slug === parts[2]) : null;
      if (!pillar || !page) {
        mount(lostView(), "Page introuvable — Portfolio", {});
        return;
      }
      mount(pageView(pillar, page), `${page.title} — ${pillar.name}`, {
        nav: pillar.id === "contact" ? "contact" : null
      });
      return;
    }

    mount(lostView(), "Page introuvable — Portfolio", {});
  }

  /* ---------------- démarrage ---------------- */

  const onScroll = () => {
    masthead.classList.toggle("is-stuck", window.scrollY > 6);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  window.addEventListener("hashchange", router);
  router();
})();
