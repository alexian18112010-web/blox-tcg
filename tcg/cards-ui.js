/* Blox TCG — rendu des cartes. */

(function () {
  "use strict";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function icon(name, cls) {
    return '<svg class="icon' + (cls ? " " + cls : "") + '" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>';
  }

  function tix(cls) {
    return '<img class="tixlogo' + (cls ? " " + cls : "") + '" src="assets/tix.png" alt="tix" width="142" height="72" decoding="async">';
  }

  /* Petit sigle de finition, dessiné pour rester lisible sur la vignette. */
  function variantGlyph(key) {
    if (key === "fire") return icon("flame", "varico");
    if (key === "rainbow") return icon("sparkles", "varico");
    if (key === "water") {
      return '<svg class="varico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.6c3.6 4.3 6.2 7.4 6.2 10.5a6.2 6.2 0 0 1-12.4 0c0-3.1 2.6-6.2 6.2-10.5Z"/></svg>';
    }
    return (
      '<svg class="varico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M6 3h12l3 6-9 12L3 9Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>' +
      '<path d="M3 9h18M9 3l-3 6 6 12 6-12-3-6" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/>' +
      "</svg>"
    );
  }

  function tags(attack) {
    return tcgEffectParts(attack).map((part) => part.tag).join(" · ");
  }

  function attackRow(attack) {
    const fx = tags(attack);
    return (
      '<li class="atk">' +
      '<span class="atk__cost" aria-label="Coût : ' + attack.cost + (attack.cost > 1 ? " points" : " point") + " d'énergie\">" + attack.cost + "</span>" +
      '<span class="atk__main">' +
      '<span class="atk__name" data-no-i18n>' + attack.name + "</span>" +
      (fx ? '<span class="atk__fx">' + fx + "</span>" : '<span class="atk__fx atk__fx--plain">Dégâts purs</span>') +
      "</span>" +
      '<span class="atk__dmg">' + (attack.power > 0 ? attack.power : "—") + "</span>" +
      "</li>"
    );
  }

  function statusChips(unit) {
    if (!unit) return "";
    const chips = [];
    if (unit.shield > 0) {
      chips.push('<span class="status status--shield" title="Bouclier : absorbe les dégâts" aria-label="Bouclier : ' + unit.shield + '">' + icon("shield") + unit.shield + "</span>");
    }
    if (unit.burn) {
      chips.push('<span class="status status--burn" title="Brûlure" aria-label="Brûlure : ' + unit.burn.amount + ' dégâts">' + icon("flame") + unit.burn.amount + "</span>");
    }
    if (unit.rage > 0) {
      chips.push('<span class="status status--rage" title="Rage : dégâts bonus" aria-label="Rage : plus ' + unit.rage + ' dégâts">' + icon("swords") + "+" + unit.rage + "</span>");
    }
    if (unit.weak) {
      chips.push('<span class="status status--weak" title="Affaibli" aria-label="Affaibli : moins ' + unit.weak.amount + ' dégâts">' + icon("down") + unit.weak.amount + "</span>");
    }
    return chips.join("");
  }

  function card(cardData, opts) {
    const options = opts || {};
    const family = TCG_FAMILIES[cardData.family];
    const rarity = TCG_RARITIES[cardData.rarity];
    const variantKey = options.variant && TCG_VARIANTS[options.variant] ? options.variant : "";
    const variant = variantKey ? TCG_VARIANTS[variantKey] : null;
    const series = (typeof TCG_SERIES !== "undefined" && TCG_SERIES[cardData.series]) || { total: TCG_SET.total, code: TCG_SET.code };
    const hp = options.hp == null ? cardData.hp : options.hp;
    const maxHp = options.maxHp || cardData.hp;
    const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
    const low = pct <= 30;
    const statuses = options.statuses || "";

    return (
      '<article class="card' + (options.battle ? " card--battle" : "") + (low ? " is-low" : "") +
      (variant ? " card--var card--var-" + variantKey : "") + '" ' +
      'data-family="' + cardData.family + '" data-rarity="' + cardData.rarity + '" ' +
      (variant ? 'data-variant="' + variantKey + '" ' : "") +
      'style="--tc:' + family.color + ";--tcs:" + family.soft + ";--tci:" + family.ink + ";--rc:" + rarity.color +
      (variant ? ";--vc:" + variant.color : "") + '">' +
      '<div class="card__band">' +
      '<span class="card__fam">' + icon(family.icon) + family.name + "</span>" +
      '<span class="card__rar"><i></i>' + rarity.name + "</span>" +
      "</div>" +
      '<div class="card__art">' +
      TCG_ART.svg(cardData) +
      (cardData.rarity === "promo" ? '<span class="card__promo">Promo OG</span>' : "") +
      (variant ? '<span class="card__var">' + variantGlyph(variantKey) + "<span>" + variant.name + "</span></span>" : "") +
      '<span class="card__no">#' + cardData.no + "</span>" +
      (Number(options.copies) > 1
        ? '<span class="card__copies" title="' + options.copies + ' exemplaires" aria-label="' + options.copies + ' exemplaires">×' + options.copies + "</span>"
        : "") +
      (statuses ? '<div class="card__status">' + statuses + "</div>" : "") +
      "</div>" +
      '<div class="card__body">' +
      '<div class="card__title">' +
      '<h3 class="card__name" data-no-i18n>' + cardData.name + "</h3>" +
      '<span class="card__hp" title="Points de vie">' + icon("heart") + "<b>" + hp + "</b></span>" +
      "</div>" +
      '<p class="card__tag" data-no-i18n>' + cardData.tagline + "</p>" +
      '<div class="card__bar" role="presentation"><i style="width:' + pct + '%"></i></div>' +
      '<ul class="card__attacks">' + cardData.attacks.map(attackRow).join("") + "</ul>" +
      '<div class="card__passive" title="' + cardData.passive.name + ' : ' + cardData.passive.text + '">' +
      '<span class="card__passive-k">Passif</span>' +
      '<span class="card__passive-n" data-no-i18n>' + cardData.passive.name + "</span>" +
      "</div>" +
      "</div>" +
      '<div class="card__foot"><span>#' + cardData.no + " / " + series.total + "</span><span>" + series.code + "</span></div>" +
      "</article>"
    );
  }

  function details(cardData, opts) {
    const options = opts || {};
    const family = TCG_FAMILIES[cardData.family];
    const rarity = TCG_RARITIES[cardData.rarity];
    const variant = options.variant && TCG_VARIANTS[options.variant] ? TCG_VARIANTS[options.variant] : null;
    const series = (typeof TCG_SERIES !== "undefined" && TCG_SERIES[cardData.series]) || { name: TCG_SET.name, short: TCG_SET.name, color: "#2F4BFF" };
    return (
      '<div class="detail">' +
      '<div class="detail__eyebrow"><span class="tag tag--fam" style="--tag:' + family.color + '">' + icon(family.icon) + family.name + "</span>" +
      '<span class="tag tag--fam" style="--tag:' + series.color + '">' + esc(series.short) + "</span>" +
      '<span class="tag tag--rar" style="--tag:' + rarity.color + '"><i></i>' + rarity.name + "</span>" +
      (variant ? '<span class="tag tag--var" style="--tag:' + variant.color + '">' + variant.name + "</span>" : "") +
      "</div>" +
      "<h2 class=\"detail__name\" data-no-i18n>" + cardData.name + "</h2>" +
      '<p class="detail__tagline" data-no-i18n>' + cardData.tagline + "</p>" +
      (options.versions || "") +
      '<div class="detail__stats">' +
      '<div><span>Points de vie</span><b>' + cardData.hp + "</b></div>" +
      '<div><span>Famille</span><b>' + family.name + "</b></div>" +
      '<div><span>Numéro</span><b>#' + cardData.no + " · " + esc(series.short) + "</b></div>" +
      "</div>" +
      '<div class="detail__passive"><span>Passif · ' + cardData.passive.name + "</span><p>" + cardData.passive.text + "</p></div>" +
      (variant
        ? '<div class="detail__variant" style="--vc:' + variant.color + '"><span>Finition · ' + variant.name + "</span><p>" + variant.effect + "</p></div>"
        : "") +
      '<div class="detail__atks">' +
      cardData.attacks
        .map(
          (attack) =>
            '<div class="detail__atk">' +
            '<span class="atk__cost" aria-label="Coût : ' + attack.cost + (attack.cost > 1 ? " points" : " point") + " d'énergie\">" + attack.cost + "</span>" +
            '<div class="detail__atk-main">' +
            '<div class="detail__atk-head"><b data-no-i18n>' + attack.name + "</b><span>" + (attack.power > 0 ? attack.power + " dégâts" : "Soin") + "</span></div>" +
            "<p>" + tcgAttackText(attack) + "</p>" +
            "</div>" +
            "</div>"
        )
        .join("") +
      "</div>" +
      '<p class="detail__quote" data-no-i18n>' + cardData.quote + "</p>" +
      '<div class="detail__actions"></div>' +
      "</div>"
    );
  }

  function boosterSlots(user, max) {
    const total = Math.max(0, Number(user && user.boosters) || 0);
    const stock = Math.min(total, max);
    let html = '<div class="booster-slots" role="group" aria-label="Boosters prêts : ' + (total > max ? total : total + " sur " + max) + '">';
    for (let i = 0; i < max; i += 1) {
      if (i < stock) {
        html +=
          '<button type="button" class="booster-slot is-ready" data-pack-buy="lobby" title="Ouvrir un booster" aria-label="Ouvrir un booster">' +
          '<img src="assets/booster-pack.png" alt="" aria-hidden="true" decoding="async">' +
          "</button>";
      } else {
        html +=
          '<span class="booster-slot is-empty" aria-hidden="true">' +
          '<img src="assets/booster-pack.png" alt="" decoding="async">' +
          '<span class="booster-slot__lock">' + icon("lock") + "</span></span>";
      }
    }
    return html + "</div>";
  }

  window.TCGUI = {
    icon: icon,
    tix: tix,
    card: card,
    details: details,
    statusChips: statusChips,
    boosterSlots: boosterSlots
  };
})();
