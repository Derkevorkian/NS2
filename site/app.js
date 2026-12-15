/**
 * ============================================================================
 * PROJET YERGUIR — LOGIQUE DU SITE (app.js)
 * Un seul script pour toutes les pages : chaque bloc ne s'exécute que si
 * l'élément correspondant existe dans la page.
 *
 * Sécurité : aucun innerHTML avec des données (DOM construit avec
 * createElement/textContent), URL filtrées par safeUrl(), liens externes en
 * noopener/noreferrer, aucune requête réseau, aucun cookie.
 * ============================================================================
 */
(function () {
  "use strict";

  const data = window.PROJET_YERGUIR_DATA;
  // Contenus figés : aucun autre script ne peut les modifier après chargement
  const deepFreeze = (o) => { if (o && typeof o === "object" && !Object.isFrozen(o)) { Object.freeze(o); Object.values(o).forEach(deepFreeze); } return o; };
  deepFreeze(data);
  deepFreeze(window.YERGUIR_MAP);
  document.documentElement.classList.add("js");
  if (document.getElementById("hero-title")) document.documentElement.classList.add("hero-anim");
  if (!data) { document.documentElement.classList.remove("js"); return; }
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TAX_RATE = 0.66;
  const page = document.body.dataset.page || "";


  /* --------------------------------------------------------------------------
     1. Aides : sélecteurs, création d'éléments, images, formats
     -------------------------------------------------------------------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const byId = (id) => document.getElementById(id);

  // Liens sortants : uniquement en https et uniquement vers des sites connus (anti-hameçonnage)
  const ALLOWED_HOSTS = ["helloasso.com", "instagram.com", "norseround.com", "haiastan.org", "data.unhcr.org", "wa.me"];
  function safeUrl(url) {
    if (typeof url !== "string") return "#";
    const u = url.trim();
    if (/^(#|\.\/|assets\/)[^:]*$/.test(u)) return u;
    try {
      const p = new URL(u);
      const host = p.hostname.toLowerCase();
      const known = ALLOWED_HOSTS.some((d) => host === d || host.endsWith("." + d));
      return p.protocol === "https:" && known && !p.username && !p.password ? p.href : "#";
    } catch (e) { return "#"; }
  }
  const isExternal = (u) => /^https?:\/\//i.test(u);

  function h(tag, attrs, children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k === "href" || k === "src") el.setAttribute(k, safeUrl(String(v)));
      else el.setAttribute(k, v === true ? "" : String(v));
    }
    if (attrs && attrs.href && isExternal(attrs.href)) { el.target = "_blank"; el.rel = "noopener noreferrer"; }
    (children || []).forEach((c) => { if (c !== null && c !== undefined && c !== false) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  function setText(id, v) { const el = byId(id); if (el && typeof v === "string") el.textContent = v; }
  function fill(id, nodes) { const el = byId(id); if (!el) return null; el.replaceChildren(...nodes.filter(Boolean)); return el; }

  function img(base, alt, o = {}) {
    const small = `${base}-600.webp`, large = `${base}-1200.webp`;
    const el = h("img", { src: o.large ? large : small, alt: alt || "", loading: o.eager ? "eager" : "lazy", decoding: "async" });
    const set = [`${safeUrl(small)} 600w`, `${safeUrl(large)} 1200w`];
    if (o.hero) set.push(`${safeUrl(base + "-1920.webp")} 1920w`);
    el.setAttribute("srcset", set.join(", "));
    el.setAttribute("sizes", o.sizes || "(min-width: 900px) 50vw, 100vw");
    return el;
  }
  const euro = (n) => { const d = n % 1 ? 2 : 0; return new Intl.NumberFormat("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }).format(n) + " €"; };

  /* --------------------------------------------------------------------------
     2. Liens externes et boutons de don
     -------------------------------------------------------------------------- */
  function setupLinks() {
    const donate = safeUrl(data.links.helloAsso);
    $$(".js-donate-external").forEach((a) => { a.href = donate; a.target = "_blank"; a.rel = "noopener noreferrer"; });
    $$(".js-ext").forEach((a) => { a.href = safeUrl(data.links[a.dataset.link]); a.target = "_blank"; a.rel = "noopener noreferrer"; });
    setText("footer-tagline", data.meta.tagline);
    setText("footer-legal", data.footer.legalNote);
  }


  /* --------------------------------------------------------------------------
     3. Animation d'ouverture : retrait automatique ou sur demande
     -------------------------------------------------------------------------- */
  function setupIntro() {
    const root = document.documentElement;
    const intro = byId("intro");
    const heroGo = () => root.classList.add("hero-go");
    if (!intro || !root.classList.contains("intro-on")) { if (intro) intro.remove(); requestAnimationFrame(heroGo); return; }
    // Position du soleil à l'écran : l'ouverture finale part de lui
    const place = () => {
      const sun = byId("intro-sun");
      if (!sun) return;
      const r = sun.getBoundingClientRect();
      intro.style.setProperty("--sx", `${r.left + r.width / 2}px`);
      intro.style.setProperty("--sy", `${r.top + r.height / 2}px`);
    };
    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      place();
      intro.classList.add("is-leaving");
      setTimeout(heroGo, 120);
      setTimeout(() => { root.classList.remove("intro-on"); intro.remove(); }, 750);
    };
    setTimeout(end, 2250); // 2,25 s d'animation + 0,75 s de sortie = 3 s
    const skip = byId("intro-skip");
    if (skip) skip.addEventListener("click", (ev) => { ev.stopPropagation(); end(); });
    intro.addEventListener("click", end);
    document.addEventListener("keydown", end, { once: true });
  }


  /* --------------------------------------------------------------------------
     4. Images et contenus de l'accueil : départ, trajet, carnet, valise
     -------------------------------------------------------------------------- */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const nf = new Intl.NumberFormat("fr-FR");

  // Ajoute « is-in » à une section quand elle arrive à l'écran (pour lancer ses animations)
  function whenSeen(el) {
    if (!el) return;
    if (reduceMotion || !("IntersectionObserver" in window)) { el.classList.add("is-in"); return; }
    el.classList.add("will-in");
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); el.classList.remove("will-in"); el.classList.add("is-in"); } }, { threshold: 0.25 });
    io.observe(el);
  }
  function onScrollFrame(fn) {
    let ticking = false;
    const run = () => { ticking = false; fn(); };
    const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    ask();
  }

  function renderHome() {
    const home = data.home;
    if (!home || !byId("hero-img")) return;

    // — Départ : photo, titre ligne par ligne, carte d'embarquement
    const hero = home.hero;
    const hi = byId("hero-img");
    hi.src = safeUrl(hero.photo + "-1920.webp");
    hi.setAttribute("srcset", `${safeUrl(hero.photo + "-1200.webp")} 1200w, ${safeUrl(hero.photo + "-1920.webp")} 1920w`);
    hi.setAttribute("sizes", "100vw");
    hi.alt = hero.alt;
    hi.setAttribute("fetchpriority", "high");
    setText("hero-kicker", hero.kicker);
    byId("hero-title").replaceChildren(...hero.title.split("\n").map((line) => h("span", { class: "ln" }, [h("span", { text: line })])));
    setText("hero-subtitle", hero.subtitle);
    setText("hero-caption", hero.caption);

    const ps = home.pass;
    const city = (c, cls) => h("div", { class: `pass-city ${cls}` }, [h("b", { text: c.code }), h("span", { text: c.city })]);
    fill("pass", [
      h("div", { class: "pass-main" }, [
        h("p", { class: "pass-head" }, [h("span", { text: "Carte d'embarquement" }), h("span", { lang: "hy", text: "Երկիր" })]),
        h("div", { class: "pass-route" }, [city(ps.from, "from"), h("span", { class: "pass-plane", "aria-hidden": "true", text: "✈" }), city(ps.to, "to")]),
        h("dl", { class: "pass-rows" }, ps.rows.map(([k, v]) => h("div", null, [h("dt", { text: k }), h("dd", { text: v })])))
      ]),
      h("div", { class: "pass-stub" }, [h("p", { text: ps.stub }), h("span", { class: "pass-code", "aria-hidden": "true" })])
    ]);

    if (!reduceMotion) {
      const ph = $(".hero-photo");
      onScrollFrame(() => { const y = Math.min(window.scrollY, 900); ph.style.transform = `translateY(${y * 0.25}px)`; });
    }

    renderRoute(home.route);
    renderJournal(home.journal);

    // — Cartes postales
    const pc = home.postcards;
    setText("cards-title", pc.title);
    fill("postcards", pc.items.map((c, i) => h("article", { class: `postcard pc-${i}` }, [
      h("div", { class: "pc-left" }, [
        h("p", { class: "pc-text", text: `« ${c.text} »` }),
        h("p", { class: "pc-sign" }, [h("span", { text: `— ${c.author}` }), h("a", { class: "link", href: c.url, text: "lire son récit" })])
      ]),
      h("div", { class: "pc-right", "aria-hidden": "true" }, [
        h("span", { class: "pc-stamp" }, [h("img", { src: "./assets/logo/logo-yerguir-symbole.svg", alt: "" })]),
        h("span", { class: "pc-postmark" }, [h("span", { text: "Arménie" }), h("b", { text: c.year })]),
        h("span", { class: "pc-to", text: pc.to }),
        h("span", { class: "pc-line" }), h("span", { class: "pc-line" })
      ])
    ])));

    whenSeen($(".cards-section"));

    // — La valise : don
    const g = home.give;
    const gi = byId("give-img"); gi.src = safeUrl(g.photo + "-1200.webp"); gi.alt = g.alt;
    setText("give-credit", `Été 2026 · Photo ${g.credit}`);
    setText("give-title", g.title);
    setText("give-text", g.text);
    setText("give-note", g.note);
    const free = byId("give-free");
    const r2 = (n) => Math.round(n * 100) / 100;
    const show = (v) => fill("give-result", ["Votre don de ", h("strong", { text: euro(v) }), ` vous revient à ${euro(r2(v * (1 - TAX_RATE)))} après réduction d'impôt.`]);
    const btns = g.amounts.map((v, i) => {
      const b = h("button", { type: "button", class: "luggage-tag", role: "radio", "aria-checked": i === 1 ? "true" : "false" }, [h("span", { class: "lt-hole", "aria-hidden": "true" }), h("b", { text: euro(v) })]);
      b.addEventListener("click", () => { btns.forEach((x) => x.setAttribute("aria-checked", String(x === b))); free.value = ""; show(v); });
      return b;
    });
    fill("amounts", btns);
    free.addEventListener("input", () => {
      const v = Math.min(100000, Math.floor(Number(free.value)));
      if (!Number.isFinite(v) || v <= 0) return;
      btns.forEach((x) => x.setAttribute("aria-checked", "false"));
      show(v);
    });
    show(g.amounts[1]);
    whenSeen($(".valise-section"));

    // — Tableau des départs
    const bd = home.board;
    setText("board-title", bd.title);
    const cells = [];
    fill("board-rows", bd.rows.map((r, i) => h("li", { class: i === bd.rows.length - 1 ? "is-next" : null }, [r.when, r.what, r.status].map((t, j) => {
      const c = h("span", { class: `flap flap-${j}`, text: t, "data-final": t });
      cells.push(c);
      return c;
    }))));
    setText("bc-vol-title", bd.volunteer.title); setText("bc-vol-text", bd.volunteer.text);
    setText("bc-don-title", bd.donate.title); setText("bc-don-text", bd.donate.text);
    flipBoard(byId("board"), cells);
    const clock = byId("board-clock");
    if (clock) {
      const tick = () => { clock.textContent = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Yerevan" }).format(new Date()) + " à Erevan"; };
      tick(); setInterval(tick, 30000);
    }
    setText("partners-title", home.partners.title + " :");
    setText("partners", home.partners.items.join(" · "));
    setText("local-title", home.sections.title + " :");
    setText("cities", home.sections.cities.join(", "));
  }

  // Le trajet : animation qui se joue toute seule quand la carte apparaît
  function renderRoute(rt) {
    const sec = byId("trajet");
    if (!sec || !rt) return;
    const steps = fill("route-steps", rt.steps.map((s, i) => h("li", { class: "route-step" }, [
      h("span", { class: "rs-label", text: `${String(i + 1).padStart(2, "0")} · ${s.label}` }),
      h("h3", { text: s.title }),
      h("p", { text: s.text }),
      s.source ? h("a", { class: "credit", href: s.source.url, text: s.source.label }) : null
    ])));
    const last = rt.steps[rt.steps.length - 1];
    if (last.photo) fill("route-photo", [img(last.photo, last.alt, { sizes: "320px" })]);
    const line = byId("route-line"), plane = byId("route-plane"), km = byId("route-km"), replay = byId("route-replay");
    const len = line.getTotalLength();
    line.style.strokeDasharray = `${len}`;
    const items = Array.from(steps.children);
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const draw = (d) => {
      line.style.strokeDashoffset = String(len * (1 - d));
      const at = line.getPointAtLength(len * d), nx = line.getPointAtLength(Math.min(len, len * d + 1)), pv = line.getPointAtLength(Math.max(0, len * d - 1));
      const ang = Math.atan2(nx.y - pv.y, nx.x - pv.x) * 180 / Math.PI;
      plane.setAttribute("transform", `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(1.25)`);
      km.textContent = nf.format(Math.round(rt.km * d));
      sec.classList.toggle("is-landed", d >= 1);
    };
    const stepOn = (n) => items.forEach((li, i) => li.classList.toggle("is-on", i <= n));
    const finish = () => { draw(1); stepOn(2); sec.classList.add("is-camp"); replay.hidden = false; };
    if (reduceMotion || !("IntersectionObserver" in window)) { finish(); return; }
    draw(0); stepOn(-1);
    let raf = 0;
    const play = () => {
      cancelAnimationFrame(raf);
      sec.classList.remove("is-camp"); replay.hidden = true;
      draw(0); stepOn(0);
      const t0 = performance.now(), FLY = 2200;
      const frame = (now) => {
        const t = now - t0;
        const d = ease(clamp((t - 150) / FLY));
        draw(d);
        if (d > 0.45) stepOn(1);
        if (t > FLY + 350) { stepOn(2); sec.classList.add("is-camp"); replay.hidden = false; return; }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };
    replay.addEventListener("click", play);
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); play(); } }, { threshold: 0.45 });
    io.observe(sec);
  }

  // Carnet de route : les pages tombent sur la table, puis on les fait défiler à la main
  function renderJournal(jr) {
    const sec = byId("carnet");
    if (!sec || !jr) return;
    setText("journal-title", jr.title);
    setText("journal-sub", jr.subtitle);
    const pages = jr.entries.map((e, i) => {
      const photos = [h("figure", { class: "polaroid" }, [img(e.photo, e.alt, { sizes: "(min-width: 900px) 360px, 80vw" }), h("figcaption", { text: e.hand })])];
      if (e.photo2) photos.push(h("figure", { class: "polaroid polaroid-mini", "aria-hidden": "true" }, [img(e.photo2, "", { sizes: "200px" })]));
      return h("article", { class: `jpage jp-${i % 4}` }, [
        h("div", { class: "jp-photos" }, photos),
        h("p", { class: "jp-day", text: e.day }),
        h("p", { class: "jp-text", text: e.text }),
        e.url ? h("a", { class: "jp-link", href: e.url, text: /instagram/.test(e.url) ? "Voir sur Instagram" : "Lire l'article" }) : null,
        e.stamp ? h("span", { class: "stamp", "aria-hidden": "true", lang: /[԰-֏]/.test(e.stamp) ? "hy" : null }, [h("span", { text: e.stamp }), h("small", { text: "2026" })]) : null
      ]);
    });
    pages.push(h("a", { class: "jpage jp-end", href: jr.end.href }, [h("p", { class: "jp-day", text: "Fin du carnet" }), h("strong", { text: jr.end.title }), h("span", { text: jr.end.text }), h("em", { text: `${jr.end.label} →` })]));
    pages.forEach((pg, i) => pg.style.setProperty("--i", String(i)));
    const track = fill("journal-track", pages);
    const bar = byId("journal-bar"), prev = byId("journal-prev"), next = byId("journal-next");
    const update = () => {
      const m = track.scrollWidth - track.clientWidth;
      bar.style.transform = `scaleX(${m > 0 ? Math.max(0.08, track.scrollLeft / m) : 1})`;
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft > m - 8;
    };
    const step = () => (pages[0].getBoundingClientRect().width + 56) * (window.innerWidth > 900 ? 2 : 1);
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduceMotion ? "auto" : "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" }));
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    if (reduceMotion || !("IntersectionObserver" in window)) { sec.classList.add("is-in"); return; }
    sec.classList.add("will-drop");
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); sec.classList.remove("will-drop"); sec.classList.add("is-in"); } }, { threshold: 0.3 });
    io.observe(sec);
  }

  // Tableau des départs : les lettres tournent avant de se fixer
  function flipBoard(board, cells) {
    if (!board || reduceMotion || !("IntersectionObserver" in window)) return;
    const abc = "ABCDEFGHIJKLMNOPRSTUVÉ0123456789";
    const io = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      cells.forEach((c, k) => {
        const fin = c.dataset.final;
        let n = 0;
        const max = 6 + k * 1.5;
        c.setAttribute("aria-hidden", "true");
        const t = setInterval(() => {
          n += 1;
          c.textContent = fin.split("").map((ch, i) => (ch === " " || n > max - (fin.length - i) * 0.4 ? ch : abc[(Math.random() * abc.length) | 0])).join("");
          if (n >= max + fin.length) { clearInterval(t); c.textContent = fin; c.removeAttribute("aria-hidden"); }
        }, 45);
      });
    }, { threshold: 0.4 });
    io.observe(board);
  }


  /* --------------------------------------------------------------------------
     5. Navigation : en-tête, menu mobile, bandeau de don mobile
     -------------------------------------------------------------------------- */
  function setupNavigation() {
    const header = $(".site-header");
    const bar = byId("mobile-donate");
    const solidFrom = header && header.dataset.solid === "always" ? -1 : 40;
    let barClosed = false;
    const trigger = $("[data-bar-after]");
    const onScroll = () => {
      if (header) header.classList.toggle("is-solid", window.scrollY > solidFrom);
      if (bar && trigger) bar.classList.toggle("is-visible", !barClosed && trigger.getBoundingClientRect().bottom < 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const closeBar = byId("mobile-donate-close");
    if (closeBar) closeBar.addEventListener("click", () => { barClosed = true; bar.classList.remove("is-visible"); });

    const toggle = byId("menu-toggle"), drawer = byId("mobile-drawer");
    if (!toggle || !drawer) return;
    const setDrawer = (open) => {
      drawer.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      if (open) byId("drawer-close").focus(); else toggle.focus();
    };
    toggle.addEventListener("click", () => setDrawer(true));
    byId("drawer-close").addEventListener("click", () => setDrawer(false));
    drawer.addEventListener("click", (e) => { if (e.target === drawer) setDrawer(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) setDrawer(false); });
  }


  /* --------------------------------------------------------------------------
     6. Découvrir le projet : histoire, valeurs, carte, archives
     -------------------------------------------------------------------------- */
  function renderAbout() {
    const a = data.about;
    if (!byId("about-title")) return;
    setText("about-eyebrow", a.eyebrow);
    setText("about-title", a.title);
    setText("about-lead", a.lead);
    fill("about-paragraphs", a.paragraphs.map((p) => h("p", { text: p })));
    fill("about-collage", a.collage.map((c, i) => h("figure", { class: `polaroid sc-${i}` }, [img(c.photo, c.alt, { sizes: "(min-width: 960px) 30vw, 70vw" }), h("figcaption", { text: c.hand })])));
    fill("values", a.values.map((v) => h("article", { class: `note note-${v.color}` }, [h("h3", { text: v.title }), h("p", { text: v.text })])));
    whenSeen($(".story"));
    whenSeen(byId("values"));
  }

  // Carte : les lieux s'allument année après année, tout seuls
  function renderMap() {
    const m = window.YERGUIR_MAP, cfg = data.map;
    if (!m || !cfg || !byId("map-figure")) return;
    setText("map-eyebrow", cfg.eyebrow);
    setText("map-title", cfg.title);
    setText("map-intro", cfg.intro);
    const ns = "http://www.w3.org/2000/svg";
    const s = (tag, attrs, kids) => {
      const el = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, String(v));
      (kids || []).forEach((k) => el.appendChild(typeof k === "string" ? document.createTextNode(k) : k));
      return el;
    };
    const svg = s("svg", { viewBox: `0 0 ${m.width} ${m.height}`, "aria-hidden": "true" });
    m.neighbors.forEach((d) => svg.appendChild(s("path", { d, class: "map-neighbor" })));
    svg.appendChild(s("path", { d: m.armenia, class: "map-armenia" }));
    svg.appendChild(s("text", { x: 300, y: 300, class: "map-label map-label-am" }, ["ARMÉNIE"]));
    svg.appendChild(s("text", { x: 560, y: 270, class: "map-label map-label-ak" }, ["ARTSAKH"]));
    const [ax, ay] = m.ararat;
    svg.appendChild(s("g", { class: "map-ararat" }, [
      s("path", { d: `M${ax - 26} ${ay + 10} L${ax - 6} ${ay - 12} L${ax + 2} ${ay - 4} L${ax + 10} ${ay - 9} L${ax + 26} ${ay + 10} Z` }),
      s("text", { x: ax - 22, y: ay + 26 }, ["Mont Ararat"])
    ]));
    const pins = m.points.map((p) => {
      const cls = p.region === "Artsakh" ? "is-artsakh" : "is-armenia";
      const off = { r: [12, 4, "start"], l: [-12, 4, "end"], t: [0, -14, "middle"], b: [0, 22, "middle"] }[p.lp || "r"];
      const g = s("g", { class: `map-pin ${cls}` }, [
        s("circle", { class: "halo", cx: p.x, cy: p.y, r: 8 }),
        s("circle", { class: "dot", cx: p.x, cy: p.y, r: 6 }),
        s("text", { x: p.x + off[0], y: p.y + off[1], "text-anchor": off[2] }, [p.name]),
        s("title", null, [`${p.name} (${p.region}) : ${p.years}`])
      ]);
      svg.appendChild(g);
      const first = Number((p.years.match(/\d{4}/) || ["2001"])[0]);
      const li = h("li", null, [h("strong", { text: p.name }), h("span", { text: `${p.region} · ${p.years}` })]);
      const hot = (on) => { g.classList.toggle("is-hot", on); li.classList.toggle("is-hot", on); };
      [g, li].forEach((el) => { el.addEventListener("mouseenter", () => hot(true)); el.addEventListener("mouseleave", () => hot(false)); });
      return { g, li, first };
    });
    pins.sort((x, y) => x.first - y.first);
    fill("map-figure", [svg]);
    fill("map-list", pins.map((p) => p.li));
    const yearEl = byId("atlas-year"), countEl = byId("atlas-count"), replay = byId("atlas-replay");
    const show = (year) => {
      let n = 0;
      pins.forEach((p) => { const on = p.first <= year; p.g.classList.toggle("is-on", on); p.li.classList.toggle("is-on", on); if (on) n += 1; });
      yearEl.textContent = String(year);
      countEl.textContent = `${n} lieu${n > 1 ? "x" : ""}`;
    };
    if (reduceMotion || !("IntersectionObserver" in window)) { show(2026); return; }
    show(2000);
    let timer = 0;
    const play = () => {
      clearInterval(timer); replay.hidden = true;
      let y = 2001; show(y);
      timer = setInterval(() => { y += 1; show(y); if (y >= 2026) { clearInterval(timer); replay.hidden = false; } }, 48);
    };
    replay.addEventListener("click", play);
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); play(); } }, { threshold: 0.4 });
    io.observe(byId("map-figure"));
  }

  const GRAPHICS = ["g-cream", "g-blue", "g-orange"];
  function archiveVisual(item, idx, large) {
    if (item.photo) return img(item.photo, `${item.title} (${item.year})`, { large, sizes: large ? "740px" : "(min-width: 900px) 30vw, 80vw" });
    return h("div", { class: `archive-graphic ${GRAPHICS[idx % GRAPHICS.length]}`, "aria-hidden": "true" }, [h("img", { src: "./assets/logo/logo-yerguir-symbole.svg", alt: "" })]);
  }
  // La route : une borne par année, les récits de part et d'autre
  function renderArchives(filter) {
    if (!byId("archives")) return;
    const items = data.archives.map((it, idx) => ({ it, idx })).filter(({ it }) => filter === "all" || it.category === filter);
    fill("archives", items.map(({ it, idx }, n) => {
      const open = h("button", { type: "button", class: "archive-open", text: "Lire le récit →" });
      open.addEventListener("click", () => openArchive(it, idx));
      const card = h("article", { class: "stop-card" + (it.photo ? " has-photo" : "") }, [
        it.photo ? h("figure", { class: "polaroid stop-photo" }, [archiveVisual(it, idx, false)]) : null,
        h("span", { class: "tag", text: it.season }),
        h("span", { class: "archive-region", text: it.region }),
        h("h3", { text: it.title }),
        h("p", { text: it.summary }),
        open
      ]);
      return h("li", { class: `stop ${n % 2 ? "stop-right" : "stop-left"} reveal`, id: `annee-${it.year}` }, [
        h("span", { class: "milestone", "aria-hidden": "true" }, [h("b", { text: it.year })]),
        h("span", { class: "sr-only", text: it.year }),
        card
      ]);
    }));
    revealOnScroll();
  }
  function setupArchives() {
    if (!byId("archives")) return;
    renderArchives("all");
    const btns = $$("#archive-filters .filter-btn");
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => { x.classList.remove("is-active"); x.setAttribute("aria-pressed", "false"); });
      b.classList.add("is-active"); b.setAttribute("aria-pressed", "true");
      renderArchives(b.dataset.filter || "all");
    }));
    const modal = byId("archive-modal");
    byId("modal-close").addEventListener("click", closeArchive);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeArchive(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeArchive(); });
  }
  let lastFocus = null;
  function openArchive(item, idx) {
    lastFocus = document.activeElement;
    const media = byId("modal-media");
    media.hidden = !item.photo;
    fill("modal-media", item.photo ? [archiveVisual(item, idx, true)] : []);
    setText("modal-season", `${item.year} · ${item.season}`);
    setText("modal-region", item.region);
    setText("modal-title", item.title);
    setText("modal-desc", item.fullDescription);
    setText("modal-impact", item.impact);
    fill("modal-highlights", item.highlights.map((x) => h("li", { text: x })));
    const src = byId("modal-source");
    if (item.source) { src.hidden = false; src.href = safeUrl(item.source); } else src.hidden = true;
    byId("archive-modal").hidden = false;
    document.body.style.overflow = "hidden";
    byId("modal-close").focus();
  }
  function closeArchive() {
    const m = byId("archive-modal");
    if (!m || m.hidden) return;
    m.hidden = true; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }


  /* --------------------------------------------------------------------------
     7. Été 2026 : récit, compteurs, galerie, témoignages
     -------------------------------------------------------------------------- */
  function renderEdition() {
    const e = data.edition2026;
    if (!byId("moments")) return;
    setText("ed-intro", e.intro);
    fill("counters", e.stats.map((s) => h("div", { class: "ticket" }, [h("span", { class: "counter-value", "data-count": s.value, "data-suffix": s.suffix, text: s.value + s.suffix }), h("span", { class: "counter-label", text: s.label })])));
    fill("moments", e.moments.map((m, i) => h("article", { class: `day day-${i % 2 ? "r" : "l"}` }, [
      h("figure", { class: "polaroid day-photo" }, [img(m.photo, m.alt, { large: true, sizes: "(min-width: 860px) 46vw, 92vw" }), h("figcaption", { text: m.hand })]),
      h("div", { class: "day-text" }, [h("span", { class: "day-tag", text: m.tag }), h("h3", { text: m.title }), h("p", { text: m.text })])
    ])));
    $$("#moments .day").forEach((d) => whenSeen(d));
    fill("reels", e.reels.map((r) => h("a", { class: "film", href: r.url }, [
      h("span", { class: "film-frame" }, [img(r.photo, "", { sizes: "(min-width: 860px) 30vw, 90vw" }), h("span", { class: "film-play", "aria-hidden": "true", text: "▶" })]),
      h("span", { class: "film-label", text: r.label }),
      h("small", { text: "Regarder sur Instagram" })
    ])));
    if (e.thanks && byId("thanks")) {
      fill("thanks", e.thanks.map((t, i) => h("li", { class: `thank th-${i}` }, [h("span", { class: "thank-hand", "aria-hidden": "true", text: "Merci" }), h("strong", { text: t.name }), h("span", { text: t.role })])));
      whenSeen(byId("thanks"));
    }
  }
  function animateCounters() {
    const els = $$("[data-count]");
    if (!els.length || reduceMotion || !("IntersectionObserver" in window)) return;
    els.forEach((el) => (el.textContent = "0" + el.dataset.suffix));
    const io = new IntersectionObserver((en) => en.forEach((x) => {
      if (!x.isIntersecting) return;
      io.unobserve(x.target);
      const el = x.target, target = Number(el.dataset.count) || 0, t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + el.dataset.suffix; if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: 0.4 });
    els.forEach((el) => io.observe(el));
  }

  const PAGE = 16;
  let gFilter = "all", gShown = PAGE, lbList = [], lbIndex = 0;
  function renderGallery() {
    const g = data.gallery;
    if (!byId("gallery")) return;
    setText("gallery-intro", g.intro);
    const btns = g.filters.map((f, i) => {
      const b = h("button", { type: "button", class: "filter-btn" + (i === 0 ? " is-active" : ""), "aria-pressed": i === 0 ? "true" : "false", text: f.label });
      b.addEventListener("click", () => {
        btns.forEach((x) => { x.classList.remove("is-active"); x.setAttribute("aria-pressed", "false"); });
        b.classList.add("is-active"); b.setAttribute("aria-pressed", "true");
        gFilter = f.id; gShown = PAGE; drawGallery();
      });
      return b;
    });
    fill("gallery-filters", btns);
    byId("gallery-more").addEventListener("click", () => { gShown += PAGE; drawGallery(); });
    drawGallery();
    setupLightbox();
  }
  function drawGallery() {
    const items = data.gallery.items.filter((it) => gFilter === "all" || it.cat === gFilter);
    fill("gallery", items.slice(0, gShown).map((it, i) => {
      const b = h("button", { type: "button", class: `gallery-item gi-${i % 5}`, "aria-label": `Agrandir : ${it.alt}` }, [img(it.photo, it.alt, { sizes: "(min-width: 1000px) 25vw, 50vw" })]);
      b.style.setProperty("--d", `${(i % PAGE) * 0.03}s`);
      b.addEventListener("click", () => openLb(items, i));
      return b;
    }));
    byId("gallery-more").hidden = gShown >= items.length;
  }
  function openLb(list, i) { lbList = list; lbIndex = i; byId("lightbox").hidden = false; document.body.style.overflow = "hidden"; showLb(); byId("lb-close").focus(); }
  function showLb() { const it = lbList[lbIndex]; const im = byId("lb-img"); im.src = safeUrl(it.photo + "-1200.webp"); im.alt = it.alt; setText("lb-caption", `${it.alt} · ${lbIndex + 1}/${lbList.length}`); }
  function closeLb() { const lb = byId("lightbox"); if (lb.hidden) return; lb.hidden = true; document.body.style.overflow = ""; }
  function setupLightbox() {
    const lb = byId("lightbox");
    byId("lb-close").addEventListener("click", closeLb);
    byId("lb-prev").addEventListener("click", () => { lbIndex = (lbIndex - 1 + lbList.length) % lbList.length; showLb(); });
    byId("lb-next").addEventListener("click", () => { lbIndex = (lbIndex + 1) % lbList.length; showLb(); });
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") byId("lb-prev").click();
      if (e.key === "ArrowRight") byId("lb-next").click();
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) byId(dx > 0 ? "lb-prev" : "lb-next").click(); x0 = null; });
  }


  /* --------------------------------------------------------------------------
     8. Merci de soutenir : don, calculateur, collecte, partage, FAQ
     -------------------------------------------------------------------------- */
  function renderSupport() {
    const s = data.support;
    if (!byId("tiers")) return;
    setText("support-desc", s.description);
    setText("support-cerfa", s.cerfaNote);
    setText("support-cta", s.ctaLabel);
    setText("support-cta-sub", s.ctaSubtext);

    const c = data.campaign;
    if (c.isOpen && c.goal > 0) {
      const pct = Math.max(0, Math.min(100, Math.round((c.raised / c.goal) * 100)));
      const bar = h("div", { class: "bar-fill" });
      fill("campaign", [
        h("div", { class: "campaign-head" }, [h("strong", { text: c.label }), h("span", { class: "campaign-raised", text: euro(c.raised) })]),
        h("div", { class: "bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(pct) }, [bar]),
        h("div", { class: "campaign-foot" }, [h("span", { text: `${pct} % de ${euro(c.goal)}` }), h("span", { text: `${c.donors} donateurs` })])
      ]);
      setTimeout(() => { bar.style.width = pct + "%"; }, 400);
    } else {
      fill("campaign", [h("strong", { text: c.label }), h("p", { class: "muted", text: c.closedMessage }), h("a", { href: c.lastCampaign.url, text: `Voir la ${c.lastCampaign.label}` })]);
    }

    const custom = byId("custom-amount");
    const featured = s.tiers.find((t) => t.featured) || s.tiers[0];
    const r2 = (n) => Math.round(n * 100) / 100;
    const btns = s.tiers.map((t) => {
      const b = h("button", { type: "button", class: "luggage-tag", role: "radio", "aria-checked": t === featured ? "true" : "false" }, [
        h("span", { class: "lt-hole", "aria-hidden": "true" }),
        h("b", { text: euro(t.amount) }),
        t.featured ? h("span", { class: "lt-badge", text: "le + choisi" }) : null
      ]);
      b.addEventListener("click", () => { select(t.amount, t.impact, b); custom.value = ""; });
      return b;
    });
    fill("tiers", btns);
    function select(amount, impact, btn) {
      btns.forEach((x) => x.setAttribute("aria-checked", x === btn ? "true" : "false"));
      setText("tax-gift", euro(amount));
      setText("tax-cost", euro(r2(amount * (1 - TAX_RATE))));
      setText("tax-impact", impact);
    }
    custom.addEventListener("input", () => {
      const v = Math.min(100000, Math.floor(Number(custom.value)));
      if (!Number.isFinite(v) || v <= 0) return;
      const tier = [...s.tiers].reverse().find((t) => v >= t.amount);
      select(v, tier ? tier.impact : "Chaque euro compte pour le prochain camp.", null);
    });
    select(featured.amount, featured.impact, btns[s.tiers.indexOf(featured)]);

    if (s.packing && byId("packing")) {
      fill("packing", s.packing.map((p) => h("li", null, [h("span", { class: "pk-box", "aria-hidden": "true" }), h("span", { text: p })])));
      whenSeen(byId("packing-wrap"));
    }
    if (s.security) setText("support-security", s.security);
    fill("commitments", data.commitments.map((x, i) => h("li", { class: `commitment cm-${i}` }, [h("span", { class: "cm-stamp", "aria-hidden": "true", text: "✓" }), h("strong", { text: x.title }), h("span", { text: x.text })])));
    whenSeen(byId("commitments"));
    fill("ways", data.otherWays.map((w, i) => h("article", { class: `way way-${i}` }, [h("span", { class: "way-tag", text: i ? "Entreprises" : "Bénévoles 18-28 ans" }), h("h3", { text: w.title }), h("p", { text: w.text }), h("a", { href: w.link, text: `${w.linkLabel} →` })])));
    const rm = data.edition2027.roadmap;
    fill("roadmap", rm.map((r, i) => h("li", { class: i === rm.length - 1 ? "is-goal" : null }, [h("span", { class: "milestone", "aria-hidden": "true" }, [h("b", { text: String(i + 1) })]), h("strong", { text: r.step }), h("span", { text: r.label })])));
    whenSeen(byId("roadmap"));
    setText("next-summary", data.edition2027.summary);
    fill("faq", data.faq.map((f) => h("details", null, [h("summary", { text: f.q }), h("p", { text: f.a })])));
    setupShare();
  }
  function setupShare() {
    const sh = data.share;
    if (!byId("share")) return;
    setText("share-title", sh.title);
    const url = /^https?:/i.test(location.href) ? location.origin + location.pathname.replace(/[^/]*$/, "") : data.links.instagramProjet;
    const msg = `${sh.text} ${url}`;
    const wa = byId("share-whatsapp"); wa.href = "https://wa.me/?text=" + encodeURIComponent(msg); wa.target = "_blank"; wa.rel = "noopener noreferrer";
    byId("share-mail").href = "mailto:?subject=" + encodeURIComponent("Le Projet Yerguir") + "&body=" + encodeURIComponent(msg);
    const fb = byId("share-feedback");
    byId("share-copy").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(url); fb.textContent = "Lien copié. Merci !"; } catch (e) { fb.textContent = url; }
    });
    const nat = byId("share-native");
    if (navigator.share) { nat.hidden = false; nat.addEventListener("click", () => navigator.share({ title: "Projet Yerguir", text: sh.text, url }).catch(() => {})); }
  }


  /* --------------------------------------------------------------------------
     9. Initialisation de la page
     -------------------------------------------------------------------------- */
  function init() {
    setupLinks();
    setupIntro();
    setupNavigation();
    renderHome();
    renderAbout();
    renderMap();
    setupArchives();
    renderEdition();
    renderGallery();
    renderSupport();
    revealOnScroll();
    animateCounters();
    const y = byId("current-year");
    if (y) y.textContent = String(new Date().getFullYear());
  }


  /* --------------------------------------------------------------------------
     10. Révélations au défilement
     -------------------------------------------------------------------------- */
  function revealOnScroll() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach((el) => el.classList.add("is-visible")); return; }
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("is-visible"); io.unobserve(x.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
