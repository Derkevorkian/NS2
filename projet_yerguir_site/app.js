/**
 * ============================================================================
 * PROJET YERGUIR — LOGIQUE D'INTERFACE, PHOTOS RÉELLES & MODALE (app.js)
 * ============================================================================
 */

(function () {
  "use strict";

  const data = window.PROJET_YERGUIR_DATA;
  if (!data) {
    console.error("PROJET_YERGUIR_DATA introuvable. Vérifiez que data.js est bien chargé.");
    return;
  }

  const PHOTO_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

  /* ------------------------------------------------------------------------
     1. CHARGEMENT INTELLIGENT DES VRAIES PHOTOS (GLISSER-DÉPOSER)
     Tente .jpg, .jpeg, .png, .webp depuis `photoBase`. Si aucun fichier n'est
     encore déposé dans assets/photos/, affiche le placeholder éditorial propre.
     ------------------------------------------------------------------------ */
  function attachPhotoSlot(slotEl, imgEl, photoBase) {
    if (!slotEl || !imgEl) return;

    slotEl.classList.remove("has-photo");
    slotEl.classList.add("is-empty");

    if (!photoBase) return;

    // Si l'utilisateur a renseigné un chemin complet avec extension (ex: .jpg)
    const hasExt = /\.(jpe?g|png|webp|avif)$/i.test(photoBase);
    const candidates = hasExt
      ? [photoBase]
      : PHOTO_EXTENSIONS.map((ext) => `${photoBase}${ext}`);

    let idx = 0;

    imgEl.onload = function () {
      slotEl.classList.remove("is-empty");
      slotEl.classList.add("has-photo");
    };

    imgEl.onerror = function () {
      idx += 1;
      if (idx < candidates.length) {
        imgEl.src = candidates[idx];
      } else {
        slotEl.classList.remove("has-photo");
        slotEl.classList.add("is-empty");
      }
    };

    imgEl.src = candidates[0];
  }

  /* ------------------------------------------------------------------------
     2. INJECTION DES CONTENUS DEPUIS data.js
     ------------------------------------------------------------------------ */
  function hydrateContent() {
    // Logos identitaires (Projet Yerguir en premier plan, Nor Seround discret en footer)
    const headerLogo = document.getElementById("header-logo");
    if (headerLogo && data.assets.logoPrimary) headerLogo.src = data.assets.logoPrimary;

    const heroLogo = document.getElementById("hero-logo-badge");
    if (heroLogo && data.assets.logoPrimary) heroLogo.src = data.assets.logoPrimary;

    const badgeImg = document.getElementById("badge-yerguir-img");
    if (badgeImg && data.assets.logoPrimary) badgeImg.src = data.assets.logoPrimary;

    const footerPrimaryLogo = document.getElementById("footer-primary-logo");
    if (footerPrimaryLogo && data.assets.logoPrimary) footerPrimaryLogo.src = data.assets.logoPrimary;

    const footerOrgLogo = document.getElementById("footer-org-logo");
    if (footerOrgLogo && data.assets.logoOrganization) footerOrgLogo.src = data.assets.logoOrganization;

    // Hero
    setText("hero-eyebrow", data.hero.eyebrow);
    setText("hero-armenian", data.hero.armenianSubtitle);
    setText("hero-subtitle", data.hero.subtitle);
    setText("#hero-primary-cta span", data.hero.primaryCta, true);
    setText("#hero-secondary-cta span", data.hero.secondaryCta, true);

    setupHeroImage();

    const metaStrip = document.getElementById("hero-meta-strip");
    if (metaStrip && Array.isArray(data.hero.metadataStrip)) {
      metaStrip.innerHTML = data.hero.metadataStrip
        .map(
          (item) => `
          <div class="meta-item">
            <span class="meta-label">${escapeHtml(item.label)}</span>
            <span class="meta-value">${escapeHtml(item.value)}</span>
          </div>`
        )
        .join("");
    }

    // Section 01 : À propos / Le Projet (mise en page préservée)
    setText("about-eyebrow", data.about.eyebrow);
    setText("about-title", data.about.title);
    setText("about-lead", data.about.lead);

    const paragraphsEl = document.getElementById("about-paragraphs");
    if (paragraphsEl) {
      paragraphsEl.innerHTML = data.about.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }

    setText("about-quote-text", `« ${data.about.quote.text} »`);
    setText("about-quote-author", data.about.quote.author);

    attachPhotoSlot(
      document.getElementById("mission-photo-slot"),
      document.getElementById("mission-photo"),
      data.assets.missionPhotoBase
    );

    const statsEl = document.getElementById("about-stats");
    if (statsEl) {
      statsEl.innerHTML = data.about.stats
        .map(
          (st) => `
          <div class="stat-item">
            <span class="stat-value">${escapeHtml(st.value)}</span>
            <span class="stat-label">${escapeHtml(st.label)}</span>
          </div>`
        )
        .join("");
    }

    const pillarsEl = document.getElementById("about-pillars");
    if (pillarsEl) {
      pillarsEl.innerHTML = data.about.pillars
        .map(
          (pillar) => `
          <article class="pillar-card">
            <div class="pillar-top">
              <span class="pillar-index">${escapeHtml(pillar.index)}</span>
              <span class="mono-tag">${escapeHtml(pillar.tag)}</span>
            </div>
            <h3 class="pillar-title">${escapeHtml(pillar.title)}</h3>
            <p class="pillar-desc">${escapeHtml(pillar.description)}</p>
          </article>`
        )
        .join("");
    }

    // Section 02 : Soutenir (HelloAsso)
    setText("support-eyebrow", data.support.eyebrow);
    setText("support-title", data.support.title);
    setText("support-desc", data.support.description);
    setText("support-cerfa", data.support.cerfaNote);
    setText("support-cta-label", data.support.ctaLabel);
    setText("support-cta-subtext", data.support.ctaSubtext);

    setupDonationSimulator();

    // Section 03 : Projet Yerguir 2027
    const ed = data.edition2027;
    setText("teaser-eyebrow", ed.eyebrow);
    setText("teaser-badge", ed.badge);
    setText("teaser-title", ed.title);
    setText("teaser-subtitle", ed.subtitle);
    setText("teaser-summary", ed.summary);
    setText("teaser-details", ed.detailsPlaceholder);
    setText("teaser-status-label", ed.statusLabel);
    setText("teaser-status-value", ed.statusValue);

    attachPhotoSlot(
      document.getElementById("teaser-photo-slot"),
      document.getElementById("teaser-photo"),
      data.assets.teaser2027PhotoBase
    );

    const specsEl = document.getElementById("teaser-highlights");
    if (specsEl) {
      specsEl.innerHTML = ed.highlights
        .map(
          (h) => `
          <div class="spec-item">
            <span class="spec-label">${escapeHtml(h.label)}</span>
            <span class="spec-value">${escapeHtml(h.value)}</span>
          </div>`
        )
        .join("");
    }

    const roadmapEl = document.getElementById("teaser-roadmap");
    if (roadmapEl) {
      roadmapEl.innerHTML = ed.roadmap
        .map(
          (r) => `
          <li class="roadmap-item">
            <span class="roadmap-step">${escapeHtml(r.step)}</span>
            <span class="roadmap-label">${escapeHtml(r.label)}</span>
          </li>`
        )
        .join("");
    }

    // Footer & Liens externes
    setText("footer-tagline", data.meta.tagline);
    setText("footer-legal", data.footer.legalNote);

    const igPy = document.getElementById("footer-ig-py");
    if (igPy) igPy.href = data.links.instagramProjetYerguir;
    const igNs = document.getElementById("footer-ig-ns");
    if (igNs && data.links.instagramNorSeround) igNs.href = data.links.instagramNorSeround;
    const hOrg = document.getElementById("header-org-link");
    if (hOrg && data.links.norSeroundSite) hOrg.href = data.links.norSeroundSite;
    const hOrgLogo = document.getElementById("header-org-logo");
    if (hOrgLogo && data.assets.logoOrganization) hOrgLogo.src = data.assets.logoOrganization;

    const nsLink = document.getElementById("footer-norseround");
    if (nsLink) nsLink.href = data.links.norSeroundSite;

    const hmLink = document.getElementById("footer-haiastan");
    if (hmLink) hmLink.href = data.links.haiastanMedia;

    // E-mail de contact (pied de page)
    const email = (data.links.contactEmail || "").trim();
    const emailLink = document.getElementById("footer-email");
    if (emailLink) {
      if (email) {
        emailLink.href = `mailto:${email}`;
        emailLink.textContent = email;
      } else {
        emailLink.closest("li")?.remove();
      }
    }

    // Bouton « Devenir bénévole » (PY 2027)
    const vol = ed.volunteer || {};
    const volBox = document.getElementById("volunteer-cta");
    const volLink = document.getElementById("volunteer-link");
    if (volBox && volLink) {
      if (email && vol.label) {
        setText("volunteer-text", vol.text);
        setText("volunteer-label", vol.label);
        volLink.href = `mailto:${email}?subject=${encodeURIComponent(vol.subject || "Candidature Bénévole PY 2027")}`;
      } else {
        volBox.remove();
      }
    }

    // Année du copyright toujours à jour
    setText("current-year", String(new Date().getFullYear()));

    // Logos : pas d'icône d'image cassée si un fichier manque
    ["header-logo", "hero-logo-badge", "badge-yerguir-img", "footer-primary-logo", "footer-org-logo", "header-org-logo"]
      .forEach((id) => guardImage(document.getElementById(id)));

    renderLegal();

    // HelloAsso Links
    configureHelloAssoLinks();

    // Archives & Instagram
    renderArchives("all");
    setupTimelineControls();
    renderInstagramStrip();
    renderGallery();
    setupMobileMore();
  }

  /* Mobile : contenus secondaires repliés derrière un bouton « Lire la suite » */
  function setupMobileMore() {
    document.querySelectorAll("[data-m-more]").forEach((el) => {
      if (el.nextElementSibling && el.nextElementSibling.classList.contains("m-more-btn")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "m-more-btn";
      btn.setAttribute("aria-expanded", "false");
      btn.innerHTML = `<span>${el.getAttribute("data-m-more") || "Lire la suite"}</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
      btn.addEventListener("click", () => {
        el.classList.add("is-open");
        // Le bouton disparaît : on place le focus sur le texte déplié
        // pour que la navigation au clavier ne reparte pas du début.
        el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
        btn.remove();
      });
      el.after(btn);
    });
  }

  /* ------------------------------------------------------------------------
     3. CONFIGURATION INTELLIGENTE DU LIEN HELLOASSO
     ------------------------------------------------------------------------ */
  function configureHelloAssoLinks() {
    const url = (data.links.helloAsso || "#helloasso").trim();
    const isExternal = /^https?:\/\//i.test(url);
    const notice = document.getElementById("helloasso-notice");
    const links = document.querySelectorAll(".js-helloasso-link");

    links.forEach((el) => {
      el.setAttribute("href", url);
      if (isExternal) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.removeAttribute("target");
        el.removeAttribute("rel");
        el.addEventListener("click", function (e) {
          if (notice) notice.hidden = false;
          const target = document.getElementById("soutenir");
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
            history.replaceState(null, "", "#helloasso");
          }
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     3 bis. HERO : PHOTO TATIK-PAPIK AVEC REPLI AUTOMATIQUE + CRÉDIT
     ------------------------------------------------------------------------ */
  function setupHeroImage() {
    const heroBg = document.getElementById("hero-bg-img");
    if (!heroBg) return;
    const { heroBg: src, heroFallback, heroAlt, heroCredit } = data.assets;

    if (heroAlt) heroBg.alt = heroAlt;
    heroBg.onerror = function () {
      if (heroFallback && !heroBg.dataset.fallback && heroBg.getAttribute("src") !== heroFallback) {
        heroBg.dataset.fallback = "1";
        heroBg.alt = "Hauts plateaux d'Arménie et mont Ararat";
        heroBg.src = heroFallback;
      } else {
        // Plus aucune image : on la masque, le fond dégradé du Hero prend le relais
        heroBg.onerror = null;
        heroBg.hidden = true;
        heroBg.closest(".hero-media")?.classList.add("is-image-missing");
      }
    };
    if (src && heroBg.getAttribute("src") !== src) heroBg.src = src;
    // L'image a pu échouer avant que le gestionnaire ne soit posé
    if (heroBg.complete && heroBg.naturalWidth === 0) heroBg.onerror();

    const credit = document.getElementById("hero-credit");
    if (credit && heroCredit) {
      credit.textContent = heroCredit;
      credit.hidden = false;
    }
  }

  /* ------------------------------------------------------------------------
     3 ter. SIMULATEUR DE DON (66 %) EN TEMPS RÉEL
     ------------------------------------------------------------------------ */
  const euro = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });

  function formatEuro(value) {
    // Pas de décimales inutiles : 34 € et non 34,00 €
    const rounded = Math.round(value * 100) / 100;
    return euro.format(rounded).replace(/ | /g, " ");
  }

  function parseAmount(raw) {
    const cleaned = String(raw || "")
      .replace(/\s|€/g, "")
      .replace(",", ".");
    if (!/^\d+(\.\d{0,2})?$/.test(cleaned)) return NaN;
    return parseFloat(cleaned);
  }

  function setupDonationSimulator() {
    const sim = data.support.simulator;
    const grid = document.getElementById("amount-grid");
    const input = document.getElementById("custom-amount-input");
    if (!sim || !grid || !input) return;

    const rate = sim.taxRate || 0.66;
    let lastPreset = sim.defaultAmount;

    grid.innerHTML = sim.presets
      .map(
        (p) => `
        <button type="button" class="amount-card ${p.featured ? "is-featured" : ""}" role="radio"
          aria-checked="false" data-amount="${p.amount}">
          ${p.badge ? `<span class="amount-badge">${escapeHtml(p.badge)}</span>` : ""}
          <span class="amount-value">${escapeHtml(formatEuro(p.amount))}</span>
          <span class="amount-after">soit ${escapeHtml(formatEuro(p.amount * (1 - rate)))} après déduction</span>
          <span class="amount-check" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12l5 5L20 7"/></svg>
          </span>
        </button>`
      )
      .join("");

    const cards = Array.from(grid.querySelectorAll(".amount-card"));

    function selectPreset(amount, focus) {
      cards.forEach((c) => {
        const on = Number(c.dataset.amount) === amount;
        c.classList.toggle("is-selected", on);
        c.setAttribute("aria-checked", on ? "true" : "false");
        c.tabIndex = on ? 0 : -1;
        if (on && focus) c.focus();
      });
      lastPreset = amount;
      update(amount, null);
    }

    function clearPresets() {
      cards.forEach((c, i) => {
        c.classList.remove("is-selected");
        c.setAttribute("aria-checked", "false");
        c.tabIndex = i === 0 ? 0 : -1;
      });
    }

    function update(amount, preset) {
      const p = preset || sim.presets.find((x) => x.amount === amount);
      const deduction = Math.round(amount * rate * 100) / 100;
      const cost = Math.round((amount - deduction) * 100) / 100;

      setText("res-amount", formatEuro(amount));
      setText("res-cost", formatEuro(cost));
      setText(
        "res-sentence",
        `Un don de ${formatEuro(amount)} ne vous coûte réellement que ${formatEuro(cost)} après déduction fiscale.`
      );


      // Impact concret
      const childCost = sim.childCost || 20;
      const children = p ? p.children : Math.floor(amount / childCost);
      let impact;
      if (p) {
        impact = p.impact;
      } else if (children < 1) {
        impact = sim.smallImpact;
      } else {
        const n = children.toLocaleString("fr-FR");
        impact = `Finance l'équivalent d'une journée complète au Jampar pour ${n} enfant${children > 1 ? "s" : ""} (activités, repas et goûters).`;
      }
      setText("res-impact", impact);

      const dots = document.getElementById("res-dots");
      if (dots) {
        const shown = Math.min(children, 20);
        const extra = children - shown;
        dots.innerHTML =
          Array.from({ length: shown }, (_, i) => `<span class="impact-dot" style="--i:${i}"></span>`).join("") +
          (extra > 0 ? `<span class="impact-more">+${extra.toLocaleString("fr-FR")}</span>` : "");
      }

      // Libellé du bouton principal
      setText("support-cta-label", `Faire un don de ${formatEuro(amount)}`);

      const result = document.getElementById("donate-result");
      if (result) {
        result.classList.remove("is-updated");
        void result.offsetWidth; // relance l'animation
        result.classList.add("is-updated");
      }
    }

    cards.forEach((card, idx) => {
      card.addEventListener("click", () => {
        input.value = "";
        input.classList.remove("is-invalid", "is-active");
        selectPreset(Number(card.dataset.amount));
      });
      // Navigation clavier façon groupe radio
      card.addEventListener("keydown", (e) => {
        const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!dir) return;
        e.preventDefault();
        const next = cards[(idx + dir + cards.length) % cards.length];
        input.value = "";
        input.classList.remove("is-invalid", "is-active");
        selectPreset(Number(next.dataset.amount), true);
      });
    });

    input.addEventListener("input", () => {
      const raw = input.value.trim();
      if (raw === "") {
        input.classList.remove("is-invalid", "is-active");
        selectPreset(lastPreset);
        return;
      }
      const amount = parseAmount(raw);
      const valid = amount >= 1 && amount <= (sim.maxAmount || 1000000);
      input.classList.toggle("is-invalid", !valid);
      input.setAttribute("aria-invalid", valid ? "false" : "true");
      if (!valid) {
        setText("custom-amount-help", "Indiquez un montant en euros, à partir de 1 €.");
        return;
      }
      setText("custom-amount-help", "Montant libre sélectionné.");
      input.classList.add("is-active");
      clearPresets();
      update(amount, null);
    });

    input.addEventListener("blur", () => {
      if (input.classList.contains("is-invalid")) return;
      if (!input.value.trim()) {
        setText("custom-amount-help", "Saisissez la somme de votre choix, par exemple 150.");
      }
    });

    selectPreset(sim.defaultAmount);
  }

  /* ------------------------------------------------------------------------
     4. ARCHIVES : FRISE CHRONOLOGIQUE + CARROUSEL HORIZONTAL + MODALE
     ------------------------------------------------------------------------ */
  function getPlaceholderFilename(photoBase) {
    if (!photoBase) return "assets/photos/photo.jpg";
    const cleaned = photoBase.replace(/^\.\//, "");
    return /\.(jpe?g|png|webp|avif)$/i.test(cleaned) ? cleaned : `${cleaned}.jpg`;
  }

  let currentItems = [];

  function renderArchives(filter) {
    const track = document.getElementById("archives-track");
    const rail = document.getElementById("timeline-rail");
    if (!track || !rail) return;

    currentItems =
      filter === "all"
        ? data.archives
        : filter === "historique"
        ? data.archives.filter((item) => item.period === "historique")
        : data.archives.filter((item) => item.category === filter);

    rail.innerHTML = currentItems
      .map(
        (item, i) => `
        <button type="button" class="rail-stop ${item.key ? "is-key" : ""}" data-index="${i}"
          aria-label="Aller à ${escapeHtml(item.year)} : ${escapeHtml(item.title)}">
          <span class="rail-dot" aria-hidden="true"></span>
          <span class="rail-year">${escapeHtml(item.year.replace(/\s*–\s*/, "–"))}</span>
        </button>`
      )
      .join("");

    track.innerHTML = currentItems
      .map((item, i) => {
        const expectedFile = getPlaceholderFilename(item.photoBase);
        return `
        <article class="archive-card ${item.key ? "is-key" : ""}" data-index="${i}"
          aria-label="${escapeHtml(item.year)} · ${escapeHtml(item.title)}">
          <div class="archive-thumb">
            <div class="photo-slot is-empty" data-archive-slot="${escapeHtml(item.id)}">
              <img src="" alt="${escapeHtml(item.title)} — ${escapeHtml(item.year)}" loading="lazy" />
              <div class="photo-placeholder" aria-hidden="true">
                <span class="mono-tag">Photo à ajouter</span>
                <code class="placeholder-path">${escapeHtml(expectedFile)}</code>
              </div>
            </div>
          </div>
          <div class="archive-body">
            <p class="archive-kicker">
              <span class="archive-year">${escapeHtml(item.year)}</span>
              <span class="archive-season">${escapeHtml(item.season)}</span>
            </p>
            <h3 class="archive-title">${escapeHtml(item.title)}</h3>
            <p class="archive-region">${escapeHtml(item.region)}</p>
            <p class="archive-summary">${escapeHtml(item.summary.replace(/^\[À compléter\]\s*/, ""))}</p>
            <div class="archive-foot">
              <button type="button" class="archive-open-btn" data-open-modal="${escapeHtml(item.id)}">
                <span>Lire le récit</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
              ${item.isPlaceholder ? `<span class="archive-draft-chip">À compléter</span>` : ""}
            </div>
          </div>
        </article>`;
      })
      .join("") + `<div class="timeline-spacer" aria-hidden="true"></div>`;

    currentItems.forEach((item) => {
      const slot = track.querySelector(`[data-archive-slot="${item.id}"]`);
      const img = slot?.querySelector("img");
      attachPhotoSlot(slot, img, item.photoBase);
    });

    track.querySelectorAll(".archive-card").forEach((card) => {
      const btn = card.querySelector("[data-open-modal]");
      // Toute la carte est cliquable (sauf si l'utilisateur vient de faire glisser)
      card.addEventListener("click", (e) => {
        if (track.dataset.dragged === "1") return;
        openArchiveModal(btn.getAttribute("data-open-modal"), card);
        e.stopPropagation();
      });
    });

    rail.querySelectorAll(".rail-stop").forEach((stop) => {
      stop.addEventListener("click", () => scrollToCard(Number(stop.dataset.index)));
    });

    track.scrollLeft = 0;
    lastActive = -1;
    sizeSpacer();
    updateTimelineState();
  }

  function getCards() {
    return Array.from(document.querySelectorAll("#archives-track .archive-card"));
  }

  // Espace en fin de piste : permet à chaque carte, même la dernière,
  // d'arriver en tête (sinon les dernières années ne deviennent jamais actives).
  function sizeSpacer() {
    const track = document.getElementById("archives-track");
    const spacer = track?.querySelector(".timeline-spacer");
    const cards = getCards();
    if (!track || !spacer || !cards.length) return;
    const style = getComputedStyle(track);
    const padL = parseFloat(style.paddingLeft) || 0;
    const padR = parseFloat(style.paddingRight) || 0;
    const gap = parseFloat(style.columnGap) || 0;
    const last = cards[cards.length - 1];
    const w = track.clientWidth - padL - padR - last.offsetWidth - gap;
    spacer.style.width = `${Math.max(0, w)}px`;
  }

  let lastActive = -1;
  let lockedIndex = null;
  let lockTimer = null;

  function scrollToCard(index) {
    const track = document.getElementById("archives-track");
    const cards = getCards();
    const card = cards[Math.max(0, Math.min(index, cards.length - 1))];
    if (!track || !card) return;
    // Pendant le défilement programmé, l'année visée reste active (pas de clignotement)
    lockedIndex = cards.indexOf(card);
    clearTimeout(lockTimer);
    lockTimer = setTimeout(() => {
      lockedIndex = null;
      updateTimelineState();
    }, 700);
    updateTimelineState();
    const padding = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    track.scrollTo({ left: card.offsetLeft - padding, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  function activeIndex() {
    const track = document.getElementById("archives-track");
    const cards = getCards();
    if (!track || !cards.length) return 0;
    if (lockedIndex !== null) return lockedIndex;
    const padding = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const x = track.scrollLeft + padding;
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - x);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    return best;
  }

  function updateTimelineState() {
    const track = document.getElementById("archives-track");
    const rail = document.getElementById("timeline-rail");
    if (!track || !rail) return;
    const idx = activeIndex();
    const max = track.scrollWidth - track.clientWidth;

    getCards().forEach((c, i) => c.classList.toggle("is-active", i === idx));

    rail.querySelectorAll(".rail-stop").forEach((stop, i) => {
      const on = i === idx;
      stop.classList.toggle("is-active", on);
      stop.classList.toggle("is-past", i < idx);
      if (on) {
        stop.setAttribute("aria-current", "true");
        // garde l'année active visible dans la frise (sans faire défiler la page)
        if (idx !== lastActive && rail.scrollWidth > rail.clientWidth) {
          const left = stop.offsetLeft - rail.clientWidth / 2 + stop.clientWidth / 2;
          rail.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
        }
      } else {
        stop.removeAttribute("aria-current");
      }
    });


    lastActive = idx;

    const prev = document.getElementById("timeline-prev");
    const next = document.getElementById("timeline-next");
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = idx >= getCards().length - 1;
  }

  function setupTimelineControls() {
    const track = document.getElementById("archives-track");
    if (!track) return;

    let ticking = false;
    track.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          updateTimelineState();
          ticking = false;
        });
      },
      { passive: true }
    );
    window.addEventListener(
      "resize",
      () => {
        sizeSpacer();
        updateTimelineState();
      },
      { passive: true }
    );

    document.getElementById("timeline-prev")?.addEventListener("click", () => scrollToCard(activeIndex() - 1));
    document.getElementById("timeline-next")?.addEventListener("click", () => scrollToCard(activeIndex() + 1));

    track.addEventListener("keydown", (e) => {
      if (e.target !== track) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollToCard(activeIndex() + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToCard(activeIndex() - 1);
      }
    });

    // Glisser à la souris sur ordinateur (le tactile défile nativement)
    let startX = 0;
    let startScroll = 0;
    let dragging = false;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      track.dataset.dragged = "0";
      startX = e.clientX;
      startScroll = track.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) {
        track.dataset.dragged = "1";
        track.classList.add("is-dragging");
      }
      if (track.dataset.dragged === "1") track.scrollLeft = startScroll - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      track.classList.remove("is-dragging");
      if (track.dataset.dragged === "1") {
        scrollToCard(activeIndex());
        setTimeout(() => (track.dataset.dragged = "0"), 0);
      }
    });
  }

  function setupArchiveFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        const track = document.getElementById("archives-track");
        track?.classList.add("is-switching");
        setTimeout(() => {
          renderArchives(btn.getAttribute("data-filter") || "all");
          track?.classList.remove("is-switching");
        }, prefersReducedMotion() ? 0 : 180);
      });
    });
  }

  let lastFocus = null;

  function openArchiveModal(archiveId, originEl) {
    const item = data.archives.find((a) => a.id === archiveId);
    const modal = document.getElementById("archive-modal");
    if (!item || !modal) return;

    const slot = document.getElementById("modal-photo-slot");
    const img = document.getElementById("modal-img");
    if (img) img.alt = `${item.title} (${item.year})`;

    setText("modal-placeholder-label", `${item.year} · ${item.title}`);
    setText("modal-placeholder-path", getPlaceholderFilename(item.photoBase));
    attachPhotoSlot(slot, img, item.photoBase);

    setText("modal-year", item.year);
    setText("modal-season", item.season);
    setText("modal-region", item.region);
    setText("modal-title", item.title);
    setText("modal-desc", item.fullDescription);
    setText("modal-impact", `Impact : ${item.impact}`);

    const list = document.getElementById("modal-highlights");
    if (list) {
      list.innerHTML = item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    }

    // La modale "sort" de la carte cliquée
    const dialog = modal.querySelector(".modal-dialog");
    if (dialog && originEl) {
      const r = originEl.getBoundingClientRect();
      const ox = r.left + r.width / 2 - window.innerWidth / 2;
      const oy = r.top + r.height / 2 - window.innerHeight / 2;
      dialog.style.setProperty("--origin-x", `${Math.round(ox * 0.35)}px`);
      dialog.style.setProperty("--origin-y", `${Math.round(oy * 0.35)}px`);
    }

    showModal(modal);
  }

  /* Ouverture / fermeture communes aux modales (archives, mentions légales) */
  let currentModal = null;

  function showModal(modal) {
    if (currentModal && currentModal !== modal) closeModal(true);
    lastFocus = document.activeElement;
    currentModal = modal;
    modal.hidden = false;
    modal.classList.remove("is-closing");
    requestAnimationFrame(() => modal.classList.add("is-open"));
    document.body.classList.add("no-scroll");
    modal.querySelector(".modal-dialog")?.scrollTo(0, 0);
    modal.querySelector(".modal-close")?.focus({ preventScroll: true });
  }

  function closeModal(immediate) {
    const modal = currentModal;
    if (!modal || modal.hidden) return;
    currentModal = null;
    modal.classList.remove("is-open");
    modal.classList.add("is-closing");
    const done = () => {
      modal.hidden = true;
      modal.classList.remove("is-closing");
      document.body.classList.remove("no-scroll");
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };
    if (immediate || prefersReducedMotion()) done();
    else setTimeout(done, 260);
  }

  function setupModal() {
    document.querySelectorAll(".modal-backdrop").forEach((modal) => {
      modal.querySelector(".modal-close")?.addEventListener("click", () => closeModal());
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    });

    // Lien « Mentions légales » : fenêtre sur la page, la page dédiée reste
    // accessible sans JavaScript et pour les moteurs de recherche.
    const legalLink = document.getElementById("legal-open");
    const legalModal = document.getElementById("legal-modal");
    if (legalLink && legalModal) {
      legalLink.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
        e.preventDefault();
        showModal(legalModal);
      });
    }

    document.addEventListener("keydown", (e) => {
      const modal = currentModal;
      if (e.key === "Escape" && modal) closeModal();
      // Garde le focus dans la modale
      if (e.key === "Tab" && modal && !modal.hidden) {
        const focusables = modal.querySelectorAll("button, [href], [tabindex]:not([tabindex='-1'])");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. INTÉGRATION INSTAGRAM (OFFICIELLE SANS SCRAPING)
     ------------------------------------------------------------------------ */
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid || !Array.isArray(data.gallery)) return;
    grid.innerHTML = "";
    data.gallery.forEach((photo) => {
      const fig = document.createElement("figure");
      fig.className = "gallery-item";
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || "";
      img.loading = "lazy";
      img.decoding = "async";
      if (photo.w && photo.h) {
        img.width = photo.w;
        img.height = photo.h;
      }
      img.addEventListener("error", () => fig.remove());
      fig.appendChild(img);
      grid.appendChild(fig);
    });
  }

  function renderInstagramStrip() {
    const container = document.getElementById("instagram-strip");
    if (!container || !data.instagram) return;

    const ig = data.instagram;
    const posts = Array.isArray(ig.embedPosts)
      ? ig.embedPosts.filter((u) => /^https?:\/\/(www\.)?instagram\.com\//i.test(u))
      : [];

    const embedsHtml = posts.length
      ? `<div class="instagram-embeds-grid">
          ${posts
            .slice(0, 3)
            .map(
              (postUrl) => `
              <blockquote class="instagram-media" data-instgrm-permalink="${escapeHtml(postUrl)}" data-instgrm-version="14" style="margin:0; width:100%;">
                <a href="${escapeHtml(postUrl)}" target="_blank" rel="noopener noreferrer">Voir la publication sur Instagram</a>
              </blockquote>`
            )
            .join("")}
        </div>`
      : "";

    container.innerHTML = `
      <div class="instagram-strip-head">
        <div>
          <span class="mono-tag accent-crimson">SUIVRE SUR INSTAGRAM · ${escapeHtml(ig.handle)}</span>
          <h3 class="instagram-strip-title">Les images en direct du terrain</h3>
          <p class="instagram-strip-copy">${escapeHtml(ig.caption)}</p>
        </div>
        <a href="${escapeHtml(ig.profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark btn-lg">
          <span>Ouvrir Instagram</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <path d="M7 17L17 7M17 7H8M17 7V16" />
          </svg>
        </a>
      </div>
      ${embedsHtml}
    `;

    if (posts.length > 0 && !document.getElementById("instagram-embed-script")) {
      const script = document.createElement("script");
      script.id = "instagram-embed-script";
      script.async = true;
      script.src = "https://www.instagram.com/embed.js";
      document.body.appendChild(script);
    }
  }

  /* ------------------------------------------------------------------------
     6. HEADER SCROLL, MENU MOBILE & REVEAL AU SCROLL
     ------------------------------------------------------------------------ */
  function setupHeaderAndDrawer() {
    const header = document.querySelector(".site-header");
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const closeBtn = document.getElementById("drawer-close");

    window.addEventListener(
      "scroll",
      () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 40);
        updateMobileDonate();
      },
      { passive: true }
    );

    // Menu fermé : retiré du parcours clavier et des lecteurs d'écran
    if (drawer) drawer.inert = true;

    function setDrawer(open, restoreFocus = true) {
      if (!drawer || !toggle) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      drawer.inert = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("no-scroll", open);
      if (open) closeBtn?.focus({ preventScroll: true });
      else if (restoreFocus) toggle.focus({ preventScroll: true });
    }

    toggle?.addEventListener("click", () => setDrawer(true));
    closeBtn?.addEventListener("click", () => setDrawer(false));
    document.addEventListener("keydown", (e) => {
      if (!drawer || !drawer.classList.contains("is-open")) return;
      if (e.key === "Escape") setDrawer(false);
      // Garde le focus dans le menu tant qu'il est ouvert
      if (e.key === "Tab") {
        const items = drawer.querySelectorAll("a[href], button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    drawer?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawer(false, false));
    });
  }

  // Barre de don fixe sur mobile : visible après le Hero, masquée quand la
  // section Soutenir est à l'écran (le simulateur prend le relais).
  let supportVisible = false;
  function updateMobileDonate() {
    const bar = document.getElementById("mobile-donate");
    if (!bar) return;
    const show = window.scrollY > window.innerHeight * 0.8 && !supportVisible;
    bar.classList.toggle("is-visible", show);
  }

  function setupMobileDonate() {
    const support = document.getElementById("soutenir");
    if (support && "IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          supportVisible = entries[0].isIntersecting;
          updateMobileDonate();
        },
        { threshold: 0.05 }
      ).observe(support);
    }
    updateMobileDonate();
  }

  function setupScrollReveal() {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     MENTIONS LÉGALES (data.js → legal)
     ------------------------------------------------------------------------ */
  function legalValue(value) {
    const v = typeof value === "string" ? value.trim() : "";
    return v ? escapeHtml(v) : '<span class="legal-todo">[à compléter]</span>';
  }

  function renderLegal() {
    const box = document.getElementById("legal-modal-content");
    const legal = data.legal;
    if (!box || !legal) return;
    const pub = legal.publisher || {};
    const host = legal.host || {};
    const mail = (pub.email || data.links.contactEmail || "").trim();
    const hostUrl = /^https:\/\//i.test(host.url || "") ? host.url : "";
    box.innerHTML = `
      ${legal.updated ? `<p class="legal-updated">Dernière mise à jour : ${escapeHtml(legal.updated)}</p>` : ""}
      <h4>Association éditrice</h4>
      <ul>
        <li><strong>${legalValue(pub.name)}</strong>${pub.status ? `, ${escapeHtml(pub.status)}` : ""}</li>
        <li>Siège social : ${legalValue(pub.address)}</li>
        <li>Numéro RNA ou SIREN : ${legalValue(pub.registration)}</li>
        <li>E-mail : ${mail ? `<a href="mailto:${escapeHtml(mail)}">${escapeHtml(mail)}</a>` : legalValue("")}</li>
      </ul>
      <h4>Responsable de la publication</h4>
      <p>${legalValue(legal.director)}</p>
      <h4>Hébergeur</h4>
      <p>${legalValue(host.name)}${host.address ? `, ${escapeHtml(host.address)}` : ""}${
        hostUrl ? ` — <a href="${escapeHtml(hostUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(hostUrl.replace(/^https:\/\//, ""))}</a>` : ""
      }</p>
      <h4>Données personnelles</h4>
      <p>${legalValue(legal.privacy)}</p>`;
  }

  /* Image qui ne charge pas : on la masque plutôt que d'afficher l'icône cassée */
  function guardImage(img) {
    if (!img) return;
    const hide = () => {
      img.classList.add("is-img-missing");
      img.closest(".brand-emblem-wrap, .hero-logo-lockup, .brand-org")?.classList.add("is-img-missing");
    };
    img.addEventListener("error", hide);
    if (img.complete && img.getAttribute("src") && img.naturalWidth === 0) hide();
  }

  /* ------------------------------------------------------------------------
     SCROLLSPY : lien du menu de la section visible mis en évidence
     ------------------------------------------------------------------------ */
  function setupScrollSpy() {
    if (!("IntersectionObserver" in window)) return;
    const links = document.querySelectorAll(".main-nav .nav-link, .mobile-nav-links .mobile-link");
    const ids = [...new Set([...links].map((a) => a.getAttribute("href")).filter((h) => /^#[\w-]+$/.test(h)))];
    const sections = ids.map((h) => document.querySelector(h)).filter(Boolean);
    if (!sections.length) return;

    const visible = new Set();
    const setActive = (id) => {
      links.forEach((a) => {
        const on = id !== null && a.getAttribute("href") === `#${id}`;
        a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    };

    // Une section est « active » quand elle traverse le milieu de l'écran
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        const current = sections.find((sec) => visible.has(sec));
        setActive(current ? current.id : null);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     7. HELPERS
     ------------------------------------------------------------------------ */
  function setText(idOrSelector, value, isSelector) {
    const el = isSelector
      ? document.querySelector(idOrSelector)
      : document.getElementById(idOrSelector);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------------ */
  /* ------------------------------------------------------------------------
     PALETTE DE COULEURS
     data.js → meta.theme, ou ?theme=... dans l'adresse pour comparer.
     ------------------------------------------------------------------------ */
  const THEMES = {
    seround: "Rouge + orange",
    rouge: "Tout rouge",
    orange: "Tout orange",
    graphite: "Graphite",
    sable: "Sable",
    armenie: "Arménie",
    tuf: "Tuf"
  };
  // Variantes de « seround » à une seule couleur d'accent
  const ACCENTS = { rouge: "seround", orange: "seround" };

  function applyTheme() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("theme");
    const theme = THEMES[fromUrl] ? fromUrl : THEMES[data.meta.theme] ? data.meta.theme : "seround";
    document.documentElement.dataset.theme = ACCENTS[theme] || theme;
    if (ACCENTS[theme]) document.documentElement.dataset.accent = theme;
    else delete document.documentElement.dataset.accent;

    // Disposition du motif de l'Artsakh (section dons) : meta.artsakh ou ?artsakh=
    const ARTSAKH = ["filigrane", "voile", "ornement"];
    const artsakh = params.get("artsakh");
    document.documentElement.dataset.artsakh = ARTSAKH.includes(artsakh)
      ? artsakh
      : ARTSAKH.includes(data.meta.artsakh) ? data.meta.artsakh : "ornement";

    if (!params.has("theme")) return;
    const picker = document.createElement("nav");
    picker.className = "theme-picker";
    picker.setAttribute("aria-label", "Comparer les palettes");
    picker.innerHTML = Object.entries(THEMES)
      .map(([key, label]) => {
        params.set("theme", key);
        return `<a href="?${params.toString()}${window.location.hash}" ${key === theme ? 'aria-current="true"' : ""}>${label}</a>`;
      })
      .join("");
    document.body.appendChild(picker);
  }

  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    hydrateContent();
    setupArchiveFilters();
    setupModal();
    setupHeaderAndDrawer();
    setupScrollSpy();
    setupMobileDonate();
    setupScrollReveal();
  });
})();
