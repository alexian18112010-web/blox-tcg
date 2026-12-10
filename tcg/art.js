/* Blox TCG — illustrations de cartes.
   Des avatars en blocs, dessinés en SVG : aucun asset externe. */

(function () {
  "use strict";

  const cache = new Map();
  const PHOTOS = window.TCG_GAME_PHOTOS || {};
  const INK = "#17203A";

  function rect(x, y, w, h, r, fill, stroke, sw) {
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : "") + "/>"
    );
  }

  function circle(cx, cy, r, fill, stroke, sw) {
    return (
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : "") + "/>"
    );
  }

  function ellipse(cx, cy, rx, ry, fill, extra) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" ' + (extra || "") + "/>";
  }

  function path(d, fill, stroke, sw) {
    return (
      '<path d="' + d + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"' : "") + "/>"
    );
  }

  function shade(hex, amount) {
    const h = hex.replace("#", "");
    const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
    const num = parseInt(full, 16);
    let r = (num >> 16) & 255;
    let g = (num >> 8) & 255;
    let b = num & 255;
    const target = amount < 0 ? 0 : 255;
    const t = Math.abs(amount);
    r = Math.round(r + (target - r) * t);
    g = Math.round(g + (target - g) * t);
    b = Math.round(b + (target - b) * t);
    return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
  }

  /* ---------------- décors ---------------- */

  const SCENES = {
    town(a) {
      return (
        '<circle cx="198" cy="34" r="22" fill="#ffffff" fill-opacity=".55"/>' +
        rect(0, 120, 240, 60, 0, "rgba(255,255,255,.22)") +
        rect(10, 92, 44, 62, 4, "rgba(255,255,255,.45)") +
        path("M8 94 L32 74 L56 94 Z", "rgba(255,255,255,.6)") +
        rect(18, 104, 10, 12, 2, "rgba(23,32,58,.18)") +
        rect(36, 104, 10, 12, 2, "rgba(23,32,58,.18)") +
        rect(58, 78, 40, 76, 4, "rgba(255,255,255,.38)") +
        rect(66, 90, 9, 9, 1, "rgba(23,32,58,.16)") +
        rect(80, 90, 9, 9, 1, "rgba(23,32,58,.16)") +
        rect(168, 88, 42, 66, 4, "rgba(255,255,255,.42)") +
        rect(176, 100, 10, 10, 1, "rgba(23,32,58,.15)") +
        rect(192, 100, 10, 10, 1, "rgba(23,32,58,.15)") +
        rect(216, 108, 18, 46, 3, "rgba(255,255,255,.35)")
      );
    },

    city(a) {
      return (
        rect(0, 118, 240, 62, 0, "rgba(255,255,255,.18)") +
        rect(4, 86, 36, 76, 3, "rgba(255,255,255,.32)") +
        rect(48, 62, 46, 100, 3, "rgba(255,255,255,.24)") +
        rect(102, 44, 34, 118, 3, "rgba(255,255,255,.3)") +
        rect(144, 78, 44, 84, 3, "rgba(255,255,255,.22)") +
        rect(196, 58, 36, 104, 3, "rgba(255,255,255,.3)") +
        rect(12, 98, 8, 10, 1, "rgba(23,32,58,.18)") +
        rect(26, 98, 8, 10, 1, "rgba(23,32,58,.18)") +
        rect(12, 118, 8, 10, 1, "rgba(23,32,58,.18)") +
        rect(58, 76, 9, 10, 1, "rgba(23,32,58,.16)") +
        rect(73, 76, 9, 10, 1, "rgba(23,32,58,.16)") +
        rect(58, 96, 9, 10, 1, "rgba(23,32,58,.16)") +
        rect(110, 58, 8, 10, 1, "rgba(23,32,58,.16)") +
        rect(123, 58, 8, 10, 1, "rgba(23,32,58,.16)") +
        rect(110, 80, 8, 10, 1, "rgba(23,32,58,.16)") +
        rect(154, 92, 9, 10, 1, "rgba(23,32,58,.16)") +
        rect(168, 92, 9, 10, 1, "rgba(23,32,58,.16)") +
        path("M204 58 L204 40", "none", "rgba(255,255,255,.7)", 2) +
        circle(204, 38, 3, a.accent)
      );
    },

    obby(a) {
      const tiles = [];
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 20; col++) {
          if ((row + col) % 2 === 0) {
            tiles.push(rect(col * 12, 152 + row * 12, 12, 12, 0, "rgba(255,255,255,.35)"));
          } else {
            tiles.push(rect(col * 12, 152 + row * 12, 12, 12, 0, "rgba(23,32,58,.10)"));
          }
        }
      }
      return (
        tiles.join("") +
        '<g transform="rotate(-8 60 110)">' + rect(34, 102, 52, 14, 5, "rgba(255,255,255,.5)") + "</g>" +
        '<g transform="rotate(6 176 92)">' + rect(150, 84, 52, 14, 5, "rgba(255,255,255,.5)") + "</g>" +
        '<g transform="rotate(-4 190 132)">' + rect(164, 124, 52, 14, 5, "rgba(255,255,255,.42)") + "</g>" +
        circle(66, 92, 7, "#FBBF24", "rgba(23,32,58,.35)", 2) +
        circle(186, 76, 7, "#FBBF24", "rgba(23,32,58,.35)", 2) +
        circle(66, 92, 2.5, "#fff") +
        circle(186, 76, 2.5, "#fff")
      );
    },

    horror(a) {
      return (
        '<rect width="240" height="180" fill="rgba(15,23,42,.25)"/>' +
        rect(8, 32, 46, 148, 3, "rgba(9,13,26,.55)", "rgba(255,255,255,.16)", 2) +
        rect(17, 42, 28, 66, 2, "rgba(255,255,255,.10)") +
        circle(47, 96, 3, "#FBBF24") +
        rect(186, 26, 46, 154, 3, "rgba(9,13,26,.55)", "rgba(255,255,255,.16)", 2) +
        rect(195, 36, 28, 72, 2, "rgba(255,255,255,.08)") +
        circle(190, 96, 3, "#FBBF24") +
        ellipse(120, 156, 88, 16, "rgba(255,255,255,.10)") +
        ellipse(58, 140, 40, 12, "rgba(255,255,255,.12)") +
        ellipse(184, 150, 46, 12, "rgba(255,255,255,.10)") +
        circle(206, 30, 15, "rgba(255,255,255,.55)") +
        '<path d="M132 20 L132 46 M132 46 L138 38" stroke="rgba(255,255,255,.5)" stroke-width="2" fill="none"/>' +
        circle(132, 52, 5, "rgba(255,244,190,.8)") +
        circle(132, 52, 16, "rgba(255,244,190,.14)")
      );
    },

    sea(a) {
      return (
        circle(190, 38, 24, "#ffffff") +
        path("M0 132 Q30 124 60 132 T120 132 T180 132 T240 132 V180 H0 Z", "rgba(255,255,255,.26)") +
        path("M0 148 Q34 140 68 148 T136 148 T204 148 T272 148 V180 H0 Z", "rgba(255,255,255,.22)") +
        path("M16 50 Q26 44 36 50 M44 46 Q54 40 64 46", "none", "rgba(23,32,58,.30)", 2.4) +
        '<g transform="translate(178 116) rotate(6)">' +
        path("M0 12 L36 12 L28 24 L8 24 Z", "rgba(23,32,58,.45)") +
        path("M18 12 L18 -14 L34 6 Z", "#ffffff") +
        "</g>" +
        circle(58, 92, 5, "rgba(255,255,255,.55)")
      );
    },

    garden(a) {
      return (
        circle(204, 30, 20, "rgba(255,255,255,.6)") +
        ellipse(40, 158, 90, 42, "rgba(88,164,66,.45)") +
        ellipse(196, 164, 96, 48, "rgba(88,164,66,.55)") +
        ellipse(120, 178, 150, 36, "rgba(255,255,255,.28)") +
        [26, 56, 190, 218].map((x, i) =>
          '<g transform="translate(' + x + " " + (138 + (i % 2) * 10) + ')">' +
          '<path d="M0 0 V26" stroke="rgba(23,32,58,.25)" stroke-width="2" fill="none"/>' +
          circle(0, 0, 6, "rgba(255,255,255,.75)") + circle(0, 0, 2.5, a.accent) +
          "</g>"
        ).join("") +
        '<path d="M0 116 H240" stroke="rgba(255,255,255,.3)" stroke-width="2" stroke-dasharray="8 8"/>'
      );
    },

    space(a) {
      const stars = [];
      for (let i = 0; i < 26; i++) {
        const x = (i * 71 + 13) % 236 + 2;
        const y = (i * 47 + 9) % 96 + 4;
        const r = i % 5 === 0 ? 1.9 : 1.1;
        stars.push(circle(x, y, r, "rgba(255,255,255,.8)"));
      }
      return (
        stars.join("") +
        '<g transform="translate(196 42)">' +
        circle(0, 0, 24, "rgba(255,255,255,.16)") +
        circle(0, 0, 16, "rgba(255,255,255,.26)") +
        '<ellipse cx="0" cy="0" rx="32" ry="7" fill="none" stroke="' + a.accent + '" stroke-opacity=".7" stroke-width="3" transform="rotate(-18)"/>' +
        "</g>" +
        ellipse(46, 138, 70, 20, "rgba(255,255,255,.07)") +
        circle(92, 60, 2, "rgba(255,255,255,.9)")
      );
    },

    pizza(a) {
      const checks = [];
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 12; col++) {
          checks.push(rect(col * 20, 132 + row * 12, 20, 12, 0, (row + col) % 2 === 0 ? "rgba(239,68,68,.20)" : "rgba(255,255,255,.30)"));
        }
      }
      return (
        checks.join("") +
        circle(206, 34, 18, "rgba(255,255,255,.5)") +
        '<g transform="translate(24 44) rotate(-10)">' +
        path("M0 0 L34 10 L14 34 Z", "rgba(255,255,255,.22)") +
        "</g>" +
        ellipse(120, 126, 92, 20, "rgba(255,255,255,.18)")
      );
    },

    confetti(a) {
      const colors = ["#FF5A3C", "#2F4BFF", "#8B5CF6", "#10B981", "#F59E0B"];
      let bits = "";
      for (let i = 0; i < 18; i++) {
        const x = (i * 67 + 9) % 228 + 6;
        const y = (i * 41 + 14) % 100 + 12;
        const c = colors[i % colors.length];
        bits += '<rect x="' + x + '" y="' + y + '" width="7" height="4" rx="1.5" fill="' + c + '" opacity=".55" transform="rotate(' + ((i * 37) % 360) + " " + x + " " + y + ')"/>';
      }
      return (
        bits +
        '<path d="M0 24 Q120 52 240 24" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2.5"/>' +
        [28, 68, 108, 148, 188, 220].map((x, i) =>
          '<path d="M' + x + " 30 l11 22 l11 -26 Z\" fill=\"rgba(255,255,255,.55)\" transform=\"rotate(" + (i % 2 === 0 ? -3 : 4) + " " + x + ' 30)"/>'
        ).join("") +
        circle(206, 140, 26, "rgba(255,255,255,.18)")
      );
    },

    neon(a) {
      return (
        '<path d="M120 104 L-40 180 M120 104 L40 180 M120 104 L120 180 M120 104 L200 180 M120 104 L280 180" stroke="rgba(255,255,255,.13)" stroke-width="2"/>' +
        '<path d="M0 104 H240" stroke="rgba(255,255,255,.3)" stroke-width="2"/>' +
        rect(10, 46, 52, 26, 4, "none", "rgba(255,255,255,.5)", 2.5) +
        rect(18, 54, 36, 10, 2, "rgba(255,255,255,.28)") +
        rect(178, 54, 52, 26, 4, "none", a.accent, 2.5) +
        rect(186, 62, 36, 10, 2, "rgba(255,255,255,.22)") +
        circle(46, 32, 12, "rgba(255,255,255,.14)") +
        circle(214, 30, 9, "rgba(255,255,255,.14)") +
        ellipse(120, 112, 62, 8, "rgba(255,255,255,.14)")
      );
    },

    storm(a) {
      return (
        '<path d="M0 180 H240 V132 Q210 120 186 134 Q160 118 132 134 Q108 120 82 136 Q54 122 26 136 Q12 130 0 138 Z" fill="rgba(255,255,255,.18)"/>' +
        ellipse(36, 40, 34, 16, "rgba(255,255,255,.4)") +
        ellipse(68, 34, 30, 18, "rgba(255,255,255,.4)") +
        ellipse(190, 48, 38, 17, "rgba(255,255,255,.32)") +
        ellipse(160, 40, 26, 14, "rgba(255,255,255,.32)") +
        '<path d="M150 58 L138 92 L150 92 L136 126" stroke="#FBBF24" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' +
        [18, 52, 86, 208, 228].map((x, i) =>
          '<path d="M' + x + " " + (70 + i * 12) + " L" + (x - 8) + " " + (96 + i * 12) + '" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-linecap="round"/>'
        ).join("")
      );
    },

    temple(a) {
      return (
        circle(196, 36, 20, "rgba(255,255,255,.6)") +
        rect(0, 140, 240, 40, 0, "rgba(255,255,255,.24)") +
        '<g stroke="rgba(23,32,58,.22)" stroke-width="8" stroke-linecap="round">' +
        '<path d="M18 180 V40 M38 180 V62 M218 180 V48 M200 180 V70"/></g>' +
        '<g stroke="rgba(23,32,58,.12)" stroke-width="12" stroke-linecap="round">' +
        '<path d="M18 120 H38 M218 128 H200 M18 76 H38 M218 88 H200"/></g>' +
        '<path d="M76 52 H164 M84 62 H156" stroke="rgba(239,68,68,.55)" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M88 62 V74 M152 62 V74" stroke="rgba(239,68,68,.55)" stroke-width="5"/>' +
        ellipse(120, 146, 76, 10, "rgba(255,255,255,.18)")
      );
    },

    runway(a) {
      return (
        '<path d="M20 0 L88 132 L0 180 L0 0 Z" fill="rgba(255,255,255,.3)"/>' +
        '<path d="M220 0 L152 132 L240 180 L240 0 Z" fill="rgba(255,255,255,.3)"/>' +
        '<path d="M0 150 H240" stroke="rgba(255,255,255,.5)" stroke-width="3"/>' +
        '<path d="M0 164 H240" stroke="rgba(255,255,255,.28)" stroke-width="2"/>' +
        [26, 58, 190, 218].map((x, i) =>
          circle(x, 22 + (i % 2) * 8, 2.4, "rgba(255,255,255,.9)") +
          '<path d="M' + x + " " + (26 + (i % 2) * 8) + " v6\" stroke=\"rgba(255,255,255,.5)\" stroke-width=\"1.4\"/>"
        ).join("") +
        '<g transform="translate(120 30)">' +
        '<path d="M0 0 V-14" stroke="rgba(251,191,36,.65)" stroke-width="2"/>' +
        '<ellipse cx="0" cy="0" rx="22" ry="6" fill="none" stroke="rgba(251,191,36,.8)" stroke-width="3"/>' +
        "</g>"
      );
    },

    pool(a) {
      return (
        '<path d="M0 128 H240 V180 H0 Z" fill="rgba(14,165,233,.22)"/>' +
        '<path d="M0 136 Q30 128 60 136 T120 136 T180 136 T240 136" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="3"/>' +
        '<path d="M0 152 Q30 144 60 152 T120 152 T180 152 T240 152" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3"/>' +
        '<g stroke="rgba(255,255,255,.3)" stroke-width="1.5">' +
        '<path d="M0 30 H240 M0 62 H240 M0 94 H240"/><path d="M48 0 V122 M120 0 V122 M192 0 V122"/></g>' +
        circle(202, 34, 20, "rgba(255,255,255,.65)") +
        '<g transform="translate(34 44) rotate(-14)">' + circle(0, 0, 18, "rgba(255,255,255,.25)", "rgba(255,255,255,.7)", 4) + "</g>"
      );
    },

    mansion(a) {
      return (
        rect(0, 0, 240, 180, 0, "rgba(10,12,28,.28)") +
        rect(14, 26, 58, 128, 4, "rgba(10,12,28,.35)", "rgba(255,255,255,.2)", 2) +
        rect(24, 36, 38, 62, 2, "rgba(255,214,120,.22)") +
        rect(24, 108, 38, 36, 2, "rgba(255,214,120,.12)") +
        rect(168, 26, 58, 128, 4, "rgba(10,12,28,.35)", "rgba(255,255,255,.2)", 2) +
        rect(178, 36, 38, 62, 2, "rgba(255,214,120,.22)") +
        rect(178, 108, 38, 36, 2, "rgba(255,214,120,.12)") +
        '<path d="M120 0 V26" stroke="rgba(255,255,255,.35)" stroke-width="2"/>' +
        circle(120, 34, 8, "rgba(255,214,120,.65)") +
        circle(120, 34, 22, "rgba(255,214,120,.12)") +
        '<path d="M86 30 H154" stroke="rgba(255,255,255,.25)" stroke-width="2"/>' +
        ellipse(120, 150, 86, 16, "rgba(255,255,255,.10)")
      );
    },

    portal(a) {
      return (
        [66, 48, 30].map((r, i) =>
          '<circle cx="120" cy="84" r="' + r + '" fill="none" stroke="rgba(255,255,255,' + (0.16 + i * 0.08) + ')" stroke-width="' + (3 + i) + '"/>'
        ).join("") +
        '<g stroke="rgba(255,255,255,.22)" stroke-width="2">' +
        '<path d="M120 8 V26 M120 142 V160 M44 84 H24 M196 84 H216"/></g>' +
        '<g fill="rgba(255,255,255,.35)">' +
        '<rect x="34" y="24" width="10" height="10" rx="2" transform="rotate(18 39 29)"/>' +
        '<rect x="196" y="38" width="8" height="8" rx="2" transform="rotate(-20 200 42)"/>' +
        '<rect x="205" y="126" width="8" height="8" rx="2" transform="rotate(12 209 130)"/>' +
        '<rect x="24" y="132" width="7" height="7" rx="2" transform="rotate(-14 27 135)"/>' +
        "</g>" +
        '<rect x="0" y="150" width="240" height="30" fill="rgba(255,255,255,.12)"/>'
      );
    },

    lab(a) {
      return (
        '<g stroke="rgba(255,255,255,.25)" stroke-width="1.5">' +
        '<path d="M0 40 H240 M0 84 H240 M0 128 H240"/><path d="M40 0 V150 M90 0 V150 M150 0 V150 M200 0 V150"/></g>' +
        '<g transform="translate(24 62)">' +
        rect(0, 0, 34, 74, 16, "rgba(255,255,255,.25)", "rgba(255,255,255,.55)", 2) +
        rect(6, 26, 22, 40, 11, "rgba(34,211,238,.45)") +
        circle(12, 46, 3, "rgba(255,255,255,.7)") +
        circle(22, 56, 2, "rgba(255,255,255,.7)") +
        "</g>" +
        '<g transform="translate(182 52)">' +
        rect(0, 0, 34, 84, 16, "rgba(255,255,255,.25)", "rgba(255,255,255,.55)", 2) +
        rect(6, 20, 22, 56, 11, "rgba(236,72,153,.4)") +
        circle(14, 40, 3, "rgba(255,255,255,.7)") +
        circle(24, 58, 2, "rgba(255,255,255,.7)") +
        "</g>" +
        '<path d="M0 150 H240" stroke="rgba(255,255,255,.5)" stroke-width="3"/>' +
        circle(120, 24, 2.5, "rgba(255,255,255,.7)")
      );
    }
  };

  /* ---------------- têtes et accessoires ---------------- */

  const HATS = {
    none: {},
    cap: {
      front: (a) =>
        path("M90 56 Q90 28 120 28 Q150 28 150 56 L150 60 L90 60 Z", a.accent, shade(a.accent, -0.3), 2) +
        rect(138, 52, 36, 9, 4.5, shade(a.accent, -0.15), shade(a.accent, -0.35), 2) +
        circle(120, 32, 3.4, "rgba(255,255,255,.7)")
    },
    tophat: {
      front: (a) =>
        rect(80, 32, 80, 8, 4, "#1F2937", "#0F172A", 2) +
        rect(101, 2, 38, 32, 3, "#1F2937", "#0F172A", 2) +
        rect(101, 23, 38, 7, 1, a.accent)
    },
    crown: {
      front: () =>
        path("M92 38 L100 14 L111 30 L120 8 L129 30 L140 14 L148 38 Z", "#FBBF24", "#A16207", 2) +
        rect(92, 36, 56, 6, 2, "#F59E0B", "#A16207", 1.5) +
        circle(107, 33, 3, "#EF4444") +
        circle(120, 31, 3, "#38BDF8") +
        circle(133, 33, 3, "#EF4444")
    },
    hood: {
      back: (a) =>
        path("M84 90 Q78 26 120 22 Q162 26 156 90 L144 90 Q150 50 120 46 Q90 50 96 90 Z", shade(a.shirt, -0.35), shade(a.shirt, -0.55), 2),
      front: (a) =>
        path("M91 50 Q120 38 149 50 L149 60 Q120 52 91 60 Z", shade(a.shirt, -0.2))
    },
    helmet: {
      front: (a) =>
        path("M86 58 Q86 24 120 24 Q154 24 154 58 L154 64 L86 64 Z", a.accent, shade(a.accent, -0.35), 2) +
        rect(112, 24, 16, 40, 5, "rgba(255,255,255,.45)") +
        rect(86, 56, 68, 8, 4, shade(a.accent, -0.2)) +
        circle(120, 40, 4, "rgba(255,255,255,.8)")
    },
    beanie: {
      front: (a) =>
        rect(87, 24, 66, 30, 14, a.accent, shade(a.accent, -0.35), 2) +
        '<path d="M99 26 V50 M108 24 V50 M117 23 V50 M126 24 V50 M135 26 V50" stroke="rgba(255,255,255,.28)" stroke-width="2"/>' +
        circle(120, 20, 8, "#ffffff", "#CBD5E1", 2)
    },
    pirate: {
      front: (a) =>
        path("M74 50 Q90 14 120 14 Q150 14 166 50 Q142 40 120 40 Q98 40 74 50 Z", "#1F2937", "#0B1220", 2) +
        rect(88, 38, 64, 7, 3, a.accent) +
        circle(120, 41, 5, "#F8FAFC") +
        circle(117, 40, 1.3, "#1F2937") +
        circle(123, 40, 1.3, "#1F2937")
    },
    ears: {
      front: (a) =>
        path("M92 44 L96 14 L116 32 Z", a.hair || shade(a.skin, -0.2), shade(a.hair || a.skin, -0.4), 2) +
        path("M148 44 L144 14 L124 32 Z", a.hair || shade(a.skin, -0.2), shade(a.hair || a.skin, -0.4), 2) +
        path("M98 38 L100 24 L108 33 Z", "#F9A8D4") +
        path("M142 38 L140 24 L132 33 Z", "#F9A8D4")
    },
    antennae: {
      front: (a) =>
        '<path d="M106 34 Q98 14 94 6 M134 34 Q142 14 146 6" stroke="#1F2937" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        circle(94, 5, 6, a.accent, "#1F2937", 2) +
        circle(146, 5, 6, a.accent, "#1F2937", 2)
    },
    party: {
      front: (a) =>
        path("M120 2 L104 36 L136 36 Z", a.accent, shade(a.accent, -0.35), 2) +
        '<path d="M112 22 L128 22 M108 30 L132 30" stroke="rgba(255,255,255,.6)" stroke-width="3"/>' +
        circle(120, 3, 6, "#F472B6", "#BE185D", 1.5)
    },
    halo: {
      front: () =>
        ellipse(120, 20, 25, 6, "none", 'stroke="#FBBF24" stroke-width="4"') +
        ellipse(120, 20, 31, 9, "rgba(251,191,36,.18)")
    },
    bunny: {
      front: (a) =>
        '<g transform="rotate(-10 108 18)">' + rect(101, -8, 14, 40, 7, "#ffffff", "#CBD5E1", 2) +
        rect(105, 0, 6, 26, 3, "#F9A8D4") + "</g>" +
        '<g transform="rotate(10 132 18)">' + rect(125, -8, 14, 40, 7, "#ffffff", "#CBD5E1", 2) +
        rect(129, 0, 6, 26, 3, "#F9A8D4") + "</g>"
    },
    chef: {
      front: () =>
        circle(104, 20, 13, "#ffffff", "#CBD5E1", 2) +
        circle(121, 12, 14, "#ffffff", "#CBD5E1", 2) +
        circle(137, 20, 12, "#ffffff", "#CBD5E1", 2) +
        rect(95, 26, 50, 11, 5, "#ffffff", "#CBD5E1", 2)
    },
    straw: {
      front: (a) =>
        ellipse(120, 38, 42, 8, a.accent, 'stroke="' + shade(a.accent, -0.4) + '" stroke-width="2"') +
        path("M98 38 Q98 14 120 14 Q142 14 142 38 Z", a.accent, shade(a.accent, -0.4), 2) +
        rect(98, 30, 44, 6, 2, "#EF4444")
    },
    pig: {
      front: () =>
        path("M92 42 L96 16 L114 32 Z", "#F9A8D4", "#BE185D", 2) +
        path("M148 42 L144 16 L126 32 Z", "#F9A8D4", "#BE185D", 2)
    }
  };

  const FACES = {
    happy: () =>
      rect(108, 57, 6, 8, 3, INK) +
      rect(126, 57, 6, 8, 3, INK) +
      '<path d="M112 74 Q120 82 128 74" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>',
    chill: () =>
      rect(108, 59, 6, 5, 2.5, INK) +
      rect(126, 59, 6, 5, 2.5, INK) +
      '<path d="M114 74 Q120 78 126 74" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>',
    grin: () =>
      rect(108, 57, 6, 9, 3, INK) +
      rect(126, 57, 6, 9, 3, INK) +
      '<path d="M108 72 Q120 88 132 72 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M114 72 V79 M120 72 V81 M126 72 V79" stroke="rgba(23,32,58,.25)" stroke-width="1.4"/>',
    scared: () =>
      circle(111, 61, 5.5, "#ffffff", INK, 2) +
      circle(129, 61, 5.5, "#ffffff", INK, 2) +
      circle(111, 61, 2.3, INK) +
      circle(129, 61, 2.3, INK) +
      ellipse(120, 78, 4.5, 6, "#7F1D1D", 'stroke="' + INK + '" stroke-width="1.6"'),
    angry: () =>
      rect(107, 59, 7, 6, 2, INK) +
      rect(126, 59, 7, 6, 2, INK) +
      '<path d="M104 52 L115 56 M136 52 L125 56" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M112 78 H128" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>',
    monster: () =>
      circle(110, 60, 8, "#ffffff", INK, 2) +
      circle(130, 60, 8, "#ffffff", INK, 2) +
      circle(108, 62, 3.2, INK) +
      circle(132, 62, 3.2, INK) +
      '<path d="M104 72 Q120 90 136 72 Z" fill="#ffffff" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M110 73 L112 82 L117 74 L120 84 L123 74 L128 82 L130 73" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>',
    glow: () =>
      circle(111, 60, 9, "rgba(103,232,249,.35)") +
      circle(129, 60, 9, "rgba(103,232,249,.35)") +
      rect(107, 56, 8, 8, 3, "#ECFEFF") +
      rect(125, 56, 8, 8, 3, "#ECFEFF") +
      '<path d="M113 76 Q120 81 127 76" fill="none" stroke="#ECFEFF" stroke-width="2.4" stroke-linecap="round"/>'
  };

  /* ---------------- personnage ---------------- */

  function avatar(a) {
    const skin = a.skin || "#F3C29B";
    const shirt = a.shirt || "#2F4BFF";
    const pants = a.pants || "#1E293B";
    const hair = a.hair || shade(skin, -0.55);
    const hat = HATS[a.hat] || HATS.none;
    const face = FACES[a.face] || FACES.happy;
    const outline = shade(skin, -0.35);
    const shirtLine = shade(shirt, -0.35);
    const pantsLine = shade(pants, -0.3);

    return (
      '<ellipse cx="120" cy="172" rx="58" ry="7" fill="rgba(15,23,42,.18)"/>' +
      (hat.back ? hat.back(a) : "") +
      rect(95, 134, 21, 34, 6, pants, pantsLine, 2) +
      rect(124, 134, 21, 34, 6, pants, pantsLine, 2) +
      rect(93, 162, 25, 10, 4, shade(pants, -0.45), pantsLine, 2) +
      rect(122, 162, 25, 10, 4, shade(pants, -0.45), pantsLine, 2) +
      rect(71, 92, 14, 44, 7, shirt, shirtLine, 2) +
      rect(155, 92, 14, 44, 7, shirt, shirtLine, 2) +
      circle(78, 139, 8, skin, outline, 2) +
      circle(162, 139, 8, skin, outline, 2) +
      rect(88, 88, 64, 47, 10, shirt, shirtLine, 2) +
      rect(88, 126, 64, 7, 2, shade(shirt, -0.2)) +
      circle(120, 108, 9, "rgba(255,255,255,.22)") +
      path("M116 108 L120 103 L124 108 L120 113 Z", "rgba(255,255,255,.55)") +
      rect(97, 36, 46, 10, 6, hair) +
      rect(91, 36, 58, 52, 15, skin, outline, 2) +
      rect(91, 36, 58, 12, 8, hair) +
      (hat.front ? hat.front(a) : "") +
      '<g>' + face() + "</g>" +
      (a.hat === "pig"
        ? ellipse(120, 78, 14, 10, "#F9A8D4", 'stroke="#BE185D" stroke-width="2"') +
          circle(115, 77, 2, "#9D174D") +
          circle(125, 77, 2, "#9D174D")
        : "")
    );
  }

  /* ---------------- objets tenus ---------------- */

  const PROPS = {
    none: () => "",
    sword: () =>
      '<g transform="translate(166 116) rotate(-16)">' +
      rect(-4, -44, 8, 54, 3, "#E2E8F0", "#64748B", 2) +
      path("M-4 -44 L0 -56 L4 -44 Z", "#E2E8F0", "#64748B", 2) +
      rect(-12, 8, 24, 6, 3, "#F59E0B", "#B45309", 2) +
      rect(-3, 14, 6, 16, 2, "#7C3AED", "#5B21B6", 2) +
      "</g>",
    pizza: () =>
      '<g transform="translate(166 108) rotate(12)">' +
      path("M0 0 L38 10 L17 44 Z", "#FBBF24", "#B45309", 2) +
      path("M4 6 L33 12 L17 38 Z", "#FDE68A") +
      path("M-1 1 L6 -1 L5 6 Z", "#D97706") +
      circle(22, 20, 3.2, "#EF4444") +
      circle(13, 25, 3, "#EF4444") +
      circle(24, 31, 2.8, "#EF4444") +
      "</g>",
    flashlight: () =>
      '<g transform="translate(164 108) rotate(14)">' +
      path("M0 8 L58 -12 L58 38 L0 26 Z", "rgba(255,244,180,.45)") +
      rect(0, 6, 14, 24, 4, "#334155", "#0F172A", 2) +
      rect(12, 10, 8, 16, 2, "#FBBF24", "#B45309", 2) +
      "</g>",
    rod: () =>
      '<g transform="translate(158 142) rotate(-38)">' +
      '<path d="M0 0 L62 -34" stroke="#8B5E3C" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M62 -34 Q78 -8 70 22" stroke="rgba(255,255,255,.75)" stroke-width="1.6" fill="none"/>' +
      '<path d="M70 22 q-6 4 -2 10" stroke="rgba(255,255,255,.75)" stroke-width="1.6" fill="none"/>' +
      rect(-6, -4, 14, 8, 4, "#475569", "#1E293B", 2) +
      "</g>",
    bee: () =>
      '<g transform="translate(182 86)">' +
      circle(-13, -12, 7, "rgba(255,255,255,.45)") +
      circle(13, -12, 7, "rgba(255,255,255,.45)") +
      ellipse(0, 0, 13, 10, "#FACC15", 'stroke="#1F2937" stroke-width="2"') +
      rect(-5, -10, 3, 20, 1.5, "#1F2937") +
      rect(3, -9, 3, 18, 1.5, "#1F2937") +
      circle(11, -3, 1.6, "#1F2937") +
      "</g>",
    key: () =>
      '<g transform="translate(180 104) rotate(12)">' +
      circle(0, 0, 11, "none", "#F59E0B", 6) +
      rect(-3, 10, 6, 22, 2, "#F59E0B") +
      rect(3, 24, 9, 5, 1.5, "#F59E0B") +
      rect(3, 16, 7, 5, 1.5, "#F59E0B") +
      "</g>",
    coin: () =>
      '<g transform="translate(180 126)">' +
      circle(0, 8, 13, "#F59E0B", "#B45309", 2) +
      circle(-6, 0, 13, "#FBBF24", "#B45309", 2) +
      circle(2, -8, 13, "#FCD34D", "#B45309", 2) +
      '<path d="M2 -15 L4 -10 L9 -10 L5 -6 L7 -1 L2 -4 L-3 -1 L-1 -6 L-5 -10 L0 -10 Z" fill="#B45309"/>' +
      "</g>",
    balloon: () =>
      '<g transform="translate(188 62) rotate(8)">' +
      '<path d="M0 16 Q-6 36 2 52" stroke="rgba(23,32,58,.5)" stroke-width="1.6" fill="none"/>' +
      ellipse(0, 0, 15, 18, "#F472B6", 'stroke="#BE185D" stroke-width="2"') +
      path("M-2 18 L2 22 L-3 21 Z", "#BE185D") +
      ellipse(-5, -6, 4, 6, "rgba(255,255,255,.5)") +
      "</g>",
    flower: () =>
      '<g transform="translate(184 96) rotate(8)">' +
      '<path d="M0 12 Q-4 34 0 48" stroke="#15803D" stroke-width="3" fill="none"/>' +
      circle(-10, 2, 7, "#F9A8D4") +
      circle(10, 2, 7, "#F9A8D4") +
      circle(0, -9, 7, "#F9A8D4") +
      circle(0, 12, 7, "#F9A8D4") +
      circle(0, 2, 6, "#FBBF24", "#B45309", 1.5) +
      "</g>",
    bat: () =>
      '<g transform="translate(168 140) rotate(-22)">' +
      '<path d="M0 0 L6 -26 L16 -80 Q20 -90 26 -84 Q32 -78 27 -68 L20 -28 L16 0 Z" fill="#C28B4E" stroke="#7C4A1E" stroke-width="2"/>' +
      rect(-4, -4, 24, 10, 4, "#7C4A1E", "#4A2A10", 2) +
      "</g>",
    knife: () =>
      '<g transform="translate(172 118) rotate(-12)">' +
      path("M0 0 L38 -8 L40 4 L4 12 Z", "#E2E8F0", "#64748B", 2) +
      rect(-14, -2, 14, 12, 3, "#7C3AED", "#4C1D95", 2) +
      "</g>",
    orb: (a) =>
      '<g transform="translate(182 90)">' +
      circle(0, 0, 26, "rgba(255,255,255,.14)") +
      '<circle cx="0" cy="0" r="17" fill="url(#orb-' + (a._id || "x") + ')"/>' +
      '<ellipse cx="0" cy="0" rx="26" ry="8" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2" transform="rotate(-16)"/>' +
      circle(-5, -5, 4, "rgba(255,255,255,.7)") +
      "</g>",
    pet: () =>
      '<g transform="translate(44 146)">' +
      '<ellipse cx="14" cy="24" rx="24" ry="5" fill="rgba(15,23,42,.15)"/>' +
      rect(0, 8, 32, 20, 8, "#FFB86B", "#B45309", 2) +
      rect(20, 2, 20, 18, 8, "#FFD1A1", "#B45309", 2) +
      path("M22 4 L26 -6 L31 4 Z", "#FFB86B", "#B45309", 2) +
      path("M36 4 L40 -6 L45 4 Z", "#FFB86B", "#B45309", 2) +
      circle(27, 10, 1.8, INK) +
      circle(35, 10, 1.8, INK) +
      circle(31, 15, 1.8, INK) +
      rect(-4, 14, 8, 4, 2, "#FFB86B") +
      "</g>"
  };

  function build(card) {
    const a = Object.assign({}, card.art || {});
    a._id = card.id;
    const theme = a.scene || "town";
    const bg1 = (a.bg && a.bg[0]) || "#E0F2FE";
    const bg2 = (a.bg && a.bg[1]) || "#BAE6FD";
    const accent = a.accent || "#38BDF8";
    const scene = (SCENES[theme] || SCENES.town)(a);
    const prop = (PROPS[a.prop] || PROPS.none)(a);
    const dark = [bg1, bg2].every((c) => {
      const h = c.replace("#", "");
      const n = parseInt(h, 16);
      return ((n >> 16) & 255) * 0.3 + ((n >> 8) & 255) * 0.6 + (n & 255) * 0.1 < 130;
    });

    return (
      '<svg viewBox="0 0 240 180" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
      "<defs>" +
      '<linearGradient id="bg-' + card.id + '" x1="0" y1="0" x2="0.35" y2="1">' +
      '<stop offset="0" stop-color="' + bg1 + '"/><stop offset="1" stop-color="' + bg2 + '"/>' +
      "</linearGradient>" +
      '<radialGradient id="orb-' + card.id + '" cx="35%" cy="30%">' +
      '<stop offset="0" stop-color="#ffffff"/><stop offset="0.5" stop-color="' + accent + '"/>' +
      '<stop offset="1" stop-color="' + shade(accent, -0.45) + '"/>' +
      "</radialGradient>" +
      '<radialGradient id="lit-' + card.id + '" cx="50%" cy="46%" r="55%">' +
      '<stop offset="0" stop-color="rgba(255,255,255,.55)"/><stop offset="1" stop-color="rgba(255,255,255,0)"/>' +
      "</radialGradient>" +
      "</defs>" +
      '<rect width="240" height="180" fill="url(#bg-' + card.id + ')"/>' +
      scene +
      '<ellipse cx="120" cy="96" rx="92" ry="76" fill="url(#lit-' + card.id + ')"/>' +
      '<g>' + avatar(a) + "</g>" +
      prop +
      (dark ? '<rect width="240" height="180" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="2"/>' : "") +
      "</svg>"
    );
  }

  window.TCG_ART = {
    photo(card) {
      return PHOTOS[card.id] || "";
    },
    svg(card) {
      const shot = card.shot || window.TCG_ART.photo(card);
      if (shot) {
        return '<img class="game-photo" src="' + shot + '" alt="" aria-hidden="true" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-card-id="' + card.id + '">';
      }
      if (!cache.has(card.id)) cache.set(card.id, build(card));
      return cache.get(card.id);
    }
  };

  /* Si une vignette distante manque, la carte garde son illustration SVG. */
  document.addEventListener(
    "error",
    (event) => {
      const img = event.target;
      if (!img || img.tagName !== "IMG" || !img.classList.contains("game-photo") || img.dataset.fallback === "1") return;
      img.dataset.fallback = "1";
      const card = TCG_BY_ID[img.dataset.cardId];
      if (!card) return;
      const holder = document.createElement("span");
      holder.innerHTML = build(card);
      const svg = holder.firstElementChild;
      if (svg) img.replaceWith(svg);
    },
    true
  );
})();
