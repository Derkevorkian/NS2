/**
 * ============================================================================
 * PROJET YERGIR — LOGIQUE D'INTERFACE, PHOTOS RÉELLES & MODALE (app.js)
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

    const heroBg = document.getElementById("hero-bg-img");
    if (heroBg && data.assets.heroBg) heroBg.src = data.assets.heroBg;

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

    const tiersEl = document.getElementById("support-tiers");
    if (tiersEl) {
      tiersEl.innerHTML = data.support.tiers
        .map(
          (tier) => `
          <div class="tier-card ${tier.featured ? "is-featured" : ""}">
            <div class="tier-header">
              <span class="tier-amount">${escapeHtml(tier.amount)}</span>
              <span class="tier-tax">${escapeHtml(tier.afterTax)}</span>
            </div>
            <p class="tier-impact">${escapeHtml(tier.impact)}</p>
          </div>`
        )
        .join("");
    }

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

    const nsLink = document.getElementById("footer-norseround");
    if (nsLink) nsLink.href = data.links.norSeroundSite;

    const hmLink = document.getElementById("footer-haiastan");
    if (hmLink) hmLink.href = data.links.haiastanMedia;

    // HelloAsso Links
    configureHelloAssoLinks();

    // Archives & Instagram
    renderArchives("all");
    renderInstagramStrip();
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
            target.scrollIntoView({ behavior: "smooth" });
            history.replaceState(null, "", "#helloasso");
          }
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. RENDU & FILTRAGE DES ARCHIVES + MODALE
     ------------------------------------------------------------------------ */
  function getPlaceholderFilename(photoBase) {
    if (!photoBase) return "assets/photos/photo.jpg";
    const cleaned = photoBase.replace(/^\.\//, "");
    return /\.(jpe?g|png|webp|avif)$/i.test(cleaned) ? cleaned : `${cleaned}.jpg`;
  }

  function renderArchives(filter) {
    const grid = document.getElementById("archives-grid");
    if (!grid) return;

    const items =
      filter === "all"
        ? data.archives
        : filter === "historique"
        ? data.archives.filter((item) => item.period === "historique")
        : data.archives.filter((item) => item.category === filter);

    grid.innerHTML = items
      .map((item) => {
        const expectedFile = getPlaceholderFilename(item.photoBase);
        return `
        <article class="archive-card" data-archive-id="${escapeHtml(item.id)}">
          <div class="archive-thumb">
            <div class="photo-slot photo-slot-16x10 is-empty" data-archive-slot="${escapeHtml(item.id)}">
              <img src="" alt="${escapeHtml(item.title)} — ${escapeHtml(item.year)}" loading="lazy" />
              <div class="photo-placeholder" aria-hidden="true">
                <span class="mono-tag">PHOTO D'ARCHIVE · À AJOUTER</span>
                <p class="placeholder-title">${escapeHtml(item.year)} · ${escapeHtml(item.title)}</p>
                <code class="placeholder-path">${escapeHtml(expectedFile)}</code>
              </div>
            </div>
            <span class="archive-year-chip">${escapeHtml(item.year)}</span>
            ${item.isPlaceholder ? `<span class="archive-draft-chip">À compléter</span>` : ""}
          </div>
          <div class="archive-body">
            <div class="archive-meta">
              <span class="mono-tag accent-crimson">${escapeHtml(item.season)}</span>
              <span class="archive-region">${escapeHtml(item.region)}</span>
            </div>
            <h3 class="archive-title">${escapeHtml(item.title)}</h3>
            <p class="archive-summary">${escapeHtml(item.summary)}</p>
            <button type="button" class="archive-open-btn" data-open-modal="${escapeHtml(item.id)}">
              <span>Voir le compte-rendu</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </article>`;
      })
      .join("");

    // Attache le chargement automatique des vraies photos pour chaque carte
    items.forEach((item) => {
      const slot = grid.querySelector(`[data-archive-slot="${item.id}"]`);
      const img = slot?.querySelector("img");
      attachPhotoSlot(slot, img, item.photoBase);
    });

    grid.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-open-modal");
        openArchiveModal(id);
      });
    });
  }

  function setupArchiveFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderArchives(btn.getAttribute("data-filter") || "all");
      });
    });
  }

  function openArchiveModal(archiveId) {
    const item = data.archives.find((a) => a.id === archiveId);
    const modal = document.getElementById("archive-modal");
    if (!item || !modal) return;

    const slot = document.getElementById("modal-photo-slot");
    const img = document.getElementById("modal-img");
    if (img) img.alt = `${item.title} (${item.year})`;

    setText("modal-placeholder-label", `${item.year} · ${item.title}`);
    setText("modal-placeholder-path", getPlaceholderFilename(item.photoBase));
    attachPhotoSlot(slot, img, item.photoBase);

    setText("modal-year", `PY ${item.year}`);
    setText("modal-season", item.season);
    setText("modal-region", item.region);
    setText("modal-title", item.title);
    setText("modal-desc", item.fullDescription);
    setText("modal-impact", `Impact : ${item.impact}`);

    const list = document.getElementById("modal-highlights");
    if (list) {
      list.innerHTML = item.highlights
        .map((h) => `<li>${escapeHtml(h)}</li>`)
        .join("");
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close")?.focus();
  }

  function closeArchiveModal() {
    const modal = document.getElementById("archive-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function setupModal() {
    const modal = document.getElementById("archive-modal");
    const closeBtn = document.getElementById("modal-close");

    closeBtn?.addEventListener("click", closeArchiveModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeArchiveModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeArchiveModal();
    });
  }

  /* ------------------------------------------------------------------------
     5. INTÉGRATION INSTAGRAM (OFFICIELLE SANS SCRAPING)
     ------------------------------------------------------------------------ */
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
      },
      { passive: true }
    );

    function setDrawer(open) {
      if (!drawer || !toggle) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle?.addEventListener("click", () => setDrawer(true));
    closeBtn?.addEventListener("click", () => setDrawer(false));

    drawer?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });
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
  document.addEventListener("DOMContentLoaded", () => {
    hydrateContent();
    setupArchiveFilters();
    setupModal();
    setupHeaderAndDrawer();
    setupScrollReveal();
  });
})();
