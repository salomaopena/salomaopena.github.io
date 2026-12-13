/* =========================================================
   Lógica do portfólio: i18n, tema, render, animações, GitHub API
   O conteúdo está em js/data.js
   ========================================================= */
(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let lang = root.lang === "en" ? "en" : "pt";
  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.pt[key] || key;
  const tr = (v) => (v && typeof v === "object" ? v[lang] ?? v.pt : v);

  /* ---------- Ícones ---------- */
  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3-5.8 3z"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.5 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5zm2.4 0L12 10.8 19.6 5H4.4zM20 7.1l-7.4 5.6a1 1 0 0 1-1.2 0L4 7.1V19h16V7.1z"/></svg>',
    external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7z"/></svg>',
  };

  const LANG_COLORS = {
    PHP: "#777BB4", Python: "#3572A5", JavaScript: "#F1E05A", Dart: "#00B4AB",
    "Jupyter Notebook": "#DA5B0B", HTML: "#E34C26", Blade: "#F7523F", TypeScript: "#3178C6", CSS: "#563D7C",
  };

  /* ---------- Contactos e links fixos ---------- */
  function renderSocials() {
    const s = PROFILE.socials;
    const links = [
      ["github", s.github, "GitHub"],
      ["linkedin", s.linkedin, "LinkedIn"],
      ["youtube", s.youtube, "YouTube"],
    ];
    if (PROFILE.whatsapp) links.push(["whatsapp", "https://wa.me/" + PROFILE.whatsapp.replace(/\D/g, ""), "WhatsApp"]);
    if (PROFILE.email) links.push(["email", "mailto:" + PROFILE.email, "Email"]);
    const html = links
      .filter(([, url]) => url)
      .map(([k, url, label]) => `<a href="${esc(url)}" ${k === "email" ? "" : 'target="_blank" rel="noopener"'} aria-label="${label}" title="${label}">${ICONS[k]}</a>`)
      .join("");
    $$("[data-socials]").forEach((el) => (el.innerHTML = html));

    $("#ytLink").href = s.youtube;
    if (PROFILE.email) {
      const b = $("#emailBtn");
      b.href = "mailto:" + PROFILE.email;
      b.hidden = false;
    }
    if (PROFILE.whatsapp) {
      const wa = $("#waBtn");
      wa.href = "https://wa.me/" + PROFILE.whatsapp.replace(/\D/g, "");
      wa.hidden = false;
      if (!PROFILE.email) wa.classList.replace("btn--ghost", "btn--primary");
    }
    const orcid = $("#orcidLink"), lattes = $("#lattesLink");
    if (PROFILE.orcid) orcid.href = PROFILE.orcid; else orcid.remove();
    if (PROFILE.lattes) lattes.href = PROFILE.lattes; else lattes.remove();
    $("#year").textContent = new Date().getFullYear();
  }

  // Vídeos leves: mostra a miniatura e só carrega o leitor do YouTube quando se clica
  function renderVideos() {
    const fmt = new Intl.DateTimeFormat(lang === "pt" ? "pt-PT" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
    $("#ytVideos").innerHTML = (PROFILE.youtubeVideos || [])
      .map((v) => (typeof v === "string" ? { id: v } : v))
      .map((v) => `<article class="video reveal">
        <button class="video__media" type="button" data-yt="${esc(v.id)}" aria-label="${esc(t("yt.play"))}: ${esc(v.title || "")}">
          <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">
          <span class="video__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>
        </button>
        ${v.title ? `<div class="video__body"><h3>${esc(v.title)}</h3>${v.date ? `<time datetime="${esc(v.date)}">${fmt.format(new Date(v.date + "T12:00:00"))}</time>` : ""}</div>` : ""}
      </article>`)
      .join("");
  }
  $("#ytVideos").addEventListener("click", (e) => {
    const b = e.target.closest("[data-yt]");
    if (!b) return;
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?autoplay=1&rel=0`;
    f.title = b.getAttribute("aria-label");
    f.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
    f.allowFullscreen = true;
    b.replaceWith(f);
  });

  /* ---------- Secções dependentes do idioma ---------- */
  function renderHighlights() {
    $("#highlights").innerHTML = HIGHLIGHTS.map((h) => {
      const m = /^(\d+)(.*)$/.exec(h.big);
      const big = m ? `<b data-count="${m[1]}" data-suffix="${esc(m[2])}">${esc(h.big)}</b>` : `<b>${esc(h.big)}</b>`;
      return `<li class="reveal">${big}<span>${esc(tr(h.label))}</span></li>`;
    }).join("");
  }

  function renderSkills() {
    $("#skillsGrid").innerHTML = SKILLS.map(
      (g) => `<article class="skill-card reveal">
        <h3>${esc(tr(g.title))}</h3>
        <ul class="stack">${g.items
          .map((i) => `<li>${i.icon ? `<i class="${esc(i.icon)}" aria-hidden="true"></i>` : ""}${esc(tr(i.name))}</li>`)
          .join("")}</ul>
      </article>`
    ).join("");
  }

  let activeFilter = "all";
  function renderFilters() {
    const cats = [["all", t("projects.all")], ...Object.entries(CATEGORIES).map(([k, v]) => [k, tr(v)])];
    $("#filters").innerHTML = cats
      .map(([k, label]) => `<button type="button" role="tab" class="filter${k === activeFilter ? " is-active" : ""}" data-filter="${k}" aria-selected="${k === activeFilter}">${esc(label)}</button>`)
      .join("");
  }

  function renderProjects() {
    const gh = "https://github.com/" + PROFILE.githubUser + "/";
    $("#projectsGrid").innerHTML = PROJECTS.map((p, i) => {
      const name = tr(p.name), link = p.url || gh + p.repo;
      const label = t(p.url ? "projects.visit" : "projects.code");
      return `<article class="project reveal${i === 0 ? " project--feature" : ""}" data-cat="${esc(p.category)}">
        <p class="project__cat">${esc(tr(CATEGORIES[p.category]))}</p>
        <h3>${esc(name)}</h3>
        <p class="project__desc">${esc(tr(p.desc))}</p>
        ${p.extra ? `<p class="project__extra">+ ${p.extra.map((r) => `<a href="${gh}${esc(r)}" target="_blank" rel="noopener">${esc(r)}</a>`).join(" · ")}</p>` : ""}
        <div class="project__foot">
          <ul class="tags">${p.tags.map((x) => `<li class="tag">${esc(tr(x))}</li>`).join("")}</ul>
          <a class="project__link" href="${esc(link)}" target="_blank" rel="noopener" aria-label="${esc(name)}: ${esc(label)}">${p.url ? ICONS.external : ICONS.github}${esc(label)}</a>
        </div>
      </article>`;
    }).join("");
    applyFilter();
  }

  function applyFilter() {
    const all = $$(".project");
    all.forEach((el) => {
      el.classList.toggle("is-hidden", activeFilter !== "all" && el.dataset.cat !== activeFilter);
      el.classList.toggle("project--feature", activeFilter === "all" && el === all[0]);
    });
    fillGrid();
  }

  // Anima a entrada dos cartões visíveis depois de filtrar
  function animateCards() {
    $$(".project:not(.is-hidden)").forEach((el, i) => {
      el.classList.remove("is-entering");
      void el.offsetWidth;
      el.style.setProperty("--d", i * 60 + "ms");
      el.classList.add("is-entering", "is-visible");
    });
  }

  // Luz que segue o rato dentro do cartão
  function setupSpotlight() {
    ["#projectsGrid", "#skillsGrid"].forEach((sel) => $(sel).addEventListener("pointermove", (e) => {
      const card = e.target.closest(".project, .skill-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    }, { passive: true }));
  }

  // Evita um buraco na última linha: o último cartão ocupa o espaço que sobra
  function fillGrid() {
    const grid = $("#projectsGrid");
    const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const shown = $$(".project:not(.is-hidden)", grid);
    shown.forEach((el) => el.classList.remove("project--wide"));
    if (cols < 2 || !shown.length) return;
    const cells = shown.reduce((n, el) => n + (el.classList.contains("project--feature") ? 2 : 1), 0);
    if (cells % cols === cols - 1) shown[shown.length - 1].classList.add("project--wide");
  }

  function renderPubs() {
    $("#pubsList").innerHTML = PUBLICATIONS.map((p, i) => {
      const title = esc(tr(p.title));
      return `<li class="row reveal${i === 0 ? " row--hl" : ""}">
        <span class="row__when">${p.year ? esc(p.year) : ""}</span>
        <div>
          <p class="row__type">${esc(tr(p.type))}</p>
          <h3>${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${title}</a>` : title}</h3>
          <p>${esc(tr(p.venue))}</p>
        </div>
      </li>`;
    }).join("");
  }

  function renderTimeline() {
    $("#timeline").innerHTML = EXPERIENCE.map(
      (e) => `<li class="row reveal">
        <span class="row__when">${esc(tr(e.period))}</span>
        <div>
          <h3>${esc(tr(e.role))}</h3>
          <p class="row__org">${esc(tr(e.org))}</p>
          <p>${esc(tr(e.desc))}</p>
        </div>
      </li>`
    ).join("");
  }

  function renderEducation() {
    $("#eduList").innerHTML = EDUCATION.map(
      (e) => `<li class="row reveal">
        <span class="row__when">${esc(tr(e.period))}</span>
        <div>
          <h3>${esc(tr(e.degree))}</h3>
          <p>${esc(tr(e.org))}</p>
          ${e.note ? `<p class="note">${esc(tr(e.note))}</p>` : ""}
        </div>
      </li>`
    ).join("");
  }

  function renderCerts() {
    $("#certList").innerHTML = CERTIFICATIONS.map((c) => `<li class="cert${c.highlight ? " cert--hl" : ""}">${esc(tr(c.name))}</li>`).join("");
  }

  /* ---------- GitHub API ---------- */
  let ghRepos = null;
  const FALLBACK_REPOS = [
    { name: "blogapp", description: "", language: "PHP", stargazers_count: 0 },
    { name: "flasksite", description: "Site de notícias usando Flask", language: "HTML", stargazers_count: 0 },
    { name: "localization", description: "CodeIgniter Multilanguage App", language: "PHP", stargazers_count: 0 },
    { name: "opencv-project", description: "", language: "Jupyter Notebook", stargazers_count: 0 },
    { name: "portal_online", description: "Website desenvolvido em Node.js", language: "JavaScript", stargazers_count: 2 },
    { name: "sislogin", description: "Sistema de Autenticação", language: "PHP", stargazers_count: 1 },
  ];

  async function loadRepos() {
    const key = "gh-repos-v1";
    try {
      const cached = JSON.parse(sessionStorage.getItem(key) || "null");
      if (cached) return cached;
      const res = await fetch(`https://api.github.com/users/${PROFILE.githubUser}/repos?sort=updated&per_page=40`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) throw new Error(res.status);
      const featured = new Set(PROJECTS.flatMap((p) => [p.repo, ...(p.extra || [])]).filter(Boolean).map((r) => r.toLowerCase()));
      const list = (await res.json())
        .filter((r) => !r.fork && !featured.has(r.name.toLowerCase()) && r.name.toLowerCase() !== PROFILE.githubUser.toLowerCase())
        .slice(0, 6)
        .map(({ name, description, language, stargazers_count, html_url, pushed_at }) => ({ name, description, language, stargazers_count, html_url, pushed_at }));
      sessionStorage.setItem(key, JSON.stringify(list));
      return list;
    } catch (e) {
      return FALLBACK_REPOS;
    }
  }

  function renderRepos() {
    const ul = $("#ghList");
    if (!ghRepos) {
      ul.innerHTML = `<li class="muted">${esc(t("gh.loading"))}</li>`;
      return;
    }
    const fmt = new Intl.DateTimeFormat(lang === "pt" ? "pt-PT" : "en-GB", { month: "short", year: "numeric" });
    ul.innerHTML = ghRepos
      .map((r) => {
        const url = r.html_url || `https://github.com/${PROFILE.githubUser}/${r.name}`;
        return `<li class="gh__item"><a href="${esc(url)}" target="_blank" rel="noopener">
          <span class="gh__name">${esc(r.name)}</span>
          <span class="gh__stars">${ICONS.star} ${Number(r.stargazers_count) || 0}</span>
          ${r.description ? `<span class="gh__desc">${esc(r.description)}</span>` : ""}
          <span class="gh__meta">
            ${r.language ? `<span class="gh__lang" style="--lang:${LANG_COLORS[r.language] || "var(--primary)"}">${esc(r.language)}</span>` : ""}
            ${r.pushed_at ? `<span>${esc(t("gh.updated"))} ${fmt.format(new Date(r.pushed_at))}</span>` : ""}
          </span>
        </a></li>`;
      })
      .join("");
  }

  /* ---------- i18n ---------- */
  function applyLang() {
    root.lang = lang;
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    $("#langLabel").textContent = lang === "pt" ? "EN" : "PT";
    renderHighlights();
    renderSkills();
    renderFilters();
    renderProjects();
    renderPubs();
    renderTimeline();
    renderEducation();
    renderCerts();
    renderRepos();
    renderVideos();
    restartTyping();
    observeReveals();
  }

  /* ---------- Efeito de escrita ---------- */
  let typingTimer;
  function restartTyping() {
    clearTimeout(typingTimer);
    const el = $("#typed");
    const roles = ROLES[lang];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = roles[0];
      return;
    }
    let r = 0, i = 0, deleting = false;
    const tick = () => {
      const word = roles[r];
      i += deleting ? -1 : 1;
      el.textContent = word.slice(0, i);
      let delay = deleting ? 35 : 70;
      if (!deleting && i === word.length) { deleting = true; delay = 2000; }
      else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
      typingTimer = setTimeout(tick, delay);
    };
    tick();
  }

  /* ---------- Contadores e entrada ao fazer scroll ---------- */
  function animateCount(el) {
    const target = +el.dataset.count, suffix = el.dataset.suffix || "";
    const start = performance.now(), dur = 1400;
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = "IntersectionObserver" in window && !reduced
    ? new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-visible");
          $$("[data-count]", e.target).forEach((c) => { if (!c.dataset.done) { c.dataset.done = 1; animateCount(c); } });
          io.unobserve(e.target);
        });
      }, { threshold: 0.1 })
    : null;

  function observeReveals() {
    $$(".reveal:not(.is-visible)").forEach((el, idx) => {
      if (!io) return el.classList.add("is-visible");
      el.style.transitionDelay = (idx % 4) * 70 + "ms";
      io.observe(el);
    });
  }

  /* ---------- Indicador lateral de secções ---------- */
  function setupDots() {
    const ids = ["top", "about", "projects", "research", "experience", "contact"];
    const box = $("#dots");
    box.innerHTML = ids.map((id, i) => `<a href="#${id}" aria-label="${id}">0${i}</a>`).join("");
    const links = $$("a", box);
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- Estatísticas de visitas (GoatCounter, sem cookies) ---------- */
  function setupAnalytics() {
    const code = (PROFILE.goatcounter || "").trim();
    if (!code || location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:") return;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${encodeURIComponent(code)}.goatcounter.com/count`;
    document.body.appendChild(s);
  }

  /* ---------- Navbar ---------- */
  function setupNav() {
    const nav = $("#nav"), menu = $("#navMenu"), btn = $("#menuBtn");
    const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 20);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const close = () => {
      menu.classList.remove("is-open");
      nav.classList.remove("menu-open");
      btn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-lock");
    };
    btn.addEventListener("click", () => {
      const open = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", open);
      nav.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("menu-lock", open);
    });
    // tocar no fundo do painel (fora dos links) também fecha
    menu.addEventListener("click", (e) => { if (e.target === menu) close(); });
    // se o ecrã passar para desktop com o menu aberto, fecha
    matchMedia("(min-width: 861px)").addEventListener("change", (m) => m.matches && close());
    $$("a", menu).forEach((a) => a.addEventListener("click", close));
    addEventListener("keydown", (e) => e.key === "Escape" && close());

    const links = $$("a", menu);
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((a) => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });
  }

  /* ---------- Tema ---------- */
  function setupTheme() {
    $("#themeBtn").addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      $('meta[name="theme-color"]').content = next === "dark" ? "#0B1120" : "#F8FAFC";
    });
  }

  /* ---------- Init ---------- */
  renderSocials();
  setupAnalytics();
  setupNav();
  setupDots();
  setupSpotlight();
  setupTheme();

  $("#langBtn").addEventListener("click", () => {
    lang = lang === "pt" ? "en" : "pt";
    localStorage.setItem("lang", lang);
    applyLang();
  });

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    activeFilter = b.dataset.filter;
    $$(".filter").forEach((f) => {
      const on = f === b;
      f.classList.toggle("is-active", on);
      f.setAttribute("aria-selected", on);
    });
    applyFilter();
    if (!reduced) animateCards();
  });

  addEventListener("resize", fillGrid, { passive: true });

  applyLang();
  loadRepos().then((list) => { ghRepos = list; renderRepos(); });
})();
