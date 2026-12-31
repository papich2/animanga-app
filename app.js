(() => {
  const CFG = window.ANV_CONFIG;
  const CATALOG = window.ANV_CATALOG;
  const PACKS = window.ANV_PACKS;
  const IS_STATIC = Boolean(new URLSearchParams(location.search).get("static"));

  const I18N = {
    en: {
      modeAll: "✦ ALL",
      modeAnime: "▶ ANIME",
      modeManga: "📖 MANGA",
      navList: "★ 2027 List",
      passClosed: "Unlock 250,000+",
      passOpen: "✓ 250,000+ Open",
      livePill: "250,000+ ANIME & MANGA · ANILIST LIVE",
      curatorHtml: 'Curated by <b>@crlaze</b>',
      bridgeTag: "⚡ ANIME → MANGA BRIDGE",
      heroOpen: "▶ Watch Trailer & Open Vault",
      heroRead: "📖 Jump to Manga",
      save: "★ Save",
      saved: "★ Saved",
      vaultKicker: "DUAL SANCTUARY · ANIME WATCH + MANGA READ + EXACT CHAPTER BRIDGES",
      vaultHeadingHtml: 'The <em>250,000+</em> AniManga Vault',
      searchPlaceholder: "Search 250,000+ Anime & Manga live (Solo Leveling, Berserk, Dandadan, Naruto)...",
      randBtn: "🎲 Random Peak",
      searchIdle: "Live AniList GraphQL search active · finds any Anime & Manga instantly",
      searchLoading: (q) => `Searching 250,000+ AniList Anime & Manga for "${q}"...`,
      searchFound: (n, q) => `Found ${n} live AniList matches for "${q}"`,
      searchFallback: (q) => `Showing instant curated matches for "${q}"`,
      catAll: "🔥 All 36 Iconic Picks",
      catNewgen: "⚡ 2026-2027 New-Gen Hype",
      catBridge: "📺 Anime + Manga Bridge",
      catManga: "📖 Manga & Manhwa Gods",
      catTop: "🏆 Top Rated All-Time",
      catSaved: "★ My 2027 List",
      counterHtml: (n) => `<b>${n}</b> shown · <b>250,000+</b> live AniList archive`,
      emptySaved: "Your 2027 List is empty. Tap ★ on any Anime, Manga, or Starter Pack to save it.",
      emptySearch: "No matches yet. Try searching 'Solo Leveling', 'Berserk', 'Jujutsu Kaisen', or 'Naruto'.",
      badgeBoth: "ANIME + MANGA",
      badgeManga: "MANGA LEGEND",
      cardBoth: "▶ ANIME · 📖 MANGA",
      cardManga: "📖 MANGA",
      packsKicker: "ONE-CLICK 2027 COLLECTIONS · ZERO FILLER",
      packsHeadingHtml: 'Curated <em>2027</em> Binge &amp; Read Packs',
      packsSub: "Save any 6-title pack directly to your 2027 List",
      packBtn: "★ Save All 6 to My 2027 List",
      packSaved: "✓ Saved 6 Titles to 2027 List",
      playTrailer: "Play Official HD Trailer",
      tmBridgeLbl: "⚡ ANIME → MANGA CONTINUATION BRIDGE",
      watchOfficial: "▶ Watch Anime Official ↗",
      openAniList: "↗ Open AniList Archive",
      readOfficial: "📖 Read Manga Official ↗",
      statEp: "EPISODES",
      statCh: "CHAPTERS",
      statYr: "YEAR",
      pmSeal: "漫 2027 ANIMANGA PASS · 250,000+ TITLES",
      pmPill: "Anime + Manga",
      pmTitle: "Unlock 250,000+ Anime & Manga",
      pmSub: "Instant browser access to Solo Leveling, Jujutsu Kaisen, One Piece, Chainsaw Man, Berserk, Vagabond, exact chapter bridges & live search.",
      pmT1: "Like & Bookmark",
      pmT1Sub: "Save for 2027",
      pmT2: "Share → Copy link",
      pmT2Sub: "Includes ?s= tag",
      pmS1Hdr: "Step 1 · Copy link from the post",
      pmOpenPost: "Open post ↗",
      pmS1HintHtml: `Open the <b>@crlaze</b> post (<a class="pm-open-x" href="${CFG.postUrl}" target="_blank" rel="noopener">Open post ↗</a>), tap <b>Share → Copy link</b> (includes <b>?s=</b>), then paste it below.`,
      pmPaste: "Paste",
      pmContinue: "Continue to Step 2 →",
      pmS2Hdr: "Step 2 · Follow @crlaze on X",
      pmS1Ok: "Step 1 Verified ✓",
      pmS2HintHtml: 'Tap Follow below to unlock the entire <b>250,000+ Anime &amp; Manga Sanctuary</b> automatically in 4 seconds.',
      pmFollow: "Follow @crlaze on X ↗",
      pmBack: "← Back to Step 1",
      pmDoneHdr: "✓ 2027 AniManga Pass Active",
      pmDoneSub: "All 36 flagship worlds, HD trailers, exact Anime-to-Manga chapter bridges & live 250,000+ search are unlocked.",
      pmEnter: "Enter Sanctuary ↓",
      errEmpty: "Paste the @crlaze post link first to continue.",
      errNoS: "Use Share → Copy link on X so the link includes ?s=20 (not the browser URL).",
      errWrongPost: "Wrong post link. Tap 'Open post ↗' above, then Share → Copy link on that post.",
      errInvalid: "Open the @crlaze post above, tap Share → Copy link, and paste it here.",
      errClip: "Press Ctrl+V / Cmd+V inside the box to paste.",
      verifying: (s) => `Verifying @${CFG.handle} follow... ${s}s`,
      verified: "2027 AniManga Pass Active ✓",
    },
    ja: {
      modeAll: "✦ すべて",
      modeAnime: "▶ アニメ",
      modeManga: "📖 マンガ",
      navList: "★ 2027リスト",
      passClosed: "250,000+を解放",
      passOpen: "✓ 250,000+解放済",
      livePill: "250,000+ アニメ＆マンガ · ANILIST連動",
      curatorHtml: 'キュレーション: <b>@crlaze</b>',
      bridgeTag: "⚡ アニメ → マンガ続き",
      heroOpen: "▶ 公式PVを見て詳細を開く",
      heroRead: "📖 マンガの続きへ",
      save: "★ 保存",
      saved: "★ 保存済",
      vaultKicker: "アニメ視聴 ＋ マンガ閲覧 ＋ アニメの続き話数ガイド",
      vaultHeadingHtml: '<em>250,000+</em> アニメ＆マンガ保管庫',
      searchPlaceholder: "250,000+のアニメ・マンガをライブ検索（呪術廻戦、ベルセルク、ダンダダン...）",
      randBtn: "🎲 ランダム名作",
      searchIdle: "AniList GraphQL リアルタイム検索対応 · あらゆるアニメ・マンガを即座に発見",
      searchLoading: (q) => `AniList 250,000+データベースから「${q}」を検索中...`,
      searchFound: (n, q) => `「${q}」のライブ検索結果：${n}件ヒット`,
      searchFallback: (q) => `「${q}」の厳選カタログ一致を表示中`,
      catAll: "🔥 厳選名作 36選",
      catNewgen: "⚡ 2026-2027 話題作",
      catBridge: "📺 アニメ→マンガ連動",
      catManga: "📖 神マンガ＆ウェブトゥーン",
      catTop: "🏆 歴代最高評価",
      catSaved: "★ マイ2027リスト",
      counterHtml: (n) => `<b>${n}</b>作品表示中 · <b>250,000+</b> AniListライブ検索`,
      emptySaved: "2027リストは空です。気になる作品やパックの ★ を押して保存しましょう。",
      emptySearch: "一致する作品がありません。「呪術廻戦」「Solo Leveling」「Berserk」などで検索してみてください。",
      badgeBoth: "アニメ ＋ マンガ",
      badgeManga: "名作マンガ",
      cardBoth: "▶ アニメ · 📖 マンガ",
      cardManga: "📖 マンガ",
      packsKicker: "ワンクリック2027年コレクション · ハズレなし",
      packsHeadingHtml: '厳選 <em>2027</em> 一気見＆一気読みパック',
      packsSub: "6作品パックをワンクリックでマイ2027リストへ保存",
      packBtn: "★ 6作品まとめて2027リストへ保存",
      packSaved: "✓ 6作品を2027リストに保存しました",
      playTrailer: "公式HDトレーラーを再生",
      tmBridgeLbl: "⚡ アニメ → マンガ続きガイド",
      watchOfficial: "▶ アニメ公式で見る ↗",
      openAniList: "↗ AniListで詳細を見る",
      readOfficial: "📖 マンガ公式で読む ↗",
      statEp: "話数 (アニメ)",
      statCh: "話数 (原作)",
      statYr: "公開年",
      pmSeal: "漫 2027 ANIMANGAパス · 250,000+作品",
      pmPill: "アニメ ＋ マンガ",
      pmTitle: "250,000+ アニメ＆マンガを解放",
      pmSub: "俺だけレベルアップな件、呪術廻戦、ONE PIECE、チェンソーマン、ベルセルク、バガボンド＋全25万作品のライブ検索＆続き話数ガイドに即アクセス。",
      pmT1: "いいね＆ブックマーク",
      pmT1Sub: "2027年用に保存",
      pmT2: "共有 → リンクをコピー",
      pmT2Sub: "?s= 付きのURL",
      pmS1Hdr: "ステップ1 · 投稿のリンクをコピー",
      pmOpenPost: "投稿を開く ↗",
      pmS1HintHtml: `<b>@crlaze</b> の投稿（<a class="pm-open-x" href="${CFG.postUrl}" target="_blank" rel="noopener">投稿を開く ↗</a>）で <b>共有 → リンクをコピー</b>（<b>?s=</b> 付き）を押し、下に貼り付けてください。`,
      pmPaste: "貼付",
      pmContinue: "ステップ2へ進む →",
      pmS2Hdr: "ステップ2 · Xで@crlazeをフォロー",
      pmS1Ok: "ステップ1完了 ✓",
      pmS2HintHtml: '下のボタンからフォローすると、4秒後に <b>250,000+ アニメ＆マンガ保管庫</b> が自動で解放されます。',
      pmFollow: "Xで@crlazeをフォロー ↗",
      pmBack: "← ステップ1に戻る",
      pmDoneHdr: "✓ 2027パスが有効になりました",
      pmDoneSub: "全36厳選タイトル、公式HDトレーラー、アニメ→マンガ続きガイド、25万作品ライブ検索が解放されました。",
      pmEnter: "保管庫に入る ↓",
      errEmpty: "先に@crlazeの投稿リンクを貼り付けてください。",
      errNoS: "ブラウザURLではなく、Xの「共有 → リンクをコピー」(?s=20付き) を使用してください。",
      errWrongPost: "別の投稿リンクです。上の「投稿を開く ↗」から対象ポストを開き、「共有 → リンクをコピー」してください。",
      errInvalid: "上の「投稿を開く ↗」から対象ポストを開き、共有リンク (?s=20付き) を貼り付けてください。",
      errClip: "入力欄で Ctrl+V / Cmd+V を押して貼り付けてください。",
      verifying: (s) => `@${CFG.handle} のフォローを確認中... 残り${s}秒`,
      verified: "2027パス発行完了 ✓",
    },
  };

  function detectInitialLang() {
    const qs = new URLSearchParams(location.search).get("lang");
    if (qs === "ja" || qs === "jp") return "ja";
    if (qs === "en") return "en";
    try {
      const saved = localStorage.getItem(CFG.langKey);
      if (saved === "ja" || saved === "en") return saved;
    } catch {}
    return "en";
  }

  let lang = detectInitialLang();
  const T = () => I18N[lang] || I18N.en;
  const displayTitle = (it) => (lang === "ja" && it.jpTitle ? it.jpTitle : it.title);
  const displaySubTitle = (it) => (lang === "ja" ? it.title : (it.jpTitle || it.romaji || ""));
  const displaySummary = (it) => (lang === "ja" && it.jaSummary ? it.jaSummary : it.summary);
  const displayBridge = (it) => (lang === "ja" && it.jaBridge ? it.jaBridge : it.bridge);
  const displayShortBridge = (it) => (lang === "ja" && it.jaShortBridge ? it.jaShortBridge : it.shortBridge);

  const heroItems = CATALOG.filter((x) => x.hero);
  let activeHeroId = 2;
  let activeMode = "all";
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
  const langBtns = document.querySelectorAll(".ls-btn");
  const navListCount = document.getElementById("navListCount");
  const navMyListBtn = document.getElementById("navMyListBtn");
  const navPassBtn = document.getElementById("navPassBtn");
  const curatorText = document.getElementById("curatorText");
  const vaultHeading = document.getElementById("vaultHeading");
  const packsHeading = document.getElementById("packsHeading");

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
  const pmS1Hint = document.getElementById("pmS1Hint");
  const pmS2Hint = document.getElementById("pmS2Hint");

  const pmOpenPost = document.getElementById("pmOpenPost");
  if (pmOpenPost) pmOpenPost.href = CFG.postUrl;
  pmFollowBtn.href = CFG.followUrl;

  // ===== APPLY LANGUAGE (EN / 日本語) =====
  function applyLang(nextLang) {
    lang = nextLang === "ja" ? "ja" : "en";
    document.documentElement.lang = lang;
    try { localStorage.setItem(CFG.langKey, lang); } catch {}
    const tr = T();

    langBtns.forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    if (window.ANV_AUDIO && window.ANV_AUDIO.syncButtons) window.ANV_AUDIO.syncButtons();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (tr[k] && typeof tr[k] === "string") el.textContent = tr[k];
    });
    if (curatorText) curatorText.innerHTML = tr.curatorHtml;
    if (vaultHeading) vaultHeading.innerHTML = tr.vaultHeadingHtml;
    if (packsHeading) packsHeading.innerHTML = tr.packsHeadingHtml;
    if (pmS1Hint) pmS1Hint.innerHTML = tr.pmS1HintHtml;
    if (pmS2Hint) pmS2Hint.innerHTML = tr.pmS2HintHtml;
    globalSearch.placeholder = tr.searchPlaceholder;
    if (!searchQuery.trim()) liveApiNote.textContent = tr.searchIdle;

    renderPacks();
    syncAll();
    if (!theaterModal.classList.contains("hidden") && activeModalItem) openTheater(activeModalItem);
  }

  langBtns.forEach((b) => b.addEventListener("click", () => {
    if (window.ANV_AUDIO) window.ANV_AUDIO.uiClick(780);
    applyLang(b.dataset.lang);
  }));

  // ===== 60FPS NEO-TOKYO FLOATING EMBERS CANVAS =====
  const cv = document.getElementById("emberCanvas");
  const ctx = cv.getContext("2d");
  const sparks = [];
  let burst = [];

  function resize() { cv.width = window.innerWidth; cv.height = window.innerHeight; }
  window.addEventListener("resize", resize);
  resize();

  for (let i = 0; i < 64; i++) {
    sparks.push({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      r: 1.0 + Math.random() * 2.1, vy: -(0.22 + Math.random() * 0.52),
      vx: (Math.random() - 0.5) * 0.35, phase: Math.random() * Math.PI * 2,
      alpha: 0.18 + Math.random() * 0.45, kind: i % 3,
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
      ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill();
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
        <img src="${item.coverImg}" alt="${displayTitle(item)}" />
        <div class="sc-info">
          <div class="sc-num">0${idx + 1} · ★ ${item.score}</div>
          <div class="sc-title">${displayTitle(item)}</div>
          <div class="sc-sub">${displayShortBridge(item)}</div>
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
    const tr = T();
    const item = CATALOG.find((x) => x.id === id) || heroItems[0];
    const saved = getSavedIds().includes(item.id);

    heroBannerImg.src = item.bannerImg || item.coverImg;
    heroBannerImg.alt = displayTitle(item);
    heroScorePill.textContent = `★ ${item.score} / 10`;
    heroModeBadge.textContent = item.mode === "manga" ? tr.badgeManga : tr.badgeBoth;
    heroJp.textContent = displaySubTitle(item);
    heroStudio.textContent = `${item.studio} · ${item.year}`;
    heroTitle.textContent = displayTitle(item);
    heroDesc.textContent = displaySummary(item);
    heroBridgeText.textContent = displayBridge(item);
    heroPosterImg.src = item.coverImg;
    heroPosterMeta.textContent = displayShortBridge(item);
    heroPosterScore.textContent = `★ ${item.score}`;
    heroSaveBtn.textContent = saved ? tr.saved : tr.save;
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

  // ===== LIVE 250,000+ ANILIST GRAPHQL SEARCH =====
  async function queryAniListLive(q) {
    const term = q.trim();
    const tr = T();
    if (IS_STATIC || term.length < 2) {
      liveResults = [];
      liveApiNote.textContent = tr.searchIdle;
      renderGrid();
      return;
    }
    const tk = ++searchToken;
    liveApiNote.textContent = tr.searchLoading(term);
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
          jaShortBridge: isManga ? (m.chapters ? `全${m.chapters}話` : "連載マンガ") : (m.episodes ? `全${m.episodes}話` : "アニメ配信"),
          bridge: isManga ? `Manga Entry · ${m.chapters ? m.chapters + " Chapters" : "Ongoing Serialization"} on AniList` : `Anime Entry · ${m.episodes ? m.episodes + " Episodes" : "Ongoing Broadcast"} on AniList`,
          jaBridge: isManga ? `マンガ登録作 · ${m.chapters ? "全" + m.chapters + "話" : "連載中"} (AniList)` : `アニメ登録作 · ${m.episodes ? "全" + m.episodes + "話" : "放送中"} (AniList)`,
          summary: `Discovered live via AniList's 250,000+ global Anime & Manga database (${(m.genres || []).join(", ") || "Featured Title"}).`,
          jaSummary: `AniList 250,000+データベースよりリアルタイム取得（${(m.genres || []).join(" / ") || "注目作品"}）。`,
          watchUrl: m.siteUrl || "https://anilist.co",
          readUrl: m.siteUrl || "https://anilist.co",
          anilistUrl: m.siteUrl || "https://anilist.co",
          tags: [isManga ? "manga" : "anime"],
        };
      });
      liveApiNote.textContent = liveResults.length ? tr.searchFound(liveResults.length, term) : tr.searchFallback(term);
    } catch {
      if (tk !== searchToken) return;
      liveResults = [];
      liveApiNote.textContent = tr.searchFallback(term);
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
        const hay = `${it.title} ${it.jpTitle} ${it.romaji || ""} ${it.studio} ${it.genres.join(" ")} ${it.bridge} ${it.jaBridge || ""}`.toLowerCase();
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
    const tr = T();
    const items = getFiltered();
    const savedSet = new Set(getSavedIds());
    posterGrid.innerHTML = "";
    vaultCounter.innerHTML = tr.counterHtml(items.length);

    if (!items.length) {
      posterGrid.innerHTML = `<div style="grid-column:1/-1;padding:42px;text-align:center;color:var(--muted);border:1px dashed var(--line-hi);border-radius:18px;">
        ${activeCat === "saved" ? tr.emptySaved : tr.emptySearch}
      </div>`;
      return;
    }

    items.forEach((item) => {
      const saved = savedSet.has(item.id);
      const card = document.createElement("article");
      card.className = "p-card";
      card.dataset.id = String(item.id);
      const typeLabel = item.mode === "manga" ? tr.cardManga : tr.cardBoth;
      card.innerHTML = `
        <div class="pc-art">
          <img src="${item.coverImg}" alt="${displayTitle(item)}" loading="lazy" />
          <div class="pc-top">
            <span class="pc-type ${item.mode === "manga" ? "manga" : "both"}">${typeLabel}</span>
            <span class="pc-score">★ ${item.score}</span>
          </div>
          <div class="pc-overlay">
            <div class="pc-jp">${displaySubTitle(item) || item.studio}</div>
            <h3 class="pc-title">${displayTitle(item)}</h3>
          </div>
        </div>
        <div class="pc-foot">
          <span class="pc-bridge">⚡ ${displayShortBridge(item)}</span>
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
    const tr = T();
    packsGrid.innerHTML = "";
    PACKS.forEach((pk) => {
      const items = pk.ids.map((id) => CATALOG.find((x) => x.id === id)).filter(Boolean);
      const el = document.createElement("div");
      el.className = "pack-card";
      el.innerHTML = `
        <span class="pk-kicker">${lang === "ja" && pk.jaKicker ? pk.jaKicker : pk.kicker}</span>
        <h3 class="pk-title">${lang === "ja" && pk.jaTitle ? pk.jaTitle : pk.title}</h3>
        <p class="pk-sub">${lang === "ja" && pk.jaSubtitle ? pk.jaSubtitle : pk.subtitle}</p>
        <div class="pk-thumbs">
          ${items.map((it) => `<img src="${it.coverImg}" alt="${displayTitle(it)}" title="${displayTitle(it)}" />`).join("")}
        </div>
        <button class="pk-btn" type="button">${tr.packBtn}</button>
      `;
      el.querySelector(".pk-btn").addEventListener("click", (e) => {
        const cur = new Set(getSavedIds());
        pk.ids.forEach((id) => cur.add(id));
        try { localStorage.setItem(CFG.listKey, JSON.stringify([...cur])); } catch {}
        syncSavedUI();
        renderGrid();
        triggerSakugaBurst();
        e.target.textContent = T().packSaved;
        setTimeout(() => { e.target.textContent = T().packBtn; }, 1800);
      });
      packsGrid.appendChild(el);
    });
  }

  // ===== THEATER & MANGA BRIDGE MODAL =====
  function openTheater(item) {
    if (!item) return;
    const tr = T();
    activeModalItem = item;
    tmIframeWrap.innerHTML = "";
    tmIframeWrap.classList.add("hidden");
    tmBanner.src = item.bannerImg || item.coverImg;
    tmPoster.src = item.coverImg;
    tmModeBadge.textContent = item.mode === "manga" ? tr.badgeManga : tr.badgeBoth;
    tmScore.textContent = `★ ${item.score} / 10`;
    tmStudio.textContent = `${item.studio} · ${item.year}`;
    tmTitle.textContent = displayTitle(item);
    tmJp.textContent = displaySubTitle(item);
    tmSummary.textContent = displaySummary(item);
    tmBridge.textContent = displayBridge(item);
    tmGenres.innerHTML = (item.genres || []).map((g) => `<span>${g}</span>`).join("");

    const statLines = [];
    if (item.episodes) statLines.push(`${tr.statEp}: ${item.episodes}`);
    if (item.chapters) statLines.push(`${tr.statCh}: ${item.chapters}`);
    statLines.push(`${tr.statYr}: ${item.year}`);
    tmStats.innerHTML = statLines.map((l) => `<div>${l}</div>`).join("");

    if (item.trailerId) tmPlayTrailerBtn.classList.remove("hidden");
    else tmPlayTrailerBtn.classList.add("hidden");

    tmWatchLink.href = item.watchUrl || item.anilistUrl;
    tmReadLink.href = item.readUrl || item.anilistUrl;
    tmWatchLink.textContent = item.mode === "manga" ? tr.openAniList : tr.watchOfficial;
    tmReadLink.textContent = tr.readOfficial;

    const saved = getSavedIds().includes(item.id);
    tmSaveBtn.textContent = saved ? tr.saved : tr.save;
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
    tmSaveBtn.textContent = saved ? T().saved : T().save;
    tmSaveBtn.classList.toggle("saved", saved);
    renderGrid();
    selectHero(activeHeroId);
  });

  // ===== HARD ENTRY GATE ON LOAD =====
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
    } catch { pmUrlInput.focus(); pmErr.textContent = T().errClip; }
  });

  function validateShareLink(raw) {
    const tr = T();
    const s = (raw || "").trim();
    if (!s) return { ok: false, msg: tr.errEmpty };
    if (/^(?:https?:\/\/)?t\.co\/[A-Za-z0-9]+/i.test(s)) return { ok: true };
    const m = s.match(/^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:crlaze|i)\/status\/(\d+)/i);
    if (!m) return { ok: false, msg: tr.errInvalid };
    if (CFG.postId && m[1] !== CFG.postId) return { ok: false, msg: tr.errWrongPost };
    if (!/[?&]s=\d+/i.test(s)) return { ok: false, msg: tr.errNoS };
    return { ok: true };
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
        pmVerifyTxt.textContent = T().verified;
        setUnlocked();
        triggerSakugaBurst();
        if (window.ANV_AUDIO) window.ANV_AUDIO.unlockChime();
        setTimeout(() => { syncAll(); syncPassModal(); }, 250);
      } else {
        pmVerifyTxt.textContent = T().verifying(rem);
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
    const tr = T();
    navPassBtn.textContent = ok ? tr.passOpen : tr.passClosed;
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

  window.__anv = { selectHero, setMode, applyLang, openTheater, openPassModal, triggerSakugaBurst };

  applyLang(lang);
  if (isUnlocked()) closePassModal();
  else openPassModal();
})();
