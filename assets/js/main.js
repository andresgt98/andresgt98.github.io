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
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const savedFx = store.get("fx");
  const state = {
    lang: asked === "es" ? "es" : "en",
    filter: FILTERS.includes(params.get("filtro")) ? params.get("filtro") : "all",
    featured: FEATURED.includes(params.get("proyecto")) ? params.get("proyecto") : FEATURED[0],
    effects: savedFx ? savedFx === "on" : !reduced.matches
  };
  const t = (key) => UI[state.lang][key] ?? UI.es[key] ?? key;

  const syncUrl = () => {
    const url = new URL(location.href);
    if (state.filter === "all") url.searchParams.delete("filtro");
    else url.searchParams.set("filtro", state.filter);
    if (state.featured === FEATURED[0]) url.searchParams.delete("proyecto");
    else url.searchParams.set("proyecto", state.featured);
    if (url.searchParams.has("lang")) url.searchParams.set("lang", state.lang);
    history.replaceState(null, "", url);
  };

  /* Efectos */
  const applyEffects = () => {
    document.documentElement.classList.toggle("still", !state.effects);
    $("#fx-toggle").setAttribute("aria-pressed", String(state.effects));
    Background.setPaused(!state.effects);
  };
  $("#fx-toggle").addEventListener("click", () => {
    state.effects = !state.effects;
    store.set("fx", state.effects ? "on" : "off");
    applyEffects();
  });
  reduced.addEventListener("change", () => {
    if (store.get("fx")) return;
    state.effects = !reduced.matches;
    applyEffects();
  });

  /* Visor de video y capturas: el iframe y las imágenes solo se cargan cuando alguien los pide. */
  const player = $("#player");
  const showPlayer = () => {
    if (player.open) return;
    player.showModal();
    Background.setPaused(true);
  };

  let shot = null;
  const openGallery = (project, index = 0) => {
    shot = { project, index };
    const { file, alt } = project.gallery[index];
    $("#player-title").textContent = project.title[state.lang];
    $("#frame").replaceChildren(el("img", {
      src: `assets/img/gallery/${project.id}/${file}.webp`, alt: alt[state.lang], width: 1280, height: 720
    }));
    $("#player-foot").replaceChildren(...project.gallery.map((_, i) => el("button", {
      type: "button", class: "chip", "aria-pressed": String(i === index),
      "aria-label": `${t("screenshotN")} ${i + 1}`,
      onclick: () => { openGallery(project, i); $$("#player-foot .chip")[i].focus(); }
    }, String(i + 1))), el("span", { class: "caption", "aria-live": "polite" }, alt[state.lang]));
    showPlayer();
  };

  player.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!shot || !step) return;
    event.preventDefault();
    const total = shot.project.gallery.length;
    const next = (shot.index + step + total) % total;
    openGallery(shot.project, next);
    $$("#player-foot .chip")[next].focus();
  });

  const openVideo = (project, index = 0) => {
    shot = null;
    const id = project.videos[index];
    $("#player-title").textContent = project.title[state.lang];
    $("#frame").replaceChildren(el("iframe", {
      src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
      title: project.title[state.lang],
      allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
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
    showPlayer();
  };
  $("#close").addEventListener("click", () => player.close());
  player.addEventListener("click", (event) => { if (event.target === player) player.close(); });
  player.addEventListener("close", () => {
    $("#frame").replaceChildren();
    Background.setPaused(!state.effects);
  });

  const actions = (p, big) => {
    const items = [
      p.videos.length > 0 && el("button", { type: "button", class: `btn btn-main${big ? " btn-big" : ""}`, onclick: () => openVideo(p) }, t("watch")),
      p.gallery && el("button", { type: "button", class: `btn${big ? " btn-big" : ""}`, onclick: () => openGallery(p) }, t("screenshots")),
      ...(p.links || []).map((l) => el("a", { class: "btn", href: l.url, target: "_blank", rel: "noopener" }, l.label))
    ].filter(Boolean);
    return items.length ? el("div", { class: "actions" }, ...items) : null;
  };

  const credits = (p) => el("p", { class: "credits" },
    el("span", { translate: "no" }, p.tech),
    p.studio && el("span", {}, `${t("madeWith")} ${p.studio}`));

  /* Sala de selección de la portada */
  const renderBriefing = () => {
    const p = byId[state.featured];
    const panel = $("#briefing");
    panel.setAttribute("aria-labelledby", `tab-${p.id}`);
    panel.replaceChildren(...[
      el("div", { class: "copy" },
        el("h2", {}, p.title[state.lang]),
        el("p", {}, p.text[state.lang]),
        credits(p)),
      actions(p, true)
    ].filter(Boolean));
  };

  const choose = (id, focus) => {
    state.featured = id;
    $$("#party [role=tab]").forEach((tab) => {
      const on = tab.id === `tab-${id}`;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) tab.focus();
    });
    renderBriefing();
    Background.set(byId[id].theme);
  };

  const renderParty = () => {
    $("#party").replaceChildren(...FEATURED.map((id) => {
      const p = byId[id];
      return el("button", {
        type: "button", role: "tab", class: "slot", id: `tab-${id}`, "aria-controls": "briefing",
        onclick: () => { choose(id); syncUrl(); }
      },
        el("span", { class: "slot-inner" },
          el("img", { src: image(p), alt: "", width: 808, height: 632, style: `object-position: ${p.focus || "center"}` }),
          el("span", { class: "slot-name" }, (p.short || p.title)[state.lang])));
    }));
    choose(state.featured);
  };

  $("#party").addEventListener("keydown", (event) => {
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
    syncUrl();
  });

  /* Colección: al detenerse sobre un proyecto, el fondo toma su paleta. */
  let hover = 0;
  const preview = (p) => {
    clearTimeout(hover);
    hover = setTimeout(() => Background.set(p.theme), 320);
  };

  const tilt = (card, event) => {
    if (!state.effects || event.pointerType !== "mouse") return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--ry", `${((event.clientX - box.left) / box.width - 0.5) * 7}deg`);
    card.style.setProperty("--rx", `${(0.5 - (event.clientY - box.top) / box.height) * 6}deg`);
  };

  const renderGrid = () => {
    const list = PROJECTS.filter((p) => state.filter === "all" || p.tags.includes(state.filter));
    $("#grid").replaceChildren(...list.map((p) => {
      const picture = el("img", { src: image(p), alt: "", width: 808, height: 632, loading: "lazy" });
      const cover = p.videos.length
        ? el("button", { type: "button", class: "cover", "aria-label": `${t("watch")}: ${p.title[state.lang]}`, onclick: () => openVideo(p) },
            picture, el("span", { class: "play", "aria-hidden": "true" }))
        : p.gallery
          ? el("button", { type: "button", class: "cover", "aria-label": `${t("screenshots")}: ${p.title[state.lang]}`, onclick: () => openGallery(p) }, picture)
          : el("div", { class: "cover" }, picture);
      const card = el("li", { class: "card", style: `--own: ${p.theme.colors[2]}; view-transition-name: card-${p.id}` },
        cover,
        el("h3", {}, p.title[state.lang]),
        el("p", {}, p.text[state.lang]),
        credits(p),
        actions(p));
      card.addEventListener("pointerenter", () => preview(p));
      card.addEventListener("focusin", () => preview(p));
      card.addEventListener("pointerleave", () => {
        clearTimeout(hover);
        card.style.removeProperty("--rx");
        card.style.removeProperty("--ry");
      });
      card.addEventListener("pointermove", (event) => tilt(card, event));
      return card;
    }));
    $("#count").textContent = `${list.length} ${t("shown")}`;
  };

  const renderFilters = () => {
    $("#filters").replaceChildren(...FILTERS.map((f) => el("button", {
      type: "button", class: "chip", "data-filter": f, "aria-pressed": String(f === state.filter),
      onclick: () => {
        state.filter = f;
        $$("#filters .chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === f)));
        /* Si se cambia de filtro muy rápido, el navegador descarta la animación anterior. */
        if (state.effects && document.startViewTransition) document.startViewTransition(renderGrid).ready.catch(() => {});
        else renderGrid();
        syncUrl();
      }
    }, t(f))));
  };

  /* Sección activa en la barra; al volver a la portada regresa su paleta. */
  const links = $$(".top nav a");
  const sections = links.map((a) => $(a.getAttribute("href")));
  let current = null;
  const spy = () => {
    const line = innerHeight * 0.4;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const active = atEnd ? sections.at(-1) : sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1) || sections[0];
    if (active === current) return;
    const returning = current && active.id === "inicio";
    current = active;
    links.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === `#${active.id}`)));
    if (returning) {
      clearTimeout(hover);
      Background.set(byId[state.featured].theme);
    }
  };
  addEventListener("scroll", spy, { passive: true });

  const applyLanguage = () => {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");
    $$("[data-i18n]").forEach((n) => { n.textContent = t(n.dataset.i18n); });
    $$("[data-i18n-label]").forEach((n) => { n.setAttribute("aria-label", t(n.dataset.i18nLabel)); });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
    $("#copied").textContent = "";
    $("#whatsapp").href = `https://wa.me/573194181126?text=${encodeURIComponent(t("waText"))}`;
    renderParty();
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

  /* La foto del final repite su entrada cada vez que vuelve a verse. Se esconde
     solo cuando sale por completo, para que no parpadee al quedar a medias. */
  const me = $("#me");
  if ("IntersectionObserver" in window) {
    me.classList.add("armed");
    new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.35) me.classList.add("in");
      else if (!entry.isIntersecting) me.classList.remove("in");
    }, { threshold: [0, 0.35] }).observe(me);
  }

  applyEffects();
  applyLanguage();

  /* Los enlaces con ancla llegan antes de que exista el contenido generado. */
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  spy();
})();
