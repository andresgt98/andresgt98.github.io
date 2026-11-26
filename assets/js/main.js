(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else if (value !== undefined && value !== false) node.setAttribute(key, value);
    }
    node.append(...children.filter(Boolean));
    return node;
  };

  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));
  const image = (p) => `assets/img/projects/${p.id}.webp`;

  /* El texto en español se toma del propio HTML para no duplicarlo. */
  $$("[data-i18n]").forEach((n) => { UI.es[n.dataset.i18n] ??= n.textContent; });
  $$("[data-i18n-label]").forEach((n) => { UI.es[n.dataset.i18nLabel] ??= n.getAttribute("aria-label"); });

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* modo privado */ } }
  };

  const params = new URLSearchParams(location.search);
  const asked = params.get("lang") || store.get("lang") || (navigator.language || "es").slice(0, 2);
  const state = {
    lang: asked === "es" ? "es" : "en",
    filter: FILTERS.includes(params.get("filtro")) ? params.get("filtro") : "all",
    featured: FEATURED[0]
  };
  const t = (key) => UI[state.lang][key] ?? UI.es[key] ?? key;

  const syncUrl = () => {
    const url = new URL(location.href);
    if (state.filter === "all") url.searchParams.delete("filtro");
    else url.searchParams.set("filtro", state.filter);
    if (url.searchParams.has("lang")) url.searchParams.set("lang", state.lang);
    history.replaceState(null, "", url);
  };

  /* Reproductor de video: el iframe solo se carga cuando alguien lo pide. */
  const player = $("#player");
  const openVideo = (project, index = 0) => {
    const id = project.videos[index];
    $("#player-title").textContent = project.title[state.lang];
    $("#frame").replaceChildren(el("iframe", {
      src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
      title: project.title[state.lang],
      allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
      allowfullscreen: "",
      referrerpolicy: "strict-origin-when-cross-origin"
    }));
    const others = project.videos.length > 1
      ? project.videos.map((_, i) => el("button", {
          type: "button", class: "chip", "aria-pressed": String(i === index),
          onclick: () => { openVideo(project, i); $$("#player-foot .chip")[i].focus(); }
        }, `${t("watchN")} ${i + 1}`))
      : [];
    $("#player-foot").replaceChildren(...others,
      el("a", { href: `https://www.youtube.com/watch?v=${id}`, target: "_blank", rel: "noopener" }, t("youtube")));
    if (!player.open) player.showModal();
  };
  $("#close").addEventListener("click", () => player.close());
  player.addEventListener("click", (event) => { if (event.target === player) player.close(); });
  player.addEventListener("close", () => $("#frame").replaceChildren());

  const actions = (p) => el("div", { class: "actions" },
    p.videos.length > 0 && el("button", { type: "button", class: "btn btn-main", onclick: () => openVideo(p) }, t("watch")),
    ...(p.links || []).map((l) => el("a", { class: "btn", href: l.url, target: "_blank", rel: "noopener" }, l.label)),
    el("a", { class: "btn", href: BEHANCE + p.behance, target: "_blank", rel: "noopener" }, t("behance"))
  );

  const credits = (p) => el("p", { class: "credits" },
    el("span", { translate: "no" }, p.tech),
    el("span", {}, `${t("madeWith")} ${p.studio}`));

  /* Menú de selección de la portada. */
  const renderScreen = () => {
    const p = byId[state.featured];
    const screen = $("#screen");
    screen.setAttribute("aria-labelledby", `tab-${p.id}`);
    screen.replaceChildren(
      el("img", { src: image(p), alt: p.title[state.lang], width: 808, height: 632, fetchpriority: "high" }),
      el("div", { class: "screen-info" },
        el("h2", {}, p.title[state.lang]),
        el("p", {}, p.text[state.lang]),
        credits(p),
        actions(p))
    );
  };

  const choose = (id, focus) => {
    state.featured = id;
    $$("#menu [role=tab]").forEach((tab) => {
      const on = tab.id === `tab-${id}`;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) tab.focus();
    });
    renderScreen();
  };

  const renderMenu = () => {
    $("#menu").replaceChildren(...FEATURED.map((id) => el("button", {
      type: "button", role: "tab", id: `tab-${id}`, "aria-controls": "screen",
      onclick: () => choose(id)
    },
      el("img", { src: image(byId[id]), alt: "", width: 80, height: 63 }),
      el("span", {}, byId[id].title[state.lang]))));
    choose(state.featured);
  };

  $("#menu").addEventListener("keydown", (event) => {
    const now = FEATURED.indexOf(state.featured);
    const last = FEATURED.length - 1;
    const next = {
      ArrowDown: now === last ? 0 : now + 1, ArrowRight: now === last ? 0 : now + 1,
      ArrowUp: now === 0 ? last : now - 1, ArrowLeft: now === 0 ? last : now - 1,
      Home: 0, End: last
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(FEATURED[next], true);
  });

  /* Catálogo completo con filtros. */
  const renderGrid = () => {
    const list = PROJECTS.filter((p) => state.filter === "all" || p.tags.includes(state.filter));
    $("#grid").replaceChildren(...list.map((p) => {
      const picture = el("img", { src: image(p), alt: "", width: 808, height: 632, loading: "lazy" });
      const cover = p.videos.length
        ? el("button", { type: "button", class: "cover", "aria-label": `${t("watch")}: ${p.title[state.lang]}`, onclick: () => openVideo(p) },
            picture, el("span", { class: "play", "aria-hidden": "true" }))
        : el("div", { class: "cover" }, picture);
      return el("li", { class: "card" }, cover,
        el("h3", {}, p.title[state.lang]),
        el("p", {}, p.text[state.lang]),
        credits(p),
        actions(p));
    }));
    $("#count").textContent = `${list.length} ${t("shown")}`;
  };

  const renderFilters = () => {
    $("#filters").replaceChildren(...FILTERS.map((f) => el("button", {
      type: "button", class: "chip", "data-filter": f, "aria-pressed": String(f === state.filter),
      onclick: () => {
        state.filter = f;
        $$("#filters .chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === f)));
        renderGrid();
        syncUrl();
      }
    }, t(f))));
  };

  const applyLanguage = () => {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");
    $$("[data-i18n]").forEach((n) => { n.textContent = t(n.dataset.i18n); });
    $$("[data-i18n-label]").forEach((n) => { n.setAttribute("aria-label", t(n.dataset.i18nLabel)); });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
    $("#copied").textContent = "";
    renderMenu();
    renderFilters();
    renderGrid();
  };

  $$("[data-lang]").forEach((button) => button.addEventListener("click", () => {
    state.lang = button.dataset.lang;
    store.set("lang", state.lang);
    applyLanguage();
    syncUrl();
  }));

  $("#copy").addEventListener("click", async () => {
    let ok = true;
    try { await navigator.clipboard.writeText("andresgt.6@gmail.com"); } catch { ok = false; }
    $("#copied").textContent = t(ok ? "copiedOk" : "copiedNo");
  });

  applyLanguage();

  /* Los enlaces con ancla llegan antes de que exista el contenido generado. */
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
