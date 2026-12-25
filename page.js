/* Le site de Kame. Les textes sont dans la page ; sans ce script, tout se lit et tous les liens marchent. */
(() => {
  const $ = (s) => document.querySelector(s), calm = matchMedia("(prefers-reduced-motion: reduce)");

  // toutes les pages : Community s'ouvre au survol, au doigt et au clavier ; Kame s'endort quand on arrive en bas
  const club = $(".club"), toggle = club.querySelector("button"); let later = 0; club.dataset.js = "";
  const fold = (open) => { clearTimeout(later); club.toggleAttribute("data-open", open); toggle.setAttribute("aria-expanded", open); };
  club.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") fold(true); });
  club.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") later = setTimeout(fold, 220, false); });
  toggle.onclick = (e) => fold(e.detail && matchMedia("(hover: hover)").matches ? true : !club.hasAttribute("data-open"));
  club.addEventListener("focusout", (e) => { if (e.relatedTarget && !club.contains(e.relatedTarget)) fold(false); });
  document.addEventListener("pointerdown", (e) => { if (!club.contains(e.target)) fold(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && club.hasAttribute("data-open")) { if (club.contains(document.activeElement)) toggle.focus(); fold(false); } });
  const sleeper = $(".sleeper"); new IntersectionObserver(([e]) => { if (e.isIntersecting) sleeper.dataset.asleep = ""; }, { threshold: 1 }).observe(sleeper);

  // Musique : la vraie fenêtre du plugin, posée sur l'image ; sur un petit écran, l'image suffit
  const demo = $("#demo");
  if (demo && matchMedia("(min-width: 701px)").matches) new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return; io.disconnect();
    const f = Object.assign(document.createElement("iframe"), { src: demo.dataset.src, title: demo.dataset.title }), still = demo.firstElementChild, W = 1440;
    addEventListener("message", (m) => { if (m.origin === location.origin && m.data?.demo === "ready") f.classList.add("on"); });
    new ResizeObserver(() => { const k = demo.clientWidth / W; Object.assign(f.style, { width: `${W}px`, height: `${demo.clientHeight / k}px`, transformOrigin: "0 0", transform: `scale(${k})` }); }).observe(demo);
    still.after(f);
  }, { rootMargin: "50%" }).observe(demo);

  const visit = $("#visit"); if (!visit) return;

  /** Fondu entre deux vues : l'ancienne reste dessous le temps du passage, jamais de trou. */
  const swap = (old, next) => {
    for (const v of next.parentNode.children) v.classList.remove("on", "was");
    old.classList.add("was"); if (next.readyState) next.currentTime = 0;
    next.classList.add("on"); clearTimeout(next.parentNode.t); next.parentNode.t = setTimeout(() => old.classList.remove("was"), 400);
  };
  const film = $("#film");

  // 2. la visite : cinq onglets. Une boucle ne se charge que si on s'en approche, et seule celle qu'on regarde tourne.
  const dock = $(".dock"), screen = $("#screen"), phrase = $("#phrase"), tabs = [...dock.children], views = [...screen.children];
  let tab = 0, seen = false;
  const poster = (v) => { if (v.dataset.poster) { v.poster = v.dataset.poster; delete v.dataset.poster; } };
  const load = (i) => { const v = views[i]; poster(v); if (v.preload === "none" && !calm.matches) { v.preload = "auto"; v.load(); } };
  const run = () => views.forEach((v, i) => { if (i === tab && seen && !calm.matches && !film?.open) v.play().catch(() => {}); else v.pause(); });
  const mark = () => { const b = tabs[tab]; dock.style.setProperty("--x", `${b.offsetLeft}px`); dock.style.setProperty("--w", `${b.offsetWidth}px`); };
  const show = (i) => {
    if (i === tab) return;
    load(i); const old = tab; tab = i; poster(views[i]); swap(views[old], views[i]); visit.dataset.tab = tabs[i].id.slice(4);
    tabs.forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; }); screen.setAttribute("aria-labelledby", tabs[i].id);
    const s = document.createElement("span"); s.textContent = tabs[i].dataset.say; phrase.replaceChildren(s); mark(); run();
  };
  tabs.forEach((b, i) => { b.onclick = () => show(i); for (const e of ["pointerenter", "focus"]) b.addEventListener(e, () => load(i)); });
  dock.addEventListener("keydown", (e) => {
    const to = { ArrowRight: tab + 1, ArrowLeft: tab - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (to === undefined) return;
    e.preventDefault(); show((to + tabs.length) % tabs.length); tabs[tab].focus();
  });
  new IntersectionObserver(([e]) => { if (e.isIntersecting) { load(tab); views.forEach(poster); } }, { rootMargin: "60%" }).observe(screen);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }, { threshold: .35 }).observe(screen);
  new ResizeObserver(mark).observe(dock); document.fonts?.ready.then(mark); calm.addEventListener("change", run);

  if (film) {
    const video = film.querySelector("video");
    $("#film-open").onclick = () => { film.showModal(); run(); video.play().catch(() => {}); };
    $("#film-close").onclick = () => film.close(); film.onclick = (e) => { if (e.target === film) film.close(); };
    film.addEventListener("close", () => { video.pause(); run(); });
  }

  // 3. l'étagère : la 3D ne se charge qu'à son approche ; sans elle, l'image reste
  const cases = $(".cases"); let shelf = null;
  const says = ({ game, open }) => { $("#shelf-says").textContent = open || document.activeElement === cases ? game.title : ""; };
  new IntersectionObserver(async ([e], io) => {
    if (!e.isIntersecting) return; io.disconnect();
    try { await new Promise((ok, ko) => document.head.append(Object.assign(document.createElement("script"), { src: cases.dataset.script, onload: ok, onerror: ko }))); shelf = window.kameShelf = await KameShelf.create(cases, { still: calm.matches, onChange: says }); cases.dataset.live = ""; } catch (err) { console.info("étagère : image fixe", err?.message ?? ""); }
  }, { rootMargin: "70%" }).observe(cases);
  cases.addEventListener("keydown", (e) => { if (shelf?.key(e.key)) e.preventDefault(); });
  cases.addEventListener("focus", () => shelf?.tell());

  // 4. les thèmes : un film par thème, et la page prend ses couleurs
  const frame = $("#look"), root = document.documentElement, scenes = {}, looks = [...document.getElementsByName("look")];
  let near = false;
  const loop = (name) => { const v = views[0].cloneNode(true); v.className = ""; v.preload = "none"; v.removeAttribute("data-poster"); v.poster = `media/${name}.webp`; [...v.children].forEach((s, i) => { s.src = `media/${name}${i ? "" : ".av1"}.mp4`; }); v.muted = true; return v; };
  const play = () => { for (const v of Object.values(scenes)) if (v.classList.contains("on") && near && !calm.matches) v.play().catch(() => {}); else v.pause(); };
  function wear() {
    const pick = looks.find((i) => i.checked) ?? looks[0], look = pick.value, old = frame.querySelector(".on"), name = `themes/${look}`;
    const v = (scenes[name] ??= loop(name)); if (!v.parentNode) { frame.append(v); void v.offsetWidth; }
    if (old && old !== v) swap(old, v); else v.classList.add("on");
    root.dataset.look = look; frame.setAttribute("aria-label", pick.ariaLabel); play();
  }
  for (const i of looks) i.onchange = wear;
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); wear(); new IntersectionObserver(([x]) => { near = x.isIntersecting; play(); }, { threshold: .25 }).observe(frame); } }, { rootMargin: "80%" }).observe(frame);
  calm.addEventListener("change", play);

  // 5. l'appareil du visiteur est mis en avant, et chaque bouton prend le fichier de la dernière version. Sans réponse, il garde celui écrit dans la page.
  const get = $("#get"); if (!get.dataset.repo) return; // pas encore sorti
  const ua = navigator.userAgent, mine = /android/i.test(ua) ? "android" : /linux/i.test(ua) ? "deck" : /windows/i.test(ua) ? "windows" : null, button = (id) => $(`[data-system="${id}"] .key`);
  if (mine) get.dataset.mine = mine;
  const FILES = { windows: /^Kame_.+_x64-setup\.exe$/, deck: /^Kame_.+_amd64\.AppImage$/, android: /^Kame_.+_android-arm64\.apk$/ };
  new IntersectionObserver(async ([e], io) => {
    if (!e.isIntersecting) return; io.disconnect();
    try {
      const r = await fetch(`https://api.github.com/repos/${get.dataset.repo}/releases?per_page=12`, { headers: { Accept: "application/vnd.github+json" }, signal: AbortSignal.timeout(6000) }); if (!r.ok) return;
      const all = await r.json(); let number = "";
      for (const [id, name] of Object.entries(FILES)) if (button(id)) for (const v of all) { // de la plus récente à la plus ancienne
        const a = !v.draft && v.assets.find((x) => name.test(x.name) && x.browser_download_url.startsWith("https://github.com/")); if (!a) continue;
        button(id).href = a.browser_download_url; number ||= v.tag_name.replace(/^v/, ""); break;
      }
      if (/^[\w.-]{1,24}$/.test(number)) $("#number").textContent = ` ${number}`;
    } catch { /* hors ligne ou trop de demandes : les liens de la page restent */ }
  }, { rootMargin: "120%" }).observe(get);
})();
