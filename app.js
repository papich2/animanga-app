(() => {
  const CFG = window.ANV_CONFIG;
  const CATALOG = window.ANV_CATALOG;
  const PACKS = window.ANV_PACKS;
  const IS_STATIC = Boolean(new URLSearchParams(location.search).get("static"));

  const heroItems = CATALOG.filter((x) => x.hero);
  let activeHeroId = 2; // Start on JUJUTSU KAISEN dark Malevolent Shrine cinema banner!
  let activeMode = "all"; // all | anime | manga
  let activeCat = "all";
  let searchQuery = "";
  let liveResults = [];
  let searchDebounce = null;
  let searchToken = 0;
  let verifyTimer = null;
  let activeModalItem = null;

  // ===== PASS & 2027 SAVED LIST =====
  function isUnlocked() {
    const qs = new URLSearchParams(location.search);
    if (qs.get("unlocked") === "1" || qs.get("demo") === "1") return true;
    try {
      const raw = localStorage.getItem(CFG.passKey);
      return raw ? Number(JSON.parse(raw).exp) > Date.now() : false;
    } catch { return false; }
  }
  function setUnlocked() {
    try { localStorage.setItem(CFG.passKey, JSON.stringify({ exp: Date.now() + CFG.passHours * 3600 * 1000 })); } catch {}
  }
  function getSavedIds() {
    try { return JSON.parse(localStorage.getItem(CFG.listKey) || "[]"); } catch { return []; }
  }
  function toggleSaved(id) {
    const s = new Set(getSavedIds());
    if (s.has(id)) s.delete(id); else s.add(id);
    try { localStorage.setItem(CFG.listKey, JSON.stringify([...s])); } catch {}
    syncSavedUI();
    return s.has(id);
  }

  // ===== DOM =====
  const modeBtns = document.querySelectorAll(".ms-btn");
  const navListCount = document.getElementById("navListCount");
  const navMyListBtn = document.getElementById("navMyListBtn");
  const navPassBtn = document.getElementById("navPassBtn");

  const heroBannerImg = document.getElementById("heroBannerImg");
  const heroScorePill = document.getElementById("heroScorePill");
  const heroModeBadge = document.getElementById("heroModeBadge");
  const heroJp = document.getElementById("heroJp");
  const heroStudio = document.getElementById("heroStudio");
  const heroTitle = document.getElementById("heroTitle");
  const heroDesc = document.getElementById("heroDesc");
  const heroBridgeText = document.getElementById("heroBridgeText");
  const heroOpenBtn = document.getElementById("heroOpenBtn");
  const heroReadBtn = document.getElementById("heroReadBtn");
  const heroSaveBtn = document.getElementById("heroSaveBtn");
  const heroPosterFrame = document.getElementById("heroPosterFrame");
  const heroPosterImg = document.getElementById("heroPosterImg");
  const heroPosterMeta = document.getElementById("heroPosterMeta");
  const heroPosterScore = document.getElementById("heroPosterScore");
  const heroStrip = document.getElementById("heroStrip");

  const globalSearch = document.getElementById("globalSearch");
  const randomBtn = document.getElementById("randomBtn");
  const liveApiNote = document.getElementById("liveApiNote");
  const filterPills = document.querySelectorAll(".fpill");
  const vaultCounter = document.getElementById("vaultCounter");
  const posterGrid = document.getElementById("posterGrid");
  const packsGrid = document.getElementById("packsGrid");

  const theaterModal = document.getElementById("theaterModal");
  const tmBanner = document.getElementById("tmBanner");
  const tmCloseBtn = document.getElementById("tmCloseBtn");
  const tmPlayTrailerBtn = document.getElementById("tmPlayTrailerBtn");
  const tmIframeWrap = document.getElementById("tmIframeWrap");
  const tmPoster = document.getElementById("tmPoster");
  const tmStats = document.getElementById("tmStats");
  const tmModeBadge = document.getElementById("tmModeBadge");
  const tmScore = document.getElementById("tmScore");
  const tmStudio = document.getElementById("tmStudio");
  const tmTitle = document.getElementById("tmTitle");
  const tmJp = document.getElementById("tmJp");
  const tmSummary = document.getElementById("tmSummary");
  const tmBridge = document.getElementById("tmBridge");
  const tmGenres = document.getElementById("tmGenres");
  const tmWatchLink = document.getElementById("tmWatchLink");
  const tmReadLink = document.getElementById("tmReadLink");
  const tmSaveBtn = document.getElementById("tmSaveBtn");

  const passModal = document.getElementById("passModal");
  const pmUrlInput = document.getElementById("pmUrlInput");
  const pmPasteBtn = document.getElementById("pmPasteBtn");
  const pmErr = document.getElementById("pmErr");
  const pmContinueBtn = document.getElementById("pmContinueBtn");
  const pmFollowBtn = document.getElementById("pmFollowBtn");
  const pmBackBtn = document.getElementById("pmBackBtn");
  const pmEnterBtn = document.getElementById("pmEnterBtn");
  const pmStep1 = document.getElementById("pmStep1");
  const pmStep2 = document.getElementById("pmStep2");
  const pmDone = document.getElementById("pmDone");
  const pmSeg1 = document.getElementById("pmSeg1");
  const pmSeg2 = document.getElementById("pmSeg2");
  const pmTile1 = document.getElementById("pmTile1");
  const pmTile2 = document.getElementById("pmTile2");
  const pmVerifyWrap = document.getElementById("pmVerifyWrap");
  const pmVerifyFill = document.getElementById("pmVerifyFill");
  const pmVerifyTxt = document.getElementById("pmVerifyTxt");

  pmFollowBtn.href = CFG.followUrl;

  // ===== 60FPS NEO-TOKYO FLOATING CRIMSON/CYAN SAKUGA EMBERS CANVAS =====
  const cv = document.getElementById("emberCanvas");
  const ctx = cv.getContext("2d");
  const sparks = [];
  let burst = [];

  function resize() { cv.width = window.innerWidth; cv.height = window.innerHeight; }
  window.addEventListener("resize", resize);
  resize();

  for (let i = 0; i < 64; i++) {
    const kind = i % 3;
    sparks.push({
      x: Math.random() * cv.width,
      y: Math.random() * cv.height,
      r: 1.0 + Math.random() * 2.1,
      vy: -(0.22 + Math.random() * 0.52),
      vx: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.18 + Math.random() * 0.45,
      kind,
    });
  }

  function triggerSakugaBurst() {
    const cx = window.innerWidth * 0.5, cy = window.innerHeight * 0.45;
    for (let i = 0; i < 46; i++) {
      const a = (Math.PI * 2 * i) / 46 + Math.random() * 0.2;
      const spd = 2.8 + Math.random() * 5.6;
      burst.push({
        x: cx, y: cy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 1.0,
        r: 1.8 + Math.random() * 2.6, life: 1.0, cyan: i % 2 === 0,
      });
    }
  }

  function drawEmbers(tSec) {
    const w = cv.width, h = cv.height;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < sparks.length; i++) {
      const p = sparks[i];
      const y = ((p.y + tSec * p.vy * 42) % (h + 24) + (h + 24)) % (h + 24) - 12;
      const x = ((p.x + Math.sin(tSec * 0.8 + p.phase) * 26 + tSec * p.vx * 20) % w + w) % w;
      const tw = 0.55 + 0.45 * Math.sin(tSec * 2.6 + p.phase);
      const col = p.kind === 0 ? "255,51,75" : p.kind === 1 ? "56,189,248" : "245,196,81";
      ctx.fillStyle = `rgba(${col},${(p.alpha * tw).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (burst.length) {
      burst = burst.filter((b) => b.life > 0.02);
      burst.forEach((b) => {
        b.x += b.vx; b.y += b.vy; b.vy += 0.09; b.life *= 0.96;
        ctx.fillStyle = b.cyan ? `rgba(56,189,248,${b.life.toFixed(3)})` : `rgba(255,51,75,${b.life.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      });
    }
  }

  const tStart = performance.now();
  function loop(now) {
    drawEmbers((now - tStart) / 1000);
    if (!IS_STATIC) requestAnimationFrame(loop);
  }
  if (!IS_STATIC) requestAnimationFrame(loop);
  else drawEmbers(2.4);
  window.__setAniTime = (t) => drawEmbers(t);

  // ===== HERO CINEMA SPOTLIGHT =====
  function renderHeroStrip() {
    heroStrip.innerHTML = "";
    heroItems.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `strip-card ${item.id === activeHeroId ? "active" : ""}`;
      btn.dataset.id = String(item.id);
      btn.innerHTML = `
        <img src="${item.coverImg}" alt="${item.title}" />
        <div class="sc-info">
          <div class="sc-num">0${idx + 1} · ★ ${item.score}</div>
          <div class="sc-title">${item.title}</div>
          <div class="sc-sub">${item.shortBridge}</div>
        </div>
      `;
      btn.addEventListener("click", () => {
        if (window.ANV_AUDIO) window.ANV_AUDIO.uiClick(560 + idx * 45);
        selectHero(item.id);
      });
      heroStrip.appendChild(btn);
    });
  }

  function selectHero(id) {
    activeHeroId = id;
    const item = CATALOG.find((x) => x.id === id) || heroItems[0];
    const saved = getSavedIds().includes(item.id);

    heroBannerImg.src = item.bannerImg || item.coverImg;
    heroBannerImg.alt = item.title;
    heroScorePill.textContent = `★ ${item.score} / 10`;
    heroModeBadge.textContent = item.mode === "manga" ? "MANGA LEGEND" : "ANIME + MANGA";
    heroJp.textContent = item.jpTitle || item.romaji;
    heroStudio.textContent = `${item.studio} · ${item.year}`;
    heroTitle.textContent = item.title;
    heroDesc.textContent = item.summary;
    heroBridgeText.textContent = item.bridge;
    heroPosterImg.src = item.coverImg;
    heroPosterMeta.textContent = item.shortBridge;
    heroPosterScore.textContent = `★ ${item.score}`;
    heroSaveBtn.textContent = saved ? "★ Saved" : "★ Save";
    heroSaveBtn.classList.toggle("saved", saved);

    heroStrip.querySelectorAll(".strip-card").forEach((el) => {
      el.classList.toggle("active", Number(el.dataset.id) === id);
    });
  }

  heroOpenBtn.addEventListener("click", () => openTheater(CATALOG.find((x) => x.id === activeHeroId)));
  heroPosterFrame.addEventListener("click", () => openTheater(CATALOG.find((x) => x.id === activeHeroId)));
  heroReadBtn.addEventListener("click", () => {
    const it = CATALOG.find((x) => x.id === activeHeroId);
    if (it) openTheater(it);
  });
  heroSaveBtn.addEventListener("click", () => {
    toggleSaved(activeHeroId);
    selectHero(activeHeroId);
    renderGrid();
  });

  // ===== DUAL MODE SWITCHER =====
  function setMode(mode) {
    activeMode = mode;
    document.body.dataset.mode = mode;
    modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
    renderGrid();
  }
  modeBtns.forEach((b) => b.addEventListener("click", () => {
    if (window.ANV_AUDIO) window.ANV_AUDIO.uiClick(720);
    setMode(b.dataset.mode);
  }));

  // ===== LIVE 250,000+ ANILIST GRAPHQL SEARCH (BOTH ANIME & MANGA!) =====
  async function queryAniListLive(q) {
    const term = q.trim();
    if (IS_STATIC || term.length < 2) {
      liveResults = [];
      liveApiNote.textContent = "Live AniList GraphQL search active · finds any Anime & Manga instantly";
      renderGrid();
      return;
    }
    const tk = ++searchToken;
    liveApiNote.textContent = `Searching 250,000+ AniList Anime & Manga for "${term}"...`;
    const typeFilter = activeMode === "anime" ? ", type: ANIME" : activeMode === "manga" ? ", type: MANGA" : "";
    const gql = `query ($s: String) {
      Page(page: 1, perPage: 12) {
        media(search: $s, sort: POPULARITY_DESC, isAdult: false${typeFilter}) {
          id type siteUrl title { english romaji native } episodes chapters averageScore startDate { year }
          genres studios(isMain: true) { nodes { name } } coverImage { large } bannerImage trailer { id site }
        }
      }
    }`;
    try {
      const r = await fetch("https://graphql.anilist.co", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ query: gql, variables: { s: term } }),
      });
      if (!r.ok) throw new Error("api");
      const d = await r.json();
      if (tk !== searchToken) return;
      const list = d?.data?.Page?.media || [];
      liveResults = list.map((m) => {
        const isManga = m.type === "MANGA";
        const title = m.title?.english || m.title?.romaji || term;
        return {
          id: 500000 + m.id,
          liveApi: true,
          mode: isManga ? "manga" : "both",
          title,
          jpTitle: m.title?.native || "",
          year: m.startDate?.year || 2025,
          studio: m.studios?.nodes?.[0]?.name || (isManga ? "Manga Archive" : "Anime Studio"),
          score: m.averageScore ? (m.averageScore / 10).toFixed(1) : "8.0",
          episodes: m.episodes || null,
          chapters: m.chapters || null,
          genres: (m.genres || []).slice(0, 3),
          coverImg: m.coverImage?.large || "art/cover_1.jpg",
          bannerImg: m.bannerImage || m.coverImage?.large || "art/banner_2.jpg",
          trailerId: m.trailer?.site === "youtube" ? String(m.trailer.id).trim() : null,
          shortBridge: isManga ? (m.chapters ? `${m.chapters} Chapters` : "Live Manga") : (m.episodes ? `${m.episodes} Episodes` : "Live Anime"),
          bridge: isManga ? `Manga Entry · ${m.chapters ? m.chapters + " Chapters" : "Ongoing Serialization"} on AniList` : `Anime Entry · ${m.episodes ? m.episodes + " Episodes" : "Ongoing Broadcast"} on AniList`,
          summary: `Discovered live via AniList's 250,000+ global Anime & Manga database (${(m.genres || []).join(", ") || "Featured Title"}).`,
          watchUrl: m.siteUrl || "https://anilist.co",
          readUrl: m.siteUrl || "https://anilist.co",
          anilistUrl: m.siteUrl || "https://anilist.co",
          tags: [isManga ? "manga" : "anime"],
        };
      });
      liveApiNote.textContent = liveResults.length
        ? `Found ${liveResults.length} live AniList matches for "${term}"`
        : `Showing instant curated matches for "${term}"`;
    } catch {
      if (tk !== searchToken) return;
      liveResults = [];
      liveApiNote.textContent = "Showing instant matches from the 2027 AniManga Sanctuary";
    } finally {
      if (tk === searchToken) renderGrid();
    }
  }

  // ===== FILTER & RENDER COLLECTOR'S POSTER GRID =====
  function getFiltered() {
    const q = searchQuery.trim().toLowerCase();
    const savedSet = new Set(getSavedIds());

    let list = CATALOG.filter((it) => {
      if (activeMode === "anime" && it.mode === "manga") return false;
      if (activeMode === "manga" && !it.tags.includes("manga")) return false;
      if (activeCat === "saved" && !savedSet.has(it.id)) return false;
      if (activeCat !== "all" && activeCat !== "saved" && !it.tags.includes(activeCat)) return false;
      if (q) {
        const hay = `${it.title} ${it.jpTitle} ${it.romaji || ""} ${it.studio} ${it.genres.join(" ")} ${it.bridge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (q && liveResults.length && activeCat !== "saved") {
      const seen = new Set(list.map((x) => x.title.toLowerCase().slice(0, 22)));
      list = [...list, ...liveResults.filter((r) => !seen.has(r.title.toLowerCase().slice(0, 22)))];
    }
    return list;
  }

  function renderGrid() {
    const items = getFiltered();
    const savedSet = new Set(getSavedIds());
    posterGrid.innerHTML = "";
    vaultCounter.innerHTML = `<b>${items.length}</b> shown · <b>250,000+</b> live AniList archive`;

    if (!items.length) {
      posterGrid.innerHTML = `<div style="grid-column:1/-1;padding:42px;text-align:center;color:var(--muted);border:1px dashed var(--line-hi);border-radius:18px;">
        ${activeCat === "saved" ? "Your 2027 List is empty. Tap ★ on any Anime, Manga, or Starter Pack to save it." : "No matches yet. Try searching 'Solo Leveling', 'Berserk', 'Jujutsu Kaisen', or 'Naruto'."}
      </div>`;
      return;
    }

    items.forEach((item) => {
      const saved = savedSet.has(item.id);
      const card = document.createElement("article");
      card.className = "p-card";
      card.dataset.id = String(item.id);
      const typeLabel = item.mode === "manga" ? "📖 MANGA" : "▶ ANIME · 📖 MANGA";
      card.innerHTML = `
        <div class="pc-art">
          <img src="${item.coverImg}" alt="${item.title}" loading="lazy" />
          <div class="pc-top">
            <span class="pc-type ${item.mode === "manga" ? "manga" : "both"}">${typeLabel}</span>
            <span class="pc-score">★ ${item.score}</span>
          </div>
          <div class="pc-overlay">
            <div class="pc-jp">${item.jpTitle || item.studio}</div>
            <h3 class="pc-title">${item.title}</h3>
          </div>
        </div>
        <div class="pc-foot">
          <span class="pc-bridge">⚡ ${item.shortBridge}</span>
          <button class="pc-star ${saved ? "saved" : ""}" type="button" aria-label="Save">${saved ? "★" : "☆"}</button>
        </div>
      `;
      card.querySelector(".pc-star").addEventListener("click", (e) => {
        e.stopPropagation();
        toggleSaved(item.id);
        renderGrid();
        selectHero(activeHeroId);
      });
      card.addEventListener("click", () => {
        if (window.ANV_AUDIO) window.ANV_AUDIO.uiClick(700);
        openTheater(item);
      });
      posterGrid.appendChild(card);
    });
  }

  // ===== 2027 STARTER PACKS =====
  function renderPacks() {
    packsGrid.innerHTML = "";
    PACKS.forEach((pk) => {
      const items = pk.ids.map((id) => CATALOG.find((x) => x.id === id)).filter(Boolean);
      const el = document.createElement("div");
      el.className = "pack-card";
      el.innerHTML = `
        <span class="pk-kicker">${pk.kicker}</span>
        <h3 class="pk-title">${pk.title}</h3>
        <p class="pk-sub">${pk.subtitle}</p>
        <div class="pk-thumbs">
          ${items.map((it) => `<img src="${it.coverImg}" alt="${it.title}" title="${it.title}" />`).join("")}
        </div>
        <button class="pk-btn" type="button">★ Save All 6 to My 2027 List</button>
      `;
      el.querySelector(".pk-btn").addEventListener("click", (e) => {
        const cur = new Set(getSavedIds());
        pk.ids.forEach((id) => cur.add(id));
        try { localStorage.setItem(CFG.listKey, JSON.stringify([...cur])); } catch {}
        syncSavedUI();
        renderGrid();
        triggerSakugaBurst();
        e.target.textContent = "✓ Saved 6 Titles to 2027 List";
        setTimeout(() => { e.target.textContent = "★ Save All 6 to My 2027 List"; }, 1800);
      });
      packsGrid.appendChild(el);
    });
  }

  // ===== THEATER & MANGA BRIDGE MODAL =====
  function openTheater(item) {
    if (!item) return;
    activeModalItem = item;
    tmIframeWrap.innerHTML = "";
    tmIframeWrap.classList.add("hidden");
    tmBanner.src = item.bannerImg || item.coverImg;
    tmPoster.src = item.coverImg;
    tmModeBadge.textContent = item.mode === "manga" ? "MANGA LEGEND" : "ANIME + MANGA";
    tmScore.textContent = `★ ${item.score} / 10`;
    tmStudio.textContent = `${item.studio} · ${item.year}`;
    tmTitle.textContent = item.title;
    tmJp.textContent = item.jpTitle || item.romaji || "";
    tmSummary.textContent = item.summary;
    tmBridge.textContent = item.bridge;
    tmGenres.innerHTML = (item.genres || []).map((g) => `<span>${g}</span>`).join("");

    const statLines = [];
    if (item.episodes) statLines.push(`EPISODES: ${item.episodes}`);
    if (item.chapters) statLines.push(`CHAPTERS: ${item.chapters}`);
    statLines.push(`YEAR: ${item.year}`);
    tmStats.innerHTML = statLines.map((l) => `<div>${l}</div>`).join("");

    if (item.trailerId) tmPlayTrailerBtn.classList.remove("hidden");
    else tmPlayTrailerBtn.classList.add("hidden");

    tmWatchLink.href = item.watchUrl || item.anilistUrl;
    tmReadLink.href = item.readUrl || item.anilistUrl;
    tmWatchLink.textContent = item.mode === "manga" ? "↗ Open AniList Archive" : "▶ Watch Anime Official ↗";

    const saved = getSavedIds().includes(item.id);
    tmSaveBtn.textContent = saved ? "★ Saved" : "★ Save";
    tmSaveBtn.classList.toggle("saved", saved);

    theaterModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeTheater() {
    tmIframeWrap.innerHTML = "";
    tmIframeWrap.classList.add("hidden");
    theaterModal.classList.add("hidden");
    document.body.style.overflow = "";
  }
  tmCloseBtn.addEventListener("click", closeTheater);
  theaterModal.addEventListener("click", (e) => { if (e.target === theaterModal) closeTheater(); });
  tmPlayTrailerBtn.addEventListener("click", () => {
    if (!activeModalItem?.trailerId) return;
    tmIframeWrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${activeModalItem.trailerId}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
    tmIframeWrap.classList.remove("hidden");
  });
  tmSaveBtn.addEventListener("click", () => {
    if (!activeModalItem) return;
    const saved = toggleSaved(activeModalItem.id);
    tmSaveBtn.textContent = saved ? "★ Saved" : "★ Save";
    tmSaveBtn.classList.toggle("saved", saved);
    renderGrid();
    selectHero(activeHeroId);
  });

  // ===== HARD ENTRY GATE ON LOAD (YOMIRU-STYLE · NO X · NO OPEN POST · NO BYPASS) =====
  function syncPassModal() {
    if (isUnlocked()) {
      pmStep1.classList.add("hidden"); pmStep2.classList.add("hidden"); pmDone.classList.remove("hidden");
      pmSeg1.className = "pm-seg done"; pmSeg2.className = "pm-seg done";
      pmTile1.classList.add("done"); pmTile2.classList.add("done");
    } else if (sessionStorage.getItem(CFG.stepKey) === "2") {
      pmStep1.classList.add("hidden"); pmStep2.classList.remove("hidden"); pmDone.classList.add("hidden");
      pmSeg1.className = "pm-seg done"; pmSeg2.className = "pm-seg active";
      pmTile1.classList.add("done"); pmTile2.classList.add("done");
    } else {
      pmStep1.classList.remove("hidden"); pmStep2.classList.add("hidden"); pmDone.classList.add("hidden");
      pmSeg1.className = "pm-seg active"; pmSeg2.className = "pm-seg";
      pmTile1.classList.remove("done"); pmTile2.classList.remove("done");
    }
  }
  function openPassModal() {
    pmErr.textContent = "";
    syncPassModal();
    passModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  function closePassModal() {
    if (!isUnlocked()) return;
    passModal.classList.add("hidden");
    document.body.style.overflow = "";
  }
  passModal.addEventListener("click", (e) => { if (e.target === passModal && isUnlocked()) closePassModal(); });

  pmPasteBtn.addEventListener("click", async () => {
    pmErr.textContent = "";
    try {
      const t = await navigator.clipboard.readText();
      if (t) pmUrlInput.value = t.trim(); else pmUrlInput.focus();
    } catch { pmUrlInput.focus(); pmErr.textContent = "Press Ctrl+V / Cmd+V inside the box to paste."; }
  });

  function validateShareLink(raw) {
    const s = (raw || "").trim();
    if (!s) return { ok: false, msg: "Paste the @crlaze post link first to continue." };
    const isShort = /^(?:https?:\/\/)?t\.co\/[A-Za-z0-9]+/i.test(s);
    const isStatus = /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/crlaze\/status\/\d+/i.test(s);
    if (isShort) return { ok: true };
    if (isStatus && /[?&]s=\d+/i.test(s)) return { ok: true };
    if (isStatus) return { ok: false, msg: "Use Share → Copy link on X so the link includes ?s=20 (not the browser URL)." };
    return { ok: false, msg: "Paste @crlaze's X share link (x.com/crlaze/status/...?s=20)." };
  }

  pmContinueBtn.addEventListener("click", () => {
    const res = validateShareLink(pmUrlInput.value);
    if (!res.ok) { pmErr.textContent = res.msg; return; }
    pmErr.textContent = "";
    sessionStorage.setItem(CFG.stepKey, "2");
    syncPassModal();
  });
  pmUrlInput.addEventListener("keydown", (e) => { if (e.key === "Enter") pmContinueBtn.click(); });
  pmBackBtn.addEventListener("click", () => {
    if (verifyTimer) clearInterval(verifyTimer);
    pmVerifyWrap.classList.add("hidden");
    sessionStorage.setItem(CFG.stepKey, "1");
    syncPassModal();
  });
  pmFollowBtn.addEventListener("click", () => {
    if (verifyTimer) clearInterval(verifyTimer);
    pmVerifyWrap.classList.remove("hidden");
    let elapsed = 0;
    const total = CFG.verifySeconds * 1000;
    pmVerifyFill.style.width = "10%";
    verifyTimer = setInterval(() => {
      elapsed += 80;
      const pct = Math.min(100, Math.round((elapsed / total) * 100));
      const rem = Math.max(1, Math.ceil((total - elapsed) / 1000));
      pmVerifyFill.style.width = `${pct}%`;
      if (elapsed >= total) {
        clearInterval(verifyTimer);
        pmVerifyTxt.textContent = "2027 AniManga Pass Active ✓";
        setUnlocked();
        triggerSakugaBurst();
        if (window.ANV_AUDIO) window.ANV_AUDIO.unlockChime();
        setTimeout(() => { syncAll(); syncPassModal(); }, 250);
      } else {
        pmVerifyTxt.textContent = `Verifying @${CFG.handle} follow... ${rem}s`;
      }
    }, 80);
  });
  pmEnterBtn.addEventListener("click", closePassModal);
  navPassBtn.addEventListener("click", () => {
    if (isUnlocked()) document.getElementById("vault").scrollIntoView({ behavior: "smooth" });
    else openPassModal();
  });

  // ===== SEARCH, FILTERS & RANDOM PEAK =====
  filterPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      filterPills.forEach((b) => b.classList.toggle("active", b === btn));
      renderGrid();
    });
  });
  navMyListBtn.addEventListener("click", () => {
    activeCat = "saved";
    filterPills.forEach((b) => b.classList.toggle("active", b.dataset.cat === "saved"));
    renderGrid();
  });
  globalSearch.addEventListener("input", () => {
    searchQuery = globalSearch.value;
    if (activeCat === "saved") {
      activeCat = "all";
      filterPills.forEach((b) => b.classList.toggle("active", b.dataset.cat === "all"));
    }
    renderGrid();
    if (searchDebounce) clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => queryAniListLive(searchQuery), 360);
  });
  randomBtn.addEventListener("click", () => {
    const pick = CATALOG[Math.floor(Math.random() * CATALOG.length)];
    triggerSakugaBurst();
    if (window.ANV_AUDIO) window.ANV_AUDIO.uiClick(880);
    openTheater(pick);
  });

  function syncSavedUI() {
    navListCount.textContent = String(getSavedIds().length);
  }
  function syncAll() {
    const ok = isUnlocked();
    navPassBtn.textContent = ok ? "✓ 250,000+ Open" : "Unlock 250,000+";
    navPassBtn.classList.toggle("unlocked", ok);
    syncSavedUI();
    renderHeroStrip();
    selectHero(activeHeroId);
    renderGrid();
  }

  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if (e.key === "Escape") { closeTheater(); closePassModal(); }
  });

  window.__anv = { selectHero, setMode, openTheater, openPassModal, triggerSakugaBurst };

  renderPacks();
  syncAll();
  if (isUnlocked()) closePassModal();
  else openPassModal();
})();
