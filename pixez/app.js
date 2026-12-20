/* ============================================================================
 * PIXEZ PULSE v3.5 — Frontend Controller
 * - Default Theme: PAPER 档案 (data-theme="paper", data-pixel-font="false")
 * - Authentic Optics: data-crt-fx="true" & data-lofi-fx="true" ON by default
 *   over all UI panels/tables/text, while all artwork images stay 100% isolated
 *   at z-index: 80 above the optical layers.
 * - Ultra-compact zero-clip 6-column table with mobile/split-screen 3rd-tag
 *   folding so rightmost action buttons (看图 | +必含 | 搜Tag | +收集) are
 *   always 100% visible even in a 620px-800px split-screen pane.
 * ============================================================================ */

(function () {
  'use strict';

  const WEB_APP_VERSION = '4.45';

  const CATEGORY_META = {
    all: { label: '全部有效标签', short: '全部', colorVar: '--t-accent', badgeClass: 'cat-meta_general' },
    character: { label: '角色 / 人物', short: '角色', colorVar: '--t-cat-chr', badgeClass: 'cat-character' },
    attribute_xp: { label: '服装 / 属性', short: '属性', colorVar: '--t-cat-atr', badgeClass: 'cat-attribute_xp' },
    r18_xp: { label: 'R-18 成人属性词条', short: 'R-18词条', colorVar: '--t-danger', badgeClass: 'cat-r18_xp' },
    r18g_xp: { label: 'R-18G 猎奇重口词条', short: 'R-18G词条', colorVar: '--t-danger', badgeClass: 'cat-r18g_xp' },
    series_ip: { label: '作品 / IP', short: '作品', colorVar: '--t-cat-ip', badgeClass: 'cat-series_ip' },
    meta_general: { label: '元标签 / 形式', short: '元标签', colorVar: '--t-cat-meta', badgeClass: 'cat-meta_general' },
    ai_meta: { label: 'AI 生成', short: 'AI', colorVar: '--t-cat-meta', badgeClass: 'cat-ai_meta' },
    bookmark_milestone: { label: '收藏梯队', short: '收藏', colorVar: '--t-cat-bmk', badgeClass: 'cat-bookmark_milestone' }
  };

  const CATEGORY_CYCLE = ['character', 'attribute_xp', 'r18_xp', 'r18g_xp', 'series_ip', 'meta_general'];

  const VISUAL_STORAGE_KEY = 'pixez_visual_v41';
  const RECENT_HISTORY_KEY = 'pixez_recent_searches_v1';
  const REMOTE_API_FALLBACK = 'https://madeinmagius-site.pages.dev/api/pixiv';
  const SOURCE_META = {
    pixiv: {
      label: 'Pixiv',
      placeholder: '输入 Pixiv 标签，或粘贴完整 Pixiv 标签页 / 搜索页链接...',
      linkLabel: 'Pixiv ↗',
      searchUrl: (q) => `https://www.pixiv.net/search?q=${encodeURIComponent(q)}&s_mode=tag&type=artwork`,
      pageSize: 60
    },
    danbooru: {
      label: 'Danbooru',
      placeholder: '输入 Danbooru 标签或画师名（支持中日文自动映射，支持 posts/artists 链接）...',
      linkLabel: 'Danbooru ↗',
      searchUrl: (q) => `https://danbooru.donmai.us/posts?tags=${encodeURIComponent(q)}`,
      pageSize: 100
    },
    sankaku: {
      label: 'Sankaku',
      placeholder: '输入 Sankaku Complex 标签（支持中日文自动映射与官方双语分类）...',
      linkLabel: 'Sankaku ↗',
      searchUrl: (q) => `https://beta.sankakucomplex.com/?tags=${encodeURIComponent(q)}`,
      pageSize: 40
    },
    safebooru: {
      label: 'Safebooru',
      placeholder: '输入 Safebooru 标签（全年龄图站，支持中日文自动映射）...',
      linkLabel: 'Safebooru ↗',
      searchUrl: (q) => `https://safebooru.org/index.php?page=post&s=list&tags=${encodeURIComponent(q)}`,
      pageSize: 100
    },
    yandere: {
      label: 'Yande.re',
      placeholder: '输入 Yande.re 标签（支持中日文自动映射）...',
      linkLabel: 'Yande.re ↗',
      searchUrl: (q) => `https://yande.re/post?tags=${encodeURIComponent(q)}`,
      pageSize: 100
    },
    konachan: {
      label: 'Konachan',
      placeholder: '输入 Konachan 标签（支持中日文自动映射）...',
      linkLabel: 'Konachan ↗',
      searchUrl: (q) => `https://konachan.com/post?tags=${encodeURIComponent(q)}`,
      pageSize: 100
    },
    zerochan: {
      label: 'Zerochan',
      placeholder: '输入 Zerochan 英文/罗马音规范标签（如 Original）或粘贴 Zerochan 链接...',
      linkLabel: 'Zerochan ↗',
      searchUrl: (q) => `https://www.zerochan.net/${encodeURIComponent(q)}`,
      pageSize: 50
    },
    rule34: {
      label: 'Rule34',
      placeholder: '输入 Rule34 标签（需在「账号」高级设置中填入免费 api_key 与 user_id）...',
      linkLabel: 'Rule34 ↗',
      searchUrl: (q) => `https://rule34.xxx/index.php?page=post&s=list&tags=${encodeURIComponent(q)}`,
      pageSize: 100
    }
  };
  const THEME_LABELS = {
    light: '明亮',
    paper: '纸张',
    green: '护眼',
    dark: '夜间',
    frost: '冷辉'
  };
  const VISUAL_DEFAULTS = {
    light: { curvature: false, scanlines: true, noise: true, pixelFont: false, registration: true, glassDamage: false },
    paper: { curvature: false, scanlines: true, noise: true, pixelFont: false, registration: true, glassDamage: false },
    green: { curvature: false, scanlines: true, noise: true, pixelFont: false, registration: true, glassDamage: false },
    dark:  { curvature: true,  scanlines: true, noise: true, pixelFont: false, registration: true, glassDamage: false },
    frost: { curvature: false, scanlines: false, noise: true, pixelFont: false, registration: false, glassDamage: false }
  };

  const IS_IOS = (() => {
    const ua = navigator.userAgent || '';
    return /AppleWebKit/.test(ua) && (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  })();

  // A single truncated local preference must not prevent the entire UI booting.
  // Fall back in memory only; never reset unrelated preferences or delete data.
  function storedCollection(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      if (value && typeof value === 'object' && Array.isArray(value) === Array.isArray(fallback)) return value;
    } catch (_) {}
    return fallback;
  }

  function loadVisualState() {
    const effects = {};
    for (const k of Object.keys(VISUAL_DEFAULTS)) effects[k] = { ...VISUAL_DEFAULTS[k] };
    let theme = 'paper';
    let phosphor = 'green';
    let themeBarMode = 'floating';
    const nightPixelFonts = { green: false, amber: true };
    try {
      const saved = JSON.parse(localStorage.getItem(VISUAL_STORAGE_KEY) || '{}');
      if (saved && VISUAL_DEFAULTS[saved.theme]) theme = saved.theme;
      if (saved && (saved.phosphor === 'amber' || saved.phosphor === 'green')) phosphor = saved.phosphor;
      if (saved && (saved.themeBarMode === 'top' || saved.themeBarMode === 'floating')) themeBarMode = saved.themeBarMode;
      if (saved && saved.nightPixelFonts && typeof saved.nightPixelFonts === 'object') {
        if (typeof saved.nightPixelFonts.green === 'boolean') nightPixelFonts.green = saved.nightPixelFonts.green;
        if (typeof saved.nightPixelFonts.amber === 'boolean') nightPixelFonts.amber = saved.nightPixelFonts.amber;
      }
      if (saved && saved.effects) {
        for (const k of Object.keys(VISUAL_DEFAULTS)) {
          if (saved.effects[k] && typeof saved.effects[k] === 'object') {
            effects[k] = { ...effects[k], ...saved.effects[k] };
          }
        }
      }
      effects.dark.pixelFont = nightPixelFonts[phosphor];
    } catch (_) {}
    return { theme, phosphor, nightPixelFonts, themeBarMode, effects };
  }

  const initialVisual = loadVisualState();

  const state = {
    theme: initialVisual.theme,
    nightPhosphor: initialVisual.phosphor,
    nightPixelFonts: initialVisual.nightPixelFonts,
    themeBarMode: initialVisual.themeBarMode,
    visualEffects: initialVisual.effects,
    cookie: localStorage.getItem('pixez_cookie') || '',
    accessToken: localStorage.getItem('pixez_access_token_v4') || '',
    refreshToken: localStorage.getItem('pixez_refresh_token_v4') || '',
    cacheLimitMb: (() => {
      const raw = localStorage.getItem('pixez_cache_limit_mb');
      if (raw === null || raw === '') return 1024;
      const n = parseInt(raw, 10);
      if (!Number.isFinite(n)) return 1024;
      if (n <= 0) return 0; // 0 = unlimited (constrained only by browser IndexedDB quota)
      return Math.max(64, Math.min(65536, n));
    })(),
    source: SOURCE_META[localStorage.getItem('pixez_source_v43')] ? localStorage.getItem('pixez_source_v43') : 'pixiv',
    r34Key: localStorage.getItem('pixez_r34_key') || '',
    r34Uid: localStorage.getItem('pixez_r34_uid') || '',
    bridgeDetected: false,
    bridgeVersion: '',
    bridgeFetchAvailable: false,
    chromeBridgeProfile: null,
    bridgeAutoSyncBlocked: (() => {
      try { return sessionStorage.getItem('pixez_manual_logout_v4') === '1'; } catch (_) { return false; }
    })(),
    authStatus: { loggedIn: false, user: null, mode: 'guest' },
    recentSearches: (() => {
      try {
        const arr = JSON.parse(localStorage.getItem(RECENT_HISTORY_KEY) || '[]');
        if (!Array.isArray(arr)) return [];
        return arr
          .map((x) => {
            if (typeof x === 'string' && x.trim()) return { tag: x.trim(), source: 'pixiv' };
            if (x && typeof x.tag === 'string' && x.tag.trim()) {
              return { tag: x.tag.trim(), source: SOURCE_META[x.source] ? x.source : 'pixiv' };
            }
            return null;
          })
          .filter(Boolean)
          .slice(0, 12);
      } catch (_) {
        return [];
      }
    })(),

    rawDataset: null,
    activeCategoryScope: 'all',
    tableDisplayLimit: 160,
    inspectorTag: '',
    inspectorLimit: 36,
    pendingPreflight: null,
    interruptedCrawl: null,
    lockedSubTags: new Set(),
    basket: new Set(storedCollection('pixez_basket', [])),
    userCategoryOverrides: storedCollection('pixez_cat_overrides', {}),
    categoryCorrectionLog: (() => {
      try {
        const raw = JSON.parse(localStorage.getItem('pixez_cat_correction_log_v1') || '{}') || {};
        // Backfill legacy userCategoryOverrides entries that existed before v4.19
        const legacy = storedCollection('pixez_cat_overrides', {}) || {};
        for (const [k, toCat] of Object.entries(legacy)) {
          if (!raw[k] && toCat) raw[k] = { tag: k, from: '', to: toCat, updatedAt: '' };
        }
        return raw;
      } catch (_) {
        return {};
      }
    })(),
    communityTagOverrides: (() => {
      try {
        return JSON.parse(localStorage.getItem('pixez_community_tag_overrides_v1') || '{}') || {};
      } catch (_) {
        return {};
      }
    })(),
    communityOverridesMeta: { count: 0, updatedAt: '', source: 'cache', canPublish: false },
    submittedSuggestions: (() => {
      try {
        return JSON.parse(localStorage.getItem('pixez_submitted_suggestions_v1') || '{}') || {};
      } catch (_) {
        return {};
      }
    })(),
    userCategoryLists: storedCollection('pixez_cat_lists', {"character":[],"attribute_xp":[],"series_ip":[],"meta_general":[]}),
    danbooruCache: (() => {
      try {
        return JSON.parse(localStorage.getItem('pixez_danbooru_wiki_cache_v1') || '{}') || {};
      } catch (_) {
        return {};
      }
    })(),
    pixivTransCache: (() => {
      try {
        return JSON.parse(localStorage.getItem('pixez_pixiv_trans_cache_v1') || '{}') || {};
      } catch (_) {
        return {};
      }
    })(),

    computedCoTags: [],
    filteredArtworks: [],
    activeStreamAbort: null,

    viewer: {
      illust: null,
      pageIndex: 0,
      useOriginal: false,
      ugoiraTimer: null,
      comments: {
        illustId: '',
        source: 'pixiv',
        offset: 0,
        page: 1,
        hasNext: false,
        loading: false,
        items: []
      }
    },

    graph: {
      nodes: [],
      edges: [],
      avatarImgCache: new Map(),
      zoom: 1,
      panX: 0,
      panY: 0,
      draggingNode: null,
      isPanning: false,
      startX: 0,
      startY: 0,
      selectedNode: null
    }
  };

  const $ = (id) => document.getElementById(id);
  let opticalRefs = null;
  let opticalScrollUpdater = null;

  function persistVisualState() {
    try {
      localStorage.setItem(VISUAL_STORAGE_KEY, JSON.stringify({
        theme: state.theme,
        phosphor: state.nightPhosphor,
        nightPixelFonts: state.nightPixelFonts,
        themeBarMode: state.themeBarMode,
        effects: state.visualEffects
      }));
    } catch (_) {}
  }

  function currentFx() {
    if (!state.visualEffects[state.theme]) {
      state.visualEffects[state.theme] = { ...(VISUAL_DEFAULTS[state.theme] || VISUAL_DEFAULTS.paper) };
    }
    return state.visualEffects[state.theme];
  }

  function showToast(msg, duration = 2800) {
    const container = $('toastContainer');
    if (!container) return;
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = msg;
    container.appendChild(div);
    setTimeout(() => {
      div.style.opacity = '0';
      setTimeout(() => div.remove(), 220);
    }, duration);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let API_BASE = (() => {
    const h = window.location.hostname;
    const proto = window.location.protocol;
    if (h === 'localhost' || h === '127.0.0.1') return '';
    if (proto === 'file:' || h.endsWith('.github.io')) return REMOTE_API_FALLBACK;
    return '/api/pixiv';
  })();

  function apiUrl(p) {
    if (!API_BASE) return p;
    const suffix = p.replace(/^\/api\/pixiv/, '').replace(/^\/api/, '');
    return API_BASE + suffix;
  }

  async function apiFetch(p, init) {
    const res = await fetch(apiUrl(p), init);
    if (res.status === 404 && API_BASE === '/api/pixiv') {
      API_BASE = REMOTE_API_FALLBACK;
      return fetch(apiUrl(p), init);
    }
    return res;
  }

  function proxyImg(url) {
    if (!url) return '';
    const s = String(url);
    if (s.startsWith('data:') || s.startsWith('blob:')) return s;
    return apiUrl(`/api/pixiv/image?url=${encodeURIComponent(s)}`);
  }

  function directFallbackImg(url) {
    if (!url) return '';
    const s = String(url);
    if (/^https:\/\/i\.pximg\.net\//i.test(s)) {
      return s.replace(/^https:\/\/i\.pximg\.net\//i, 'https://i.pixiv.re/');
    }
    return s;
  }

  function downloadImgUrl(url, filename) {
    if (!url || !/^https?:\/\//i.test(String(url).trim())) return '';
    return apiUrl(`/api/pixiv/download?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(filename || 'pixiv-artwork.jpg')}`);
  }

  function sanitizeMediaExt(url, fallbackExt = 'jpg') {
    try {
      const cleanPath = String(url || '').split('?')[0].split('#')[0];
      const m = cleanPath.match(/\.([a-z0-9]{2,5})$/i);
      if (m && /^(jpe?g|png|webp|gif|bmp|avif|zip|mp4|webm)$/i.test(m[1])) {
        return m[1].toLowerCase() === 'jpeg' ? 'jpg' : m[1].toLowerCase();
      }
    } catch (_) {}
    return fallbackExt;
  }

  function clearViewerDownloadButton(btn, label) {
    if (!btn) return;
    btn.removeAttribute('href');
    btn.removeAttribute('download');
    delete btn.dataset.dlUrl;
    delete btn.dataset.dlName;
    btn.setAttribute('aria-disabled', 'true');
    btn.classList.add('is-disabled');
    if (label) btn.textContent = label;
  }

  function setViewerDownloadButton(btn, rawUrl, filename, label) {
    if (!btn) return;
    const cleanUrl = String(rawUrl || '').trim();
    if (!/^https?:\/\//i.test(cleanUrl)) {
      clearViewerDownloadButton(btn, label || btn.textContent);
      return;
    }
    const safeName = String(filename || 'artwork.jpg').replace(/[\\/:*?"<>|\r\n]+/g, '_');
    const proxyHref = downloadImgUrl(cleanUrl, safeName);
    btn.dataset.dlUrl = cleanUrl;
    btn.dataset.dlName = safeName;
    btn.href = proxyHref;
    btn.setAttribute('download', safeName);
    btn.removeAttribute('aria-disabled');
    btn.classList.remove('is-disabled');
    if (label) btn.textContent = label;
  }

  async function triggerSafeMediaDownload(btn, evt) {
    if (evt) evt.preventDefault();
    if (!btn) return;
    const rawUrl = String(btn.dataset.dlUrl || '').trim();
    const baseName = String(btn.dataset.dlName || 'artwork.jpg').trim();
    if (!/^https?:\/\//i.test(rawUrl)) {
      showToast('原图地址仍在解析或暂不可用，请稍候或点击「打开原网页」');
      return;
    }
    if (btn.dataset.downloading === '1') return;
    const origText = btn.textContent;
    btn.dataset.downloading = '1';
    btn.textContent = '正在下载...';

    const validateAndExtractBlob = async (res) => {
      if (!res || !res.ok) return null;
      const ct = (res.headers.get('content-type') || '').toLowerCase();
      if (
        ct.includes('text/html') ||
        ct.includes('application/xhtml') ||
        ct.includes('text/plain') ||
        ct.includes('application/json')
      ) {
        return null;
      }
      const blob = await res.blob();
      if (!blob || blob.size < 64) return null;
      try {
        const headBuf = await blob.slice(0, 64).arrayBuffer();
        const headText = new TextDecoder('utf-8', { fatal: false }).decode(headBuf).trimStart().toLowerCase();
        if (
          headText.startsWith('<!doctype') ||
          headText.startsWith('<html') ||
          headText.startsWith('<head') ||
          headText.startsWith('<?xml') ||
          headText.startsWith('{"error"')
        ) {
          return null;
        }
      } catch (_) {}
      return { blob, ct: ct || (blob.type || '').toLowerCase() };
    };

    try {
      const proxyHref = downloadImgUrl(rawUrl, baseName);
      let media = null;
      if (proxyHref) {
        try {
          const res = await fetch(proxyHref, {
            headers: { Accept: 'image/avif,image/webp,image/apng,image/*,application/zip,*/*;q=0.8' }
          });
          media = await validateAndExtractBlob(res);
        } catch (_) {}
      }
      if (!media) {
        const fbUrl = directFallbackImg(rawUrl);
        if (fbUrl && /^https?:\/\//i.test(fbUrl)) {
          try {
            const fbRes = await fetch(fbUrl, {
              headers: { Accept: 'image/avif,image/webp,image/apng,image/*,application/zip,*/*;q=0.8' }
            });
            media = await validateAndExtractBlob(fbRes);
          } catch (_) {}
        }
      }
      if (!media) {
        showToast('下载失败：上游未返回有效图片文件，请点「打开原网页」或长按预览图保存');
        return;
      }
      let finalName = baseName;
      const ctExt =
        media.ct.includes('png') ? 'png' :
        media.ct.includes('webp') ? 'webp' :
        media.ct.includes('gif') ? 'gif' :
        media.ct.includes('avif') ? 'avif' :
        media.ct.includes('zip') ? 'zip' :
        media.ct.includes('jpeg') || media.ct.includes('jpg') ? 'jpg' : '';
      if (ctExt && !/\.(jpe?g|png|webp|gif|bmp|avif|zip|mp4|webm)$/i.test(finalName)) {
        finalName = `${finalName.replace(/\.+$/, '')}.${ctExt}`;
      }
      const objUrl = URL.createObjectURL(media.blob);
      const a = document.createElement('a');
      a.href = objUrl;
      a.download = finalName;
      a.rel = 'noopener';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(objUrl), 20000);
      showToast(`已开始保存: ${finalName}`);
    } catch (err) {
      showToast(`原图下载失败: ${err.message || '网络异常'}`);
    } finally {
      delete btn.dataset.downloading;
      btn.textContent = origText;
    }
  }

  // =========================================================================
  // 1. EXACT READER / CALL V14 OPTICAL ENGINE & FLOATING THEME BAR
  // =========================================================================
  const restoreFloatingPosition = new WeakMap();

  function placeThemeBar() {
    const widget = $('themeSwitcher');
    const slot = $('themeBarTopSlot');
    const displayRoot = $('callDisplayRoot');
    if (!widget || !slot || !displayRoot) return;
    if (state.themeBarMode === 'floating') {
      if (widget.parentElement !== displayRoot) {
        displayRoot.appendChild(widget);
        restoreFloatingPosition.get(widget)?.();
      }
    } else {
      widget.classList.remove('is-positioned');
      ['left', 'top', 'right', 'bottom', 'transform'].forEach((p) => widget.style.removeProperty(p));
      if (widget.parentElement !== slot) {
        slot.appendChild(widget);
      }
    }
  }

  function applyVisualSettings() {
    const root = document.documentElement;
    const displayRoot = $('callDisplayRoot');
    const fx = currentFx();
    const curvatureActive = !IS_IOS && Boolean(fx.curvature);

    root.dataset.callTheme = state.theme;
    root.dataset.callPhosphor = state.nightPhosphor;
    root.dataset.callThemeBarMode = state.themeBarMode;
    root.dataset.callIos = String(IS_IOS);
    root.dataset.callIosFlat = String(IS_IOS);
    root.dataset.callCrtEngine = IS_IOS ? 'native-flat' : 'static-svg';
    root.dataset.callFxCurvature = String(curvatureActive);
    root.dataset.callFxScanlines = String(Boolean(fx.scanlines));
    root.dataset.callFxNoise = String(Boolean(fx.noise));
    root.dataset.callFxPixelFont = String(Boolean(fx.pixelFont));
    root.dataset.callFxRegistration = String(Boolean(fx.registration));
    root.dataset.callFxGlassDamage = String(Boolean(fx.glassDamage));
    root.dataset.callOpticsActive = String(curvatureActive);
    root.dataset.callReaderOptics = 'v14';
    root.style.colorScheme = (state.theme === 'dark' || state.theme === 'frost') ? 'dark' : 'light';

    if (displayRoot && window.CallReaderOpticsV14) {
      if (!opticalRefs) {
        opticalRefs = IS_IOS
          ? window.CallReaderOpticsV14.mountMaterials(displayRoot)
          : window.CallReaderOpticsV14.mount(displayRoot);
      }
      opticalRefs.sync();
    }
    if (window.CallGlass) {
      window.CallGlass.sync(state.theme === 'frost' && Boolean(fx.glassDamage));
    }

    placeThemeBar();

    document.querySelectorAll('#themeSwitcher [data-call-theme-option]').forEach((btn) => {
      const isActive = btn.dataset.callThemeOption === state.theme;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    if ($('fxCurrentThemeLabel')) {
      const label = state.theme === 'dark'
        ? `夜间 (${state.nightPhosphor === 'amber' ? '橙磷光' : '绿磷光'})`
        : (THEME_LABELS[state.theme] || '纸张');
      $('fxCurrentThemeLabel').textContent = label;
    }

    if ($('fxPhosphorFieldset')) $('fxPhosphorFieldset').hidden = state.theme !== 'dark';
    if ($('fxGlassDamageRow')) $('fxGlassDamageRow').hidden = state.theme !== 'frost';

    document.querySelectorAll('[data-phosphor-choice]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.phosphorChoice === state.nightPhosphor ? 'true' : 'false');
    });

    document.querySelectorAll('[data-themebar-mode]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.themebarMode === state.themeBarMode ? 'true' : 'false');
    });

    if ($('toggleCurvatureCheck')) {
      $('toggleCurvatureCheck').checked = curvatureActive;
      $('toggleCurvatureCheck').disabled = IS_IOS;
    }
    if ($('togglePixelFontCheck')) $('togglePixelFontCheck').checked = Boolean(fx.pixelFont);
    if ($('toggleCrtFxCheck')) $('toggleCrtFxCheck').checked = Boolean(fx.scanlines);
    if ($('toggleNoiseFxCheck')) $('toggleNoiseFxCheck').checked = Boolean(fx.noise);
    if ($('toggleLofiFxCheck')) $('toggleLofiFxCheck').checked = Boolean(fx.registration);
    if ($('toggleGlassDamageCheck')) $('toggleGlassDamageCheck').checked = Boolean(fx.glassDamage);
    if (opticalScrollUpdater) opticalScrollUpdater();
  }

  let themeSwitchToken = 0;

  function setTheme(themeName) {
    if (!VISUAL_DEFAULTS[themeName]) return;
    const token = ++themeSwitchToken;
    const commit = () => {
      if (token !== themeSwitchToken) return;
      const scrollRoot = $('callDisplayScroll');
      const prevScrollTop = scrollRoot ? scrollRoot.scrollTop : 0;
      state.theme = themeName;
      persistVisualState();
      applyVisualSettings();
      if (scrollRoot && scrollRoot.scrollTop !== prevScrollTop) {
        scrollRoot.scrollTop = prevScrollTop;
      }
      if (!$('networkView').classList.contains('hidden')) {
        renderNetworkGraph();
      }
    };
    const wantFrostGlass = themeName === 'frost' && Boolean((state.visualEffects.frost || VISUAL_DEFAULTS.frost).glassDamage);
    if (wantFrostGlass && window.CallGlass && typeof window.CallGlass.isPrepared === 'function' && !window.CallGlass.isPrepared()) {
      window.CallGlass.prepare().then(commit, commit);
      return;
    }
    commit();
  }

  function setPhosphor(phosphor) {
    ++themeSwitchToken; // A late glass preload must not undo the newer phosphor selection.
    state.nightPhosphor = phosphor === 'amber' ? 'amber' : 'green';
    state.theme = 'dark';
    currentFx().pixelFont = Boolean(state.nightPixelFonts[state.nightPhosphor]);
    persistVisualState();
    applyVisualSettings();
    if (!$('networkView').classList.contains('hidden')) {
      renderNetworkGraph();
    }
  }

  function setThemeBarMode(mode) {
    state.themeBarMode = mode === 'floating' ? 'floating' : 'top';
    persistVisualState();
    applyVisualSettings();
  }

  function resetCurrentThemeDefaults() {
    state.visualEffects[state.theme] = { ...(VISUAL_DEFAULTS[state.theme] || VISUAL_DEFAULTS.paper) };
    if (state.theme === 'dark') {
      const defPx = state.nightPhosphor === 'amber';
      state.visualEffects.dark.pixelFont = defPx;
      state.nightPixelFonts[state.nightPhosphor] = defPx;
    }
    persistVisualState();
    applyVisualSettings();
    showToast('已恢复当前主题默认画面与字体效果');
  }

  function initOpticalScrollbar() {
    const scrollRoot = $('callDisplayScroll');
    const bar = $('callOpticalScroll');
    const thumb = $('callOpticalScrollThumb');
    if (!scrollRoot || !bar || !thumb) return;

    function sync() {
      const sh = scrollRoot.scrollHeight;
      const ch = scrollRoot.clientHeight;
      // As in Reader, resize and scroll can report the same frame.
      // Compare inline values without forcing computed style or replacing the thumb.
      const display = sh <= ch + 2 ? 'none' : 'block';
      if (bar.style.display !== display) bar.style.display = display;
      if (display === 'none') return;
      const trackH = bar.clientHeight || ch;
      const thumbH = Math.max(36, Math.round((ch / sh) * trackH));
      const maxTop = Math.max(1, trackH - thumbH);
      const ratio = scrollRoot.scrollTop / Math.max(1, sh - ch);
      const height = `${thumbH}px`;
      const transform = `translateY(${Math.round(ratio * maxTop)}px)`;
      if (thumb.style.height !== height) thumb.style.height = height;
      if (thumb.style.transform !== transform) thumb.style.transform = transform;
    }

    opticalScrollUpdater = sync;
    let pending = false;
    scrollRoot.addEventListener('scroll', () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        sync();
      });
    }, { passive: true });
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(sync);
      ro.observe(scrollRoot);
    }
    window.addEventListener('resize', sync, { passive: true });

    let dragStart = null;
    bar.addEventListener('pointerdown', (e) => {
      if (dragStart || e.button !== 0) return;
      e.preventDefault();
      if (e.target !== thumb) {
        const rect = bar.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
        scrollRoot.scrollTop = ratio * (scrollRoot.scrollHeight - scrollRoot.clientHeight);
      }
      dragStart = { id: e.pointerId, y: e.clientY, top: scrollRoot.scrollTop };
      bar.setPointerCapture?.(e.pointerId);
    });
    bar.addEventListener('pointermove', (e) => {
      if (dragStart?.id !== e.pointerId) return;
      // The 36px minimum breaks the usual content/track ratio on long lists.
      // Use the rendered travel, including any scaling of the display.
      const track = bar.getBoundingClientRect().height;
      const travel = track - thumb.getBoundingClientRect().height;
      const range = Math.max(0, scrollRoot.scrollHeight - scrollRoot.clientHeight);
      const delta = e.clientY - dragStart.y;
      const next = dragStart.top + delta / Math.max(1, travel > 0 ? travel : track) * range;
      scrollRoot.scrollTop = Math.max(0, Math.min(range, next));
    });
    function endDrag(e) {
      if (dragStart?.id === e.pointerId) dragStart = null;
    }
    bar.addEventListener('pointerup', endDrag);
    bar.addEventListener('pointercancel', endDrag);
    bar.addEventListener('lostpointercapture', endDrag);
    window.addEventListener('blur', () => { dragStart = null; });
    requestAnimationFrame(sync);
  }

  // =========================================================================
  // 2. MULTI-SITE URL & TAG PARSER
  // =========================================================================
  function parseUserQueryInput(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return { tag: '', source: null, mode: null, sMode: null, type: null };

    if (/^https?:\/\/(www\.)?pixiv\.net\//i.test(trimmed) || trimmed.startsWith('pixiv.net/')) {
      try {
        const urlStr = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
        const u = new URL(urlStr);

        const tagMatch = u.pathname.match(/\/tags\/([^/?#]+)/i);
        if (tagMatch && tagMatch[1]) {
          const decodedTag = decodeURIComponent(tagMatch[1]).trim();
          let mode = null;
          if (u.searchParams.get('mode') === 'r18') mode = 'r18';
          else if (u.searchParams.get('mode') === 'safe') mode = 'safe';
          return { tag: decodedTag, source: 'pixiv', mode, sMode: null, type: null };
        }

        if (u.pathname.startsWith('/search')) {
          const q = (u.searchParams.get('q') || u.searchParams.get('word') || '').trim();
          const sModeParam = u.searchParams.get('s_mode');
          let sMode = null;
          if (sModeParam === 'tag_full' || sModeParam === 's_tag_full') sMode = 's_tag_full';
          else if (sModeParam === 'tag' || sModeParam === 's_tag') sMode = 's_tag';
          else if (sModeParam === 'tc' || sModeParam === 's_tc') sMode = 's_tc';

          let mode = null;
          if (u.searchParams.get('mode') === 'r18' || u.searchParams.get('r18') === '1') mode = 'r18';
          else if (u.searchParams.get('mode') === 'safe') mode = 'safe';

          return { tag: q || trimmed, source: 'pixiv', mode, sMode, type: null };
        }
      } catch (_) {}
    }

    if (/^https?:\/\//i.test(trimmed)) {
      try {
        const u = new URL(trimmed);
        const h = u.hostname.toLowerCase();
        if (h.includes('danbooru.donmai.us')) {
          const q = u.searchParams.get('tags') || u.searchParams.get('search[any_name_matches]') || u.searchParams.get('search[name_matches]') || '';
          return { tag: q.trim() || trimmed, source: 'danbooru', mode: null, sMode: null, type: null };
        }
        if (h.includes('sankakucomplex.com')) {
          const q = u.searchParams.get('tags') || '';
          return { tag: q.trim() || trimmed, source: 'sankaku', mode: null, sMode: null, type: null };
        }
        if (h.includes('safebooru.org')) {
          const q = u.searchParams.get('tags') || '';
          return { tag: q.trim() || trimmed, source: 'safebooru', mode: null, sMode: null, type: null };
        }
        if (h.includes('yande.re')) {
          const q = u.searchParams.get('tags') || '';
          return { tag: q.trim() || trimmed, source: 'yandere', mode: null, sMode: null, type: null };
        }
        if (h.includes('konachan.')) {
          const q = u.searchParams.get('tags') || '';
          return { tag: q.trim() || trimmed, source: 'konachan', mode: null, sMode: null, type: null };
        }
        if (h.includes('zerochan.net')) {
          const seg = u.pathname.replace(/^\/+|\/+$/g, '').split('/')[0] || '';
          return { tag: decodeURIComponent(seg.replace(/\+/g, ' ')) || trimmed, source: 'zerochan', mode: null, sMode: null, type: null };
        }
        if (h.includes('rule34.xxx')) {
          const q = u.searchParams.get('tags') || '';
          return { tag: q.trim() || trimmed, source: 'rule34', mode: null, sMode: null, type: null };
        }
      } catch (_) {}
    }

    return { tag: trimmed, source: null, mode: null, sMode: null, type: null };
  }

  // =========================================================================
  // 3. SEMANTIC CATEGORY CLASSIFIER (Native Booru + Danbooru Ontology + Positive Heuristics)
  // =========================================================================
  const SERIES_SET = new Set([
    '東方project', '東方', 'touhou', 'vocaloid', 'ボーカロイド', 'ボカロ', 'プロセカ',
    'fate/grandorder', 'fate/staynight', 'fate/zero', 'fgo', 'fate',
    'ブルーアーカイブ', 'ブルアカ', 'bluearchive', '블루아카이브', '원신', '명일방주', '原神', 'genshinimpact', 'genshin',
    'コイカツ', 'コイカツ!', 'koikatsu',
    'アークナイツ', '明日方舟', 'arknights', 'アズールレーン', 'アズレン', 'azurlane',
    '艦これ', '艦隊これくしょん', 'ウマ娘', 'ウマ娘プリティーダービー',
    'ホロライブ', 'hololive', 'にじさんじ', 'ぶいすぽっ!',
    'アイドルマスター', '学マス', '学園アイドルマスター', 'シャニマス', 'デレマス', 'ミリシタ',
    'ラブライブ!', 'ラブライブ', '崩壊:スターレイル', '崩壊スターレイル', 'スターレイル', '崩壊3rd',
    'ゼンレスゾーンゼロ', 'ゼンゼロ', 'zzz', '鳴潮', 'wutheringwaves',
    '勝利の女神:nikke', 'nikke', 'ポケモン', 'ポケットモンスター', 'pokemon',
    'プリキュア', '名探偵プリキュア!', '名探偵プリキュア', 'たんプリ', 'たんプリ!', 'たんぷり',
    '魔法少女まどか☆マギカ', 'まどマギ', 'マギアレコード', 'マギレコ', 'マギアレコード魔法少女まどか☆マギカ外伝', '魔法少女まどか☆マギカ外伝', 'ワルプルギスの廻天', 'まどドラ', 'マギアエクセドラ', 'magiaexedra',
    'チェンソーマン', '呪術廻戦', '鬼滅の刃', 'ぼっち・ざ・ろっく!', 'ぼざろ',
    'リコリス・リコイル', 'リコリコ', '推しの子', 'ダンダダン', 'ガンダム', 'エヴァンゲリオン',
    'グランブルーファンタジー', 'グラブル', 'プリコネr', 'ヘブバン', 'limbuscompany',
    'ぐだぐだぷにぷにウォーズ!'
  ]);

  const ATTR_SET = new Set([
    '白タイツ', '黒タイツ', '黒スト', '白スト', 'タイツ', 'ストッキング', 'ニーソ', 'ニーソックス', 'オーバーニー', 'ガーターベルト',
    '水着', 'ビキニ', 'スク水', '競泳水着', '制服', 'セーラー服', 'ブレザー', 'メイド', 'メイド服', 'バニーガール', 'バニー',
    'チャイナドレス', '体操服', 'ブルマ', '巫女', 'シスター', 'ナース', '私服', 'ドレス', 'ウェディングドレス',
    '着物', '浴衣', 'パーカー', '水手服', '眼鏡', 'メガネ', 'サングラス', '眼帯', 'ケモミミ', '猫耳', 'ネコミミ', '狐耳', 'ウサ耳', '獣耳',
    '角', '翼', '尻尾', 'ヘイロー', 'ツインテール', 'ポニーテール', 'ショートヘア', 'ロングヘア', 'ボブカット', '三つ編み',
    '白髪', '銀髪', '金髪', '黒髪', 'ピンク髪', '青髪', '赤髪', 'オッドアイ', '赤目', '青目', 'ジト目',
    '巨乳', '爆乳', '貧乳', 'ちっぱい', '微乳', 'ロリ', 'loli', '幼女', 'お姉さん', '少女', '美少女', '女の子', '男の子', '男の娘',
    '足裏', '素足', '裸足', '足指', '脚', '美脚', '太もも', 'ふともも', '魅惑のふともも', '絶対領域',
    'おっぱい', '魅惑の谷間', '谷間', 'お尻', '尻', '尻神様', '腋', 'へそ', 'お腹', '腹筋', '背中', 'うなじ',
    '百合', 'gl', 'bl', 'キス', 'ハグ', '手繋ぎ', '泣き顔', '笑顔', '赤面', '照れ', 'ドヤ顔', 'ハート目',
    '触手', '拘束', '緊縛', '催眠', '洗脳', '悪堕ち', '闇堕ち',
    '全裸', '半裸', '裸', '下脱ぎ', '上脱ぎ', '中出し', 'ふたなり', 'futanari', 'ntr', '寝取られ', 'くぱぁ', 'ぶっかけ',
    'パイズリ', 'フェラ', '手コキ', '足コキ', '潮吹き', '母乳', '妊娠', '妊婦', '女体化', 'tsf', 'パンチラ', '胸チラ',
    '変身', '変身前後', 'アイス', 'アイスがすき', 'ポッキーゲーム', '黒キュア', '白キュア',
    '第一再臨', '第二再臨', '第三再臨', '最終再臨', '霊衣',
    'フォーリナー', 'セイバー', 'アーチャー', 'ランサー', 'ライダー', 'キャスター', 'アサシン', 'バーサーカー',
    'ルーラー', 'アヴェンジャー', 'アルターエゴ', 'ムーンキャンサー', 'プリテンダー', 'ビースト',
    '1girl', '2girls', 'solo', 'nude', 'completely_naked', 'big_breasts', 'small_breasts', 'creampie', 'bondage', 'cuckold'
  ]);

  const META_SET = new Set([
    'r-18', 'r18', 'r-18g', 'nsfw', 'sfw',
    'オリジナル', 'オリジナルキャラクター', 'オリジナルキャラ', 'oc', 'original', 'originalcharacter',
    '創作', '一次創作', '二次創作', '版権', '漫画', 'マンガ', '4コマ', '4コマ漫画', 'comic', 'manga',
    'イラスト', '落書き', 'らくがき', '練習', '絵', 'illustration', 'art', 'drawing', 'sketch', 'fanart', 'animestyle', 'digitalart',
    'ドット絵', 'pixelart', 'デフォルメ', 'sd', 'ちびキャラ', 'live2d', '3dcg', 'mmd',
    'gif', 'ugoira', 'うごイラ', '動畫', '動画', 'animation',
    '模写', '原画', 'デジタル', 'アナログ', '厚塗り', '水彩', '線画', 'モノクロ', 'monochrome', 'greyscale',
    '風景', '背景', 'skeb', 'commission', 'リクエスト', '立ち絵',
    'アニメ', 'ゲーム', '誕生日', '生誕祭', '誕生祭', '周年', '記念', 'ポッキーの日', 'ワンドロ', '企画', 'お題箱', 'ネタバレ',
    'highres', 'absurdres', 'commentary', 'commentary_request', 'translated', 'translation_request', 'bad_id', 'bad_pixiv_id'
  ]);

  const AI_SET = new Set([
    'ai生成', 'aiイラスト', 'ai-generated', 'ai_generated', 'aiart', 'ai作品', 'ai', 'novelai', 'stablediffusion', 'stable_diffusion'
  ]);

  const NON_CHAR_WORDS = new Set([
    '女の子', '男の子', '落書き', '立ち絵', '後ろ姿', '横顔', '寝顔', '笑顔', '泣き顔',
    '水着姿', '制服姿', '下着姿', '素足', '裸足', '片目隠れ', '腹チラ', 'パンチラ', '胸チラ',
    '腋見せ', '振り返り', '上目遣い', '見返り', 'お姉さん', 'お姫様抱っこ', 'お団子ヘア',
    '三つ編み', '二の腕', '食い込み', '寝そべり', '寝取られ', '悪堕ち', '闇堕ち', '女体化',
    '着衣巨乳', '競泳水着', '体操服', '巫女服', 'メイド服', 'セーラー服', 'チャイナ服',
    '厚塗り', '線画', '水彩画', '鉛筆画', '背景画', '概念礼装', '二次創作', '一次創作',
    '誕生日', '生誕祭', '記念日', 'お題箱', '無断転載禁止', 'デジタル', 'アナログ', 'ナルトス',
    '下脱ぎ', '上脱ぎ', '中出し', '舌出し', '潮吹き', '変身前後', '模写', '原画', '動畫', '動画', 'うごイラ',
    'ポッキーの日', 'ポッキーゲーム', 'ぶっかけ', 'くぱぁ', '緊縛', '全裸', '半裸', 'ふたなり',
    '第一再臨', '第二再臨', '第三再臨', '最終再臨', '黒キュア', '白キュア', 'アイス'
  ]);

  const CLASS_OR_NON_CHAR_BASE_RE = /^(フォーリナー|セイバー|アーチャー|ランサー|ライダー|キャスター|アサシン|バーサーカー|ルーラー|アヴェンジャー|アルターエゴ|ムーンキャンサー|プリテンダー|ビースト|水着|制服|メイド|衣装|霊衣|概念礼装|ネタバレ|漫画|イラスト|落書き)$/i;

  const GENERIC_EN_FIRST_WORD = new Set([
    'original', 'completely', 'ice', 'stage', 'black', 'white', 'blue', 'red', 'green', 'pink', 'dark', 'light',
    'school', 'swim', 'high', 'long', 'short', 'big', 'small', 'open', 'closed', 'first', 'second', 'third',
    'final', 'happy', 'sad', 'new', 'old', 'full', 'half', 'mini', 'super', 'ultra', 'digital', 'anime'
  ]);

  const NON_CHAR_ROOT_RE =
    /(エロ|無様|責め|堕ち|姦|射精|顔射|口内|中出|手コキ|足コキ|パイズリ|フェラ|アナル|バイブ|電マ|プレイ|セックス|オナニー|イキ|ハメ|種付|寝取|敗北|事後|凌辱|調教|拘束|緊縛|催眠|洗脳|露出|放尿|失禁|脱糞|絶頂|痙攣|妊娠|妊婦|出産|母乳|搾乳|触手|苗床|産卵|丸呑|ふたなり|女体化|性転|男の娘|女装|全裸|半裸|下脱|上脱|下着|水着|制服|衣装|メイド|バニー|タイツ|ストッキング|ニーソ|ビキニ|ドレス|パンツ|ブラ|巨乳|爆乳|貧乳|ちっぱい|おっぱい|ふともも|太もも|絶対領域|パンチラ|胸チラ|腹チラ|腋|足裏|素足|裸足|差分|漫画|小説|落書|らくがき|練習|模写|原画|背景|風景|素材|講座|企画|生誕|誕生|記念|周年|公式|二次|一次|創作|オリジナル|百合|変身|擬人|再臨|霊衣|概念礼装|ネタバレ|ワンドロ|ガチャ|セット|ポーズ|アヘ顔|トロ顔|イキ顔|笑顔|泣き顔|寝顔|横顔|後ろ姿|立ち絵|振り返り|寝そべり|見返り|しゃがみ|お姉さん|女の子|男の子|美少女|幼女|ロリ|熟女|人妻|ギャル|メスガキ|ヤンデレ|ツンデレ|陰毛|パイパン|褐肌|日焼け|黒髪|白髪|金髪|銀髪|赤目|青目|ジト目|ハート目|獣耳|猫耳|狐耳|犬耳|尻尾|動画|動畫|うごイラ)/i;

  function persistDanbooruCache() {
    try {
      const entries = Object.entries(state.danbooruCache);
      const trimmed = entries.length > 4000 ? Object.fromEntries(entries.slice(-4000)) : state.danbooruCache;
      localStorage.setItem('pixez_danbooru_wiki_cache_v1', JSON.stringify(trimmed));
    } catch (_) {}
  }

  // Japanese verb / adjective / auxiliary okurigana endings that are NEVER character given names
  // Japanese verb / adjective / auxiliary okurigana endings that are NEVER character given names
  // Prevents false-positive `character` hits on `[Kanji]+[Hiragana]` verb/adjective predicate tags!
  const JP_PREDICATE_SUFFIX_RE =
    /(がる|がって|がった|しい|しく|わいい|めたい|たかい|らかい|やすい|にくい|づらい|ない|なく|たい|たく|れる|せる|てる|でる|ける|げる|べる|める|ねる|いる|ある|する|くる|すぎる|すぎ|っぽい|ぽい|そう|った|んだ|って|んで|ながら|ばかり|られる|させる|ている|ていく|てくる|てみる|ちゃう|じゃう|もの|こと|ため|よう|みたい|らしい|です|ます|ません|でした|あげ|さげ|だし|ぬき|こみ|つけ|かけ|ずらし|めくり|まくり|みせ|かくし|しばり|つり|ぜめ|おち|ぬれ|みだれ|あふれ)$/;

  function classifyTagClient(tag, translation = '', serverCategory = null, ignorePersonalOverrides = false) {
    const clean = String(tag || '').trim();
    if (!clean) return 'meta_general';
    const lower = clean.toLowerCase();

    if (!ignorePersonalOverrides) {
      if (state.userCategoryOverrides[clean]) return state.userCategoryOverrides[clean];
      for (const cat of CATEGORY_CYCLE) {
        if (Array.isArray(state.userCategoryLists[cat]) && state.userCategoryLists[cat].includes(clean)) {
          return cat;
        }
      }
    }

    // Community curated overrides (Plan A: synced from /api/tag-overrides, sits below personal local overrides!)
    const commEntry = state.communityTagOverrides?.[clean];
    const commCat = typeof commEntry === 'string' ? commEntry : commEntry?.to;
    if (commCat && ['character', 'attribute_xp', 'series_ip', 'meta_general', 'bookmark_milestone', 'ai_meta'].includes(commCat)) {
      return commCat;
    }

    if (/^\d+users入り$/i.test(clean) || /users入り$/i.test(clean)) return 'bookmark_milestone';
    if (AI_SET.has(lower) || /^ai[生成イラスト]/i.test(clean)) return 'ai_meta';

    // Authoritative native category from Danbooru / Sankaku / Yande.re / Konachan
    const nativeCat = state.rawDataset?.nativeTagCategories?.[clean];
    if (nativeCat && ['character', 'attribute_xp', 'series_ip', 'meta_general', 'bookmark_milestone', 'ai_meta'].includes(nativeCat)) {
      return nativeCat;
    }

    // Authoritative Danbooru Ontology enrichment cache
    const dbEntry = state.danbooruCache[clean] || (state.rawDataset?.danbooruMap && state.rawDataset.danbooruMap[clean]);
    if (dbEntry && dbEntry.category) return dbEntry.category;

    if (META_SET.has(lower) || /(生誕祭|誕生祭|記念日|の日|ワンドロ)\d*$/i.test(clean)) {
      return 'meta_general';
    }

    if (
      SERIES_SET.has(lower) ||
      /(プリキュア[!♪♡♥]?|ぷりきゅあ[!♪]?|東方|艦これ|ホロライブ|ウマ娘|FGO|スターレイル|ゾーンゼロ|アークナイツ|アズールレーン|アイドルマスター|ラブライブ[!]*|ブルーアーカイブ|ブルアカ|Project|アーカイブ|シリーズ|コイカツ[!！]?|ウォーズ[!！]?)$/i.test(clean) ||
      /^[ァ-ヴぁ-ん]{2,3}(プリ|ぷり)[!！]?$/.test(clean)
    ) {
      return 'series_ip';
    }

    if (ATTR_SET.has(lower) || NON_CHAR_WORDS.has(lower)) return 'attribute_xp';
    if (NON_CHAR_ROOT_RE.test(clean) && !/^キュア/.test(clean)) return 'attribute_xp';
    if (
      /(タイツ|ストッキング|ニーソ|水着|ビキニ|制服|メイド|バニー|ドレス|服|着|耳|髪|目|眼|乳|胸|尻|足|脚|もも|腋|腹|へそ|顔|涙|笑|娘|少女|ロリ|姉|百合|キス|メガネ|眼鏡|リボン|帽|脱ぎ|出し|再臨|緊縛|拘束|ゲーム|ブローチ|化|系|風|版|集|録|記|伝|編|章|話|巻|祭|日|戦|プレイ|エロ)$/.test(clean) &&
      !/^キュア/.test(clean)
    ) {
      return 'attribute_xp';
    }

    if (serverCategory && ['character', 'attribute_xp', 'series_ip', 'meta_general', 'bookmark_milestone', 'ai_meta'].includes(serverCategory)) {
      return serverCategory;
    }

    // Precision-First Positive-Evidence-ONLY Character Heuristics (NO loose Kanji+Katakana rule!)
    if (/^(キュア|仮面ライダー|ウルトラマン)[ァ-ヴー・]+/.test(clean)) return 'character';

    const parenMatch = clean.match(/^([^()（）]{2,15})[(（]([^()（）]{1,18})[)）]$/);
    if (parenMatch) {
      const baseName = parenMatch[1].trim();
      if (
        !CLASS_OR_NON_CHAR_BASE_RE.test(baseName) &&
        !ATTR_SET.has(baseName.toLowerCase()) &&
        !META_SET.has(baseName.toLowerCase()) &&
        !NON_CHAR_ROOT_RE.test(baseName)
      ) {
        return 'character';
      }
      return 'attribute_xp';
    }

    if (/^[ァ-ヴー]{2,10}・[ァ-ヴー]{2,10}$/.test(clean) && !NON_CHAR_WORDS.has(lower) && !NON_CHAR_ROOT_RE.test(clean)) {
      return 'character';
    }

    const tr = String(translation || state.rawDataset?.translations?.[clean] || state.rawDataset?.tagTranslations?.[clean] || '').trim();
    if (tr) {
      if (/^Cure\s+[A-Z]/i.test(tr) || /^[A-Z][a-z]{2,}\/[A-Z][a-z]{2,}$/.test(tr)) {
        return 'character';
      }
      const twoCap = tr.match(/^([A-Z][a-z]{2,})\s+([A-Z][a-z]{2,})$/);
      if (twoCap && !GENERIC_EN_FIRST_WORD.has(twoCap[1].toLowerCase()) && !GENERIC_EN_FIRST_WORD.has(twoCap[2].toLowerCase())) {
        return 'character';
      }
    }

    if (
      !NON_CHAR_WORDS.has(lower) &&
      !NON_CHAR_ROOT_RE.test(clean) &&
      !JP_PREDICATE_SUFFIX_RE.test(clean) &&
      /^[一-龥々ヶノ]{1,3}[ぁ-んー]{2,5}$/.test(clean)
    ) {
      return 'character';
    }

    return 'attribute_xp';
  }

  // Hybrid R-18 / NSFW Fetish Tag Detector:
  // 1) Excludes SFW character names, series/IP titles, bookmark milestones, AI markers, and generic meta tags
  // 2) Matches standard JP / EN (Danbooru) / ZH adult & fetish vocabulary (works even on 100%-R-18 crawls)
  // 3) On mixed datasets (All-Age + R-18), ALSO recognizes niche Pixiv adult slang via ground-truth R-18 purity >= 72%
  const NSFW_TAG_JP_RE =
    /(^r-?18g?$|^nsfw$|エロ|えっち|スケベ|淫乱|淫紋|淫語|猥褻|成人向|18禁|官能|肉欲|情事|性交|性行為|性処理|性欲|セックス|中出し|膣内射精|ぶっかけ|顔射|口内射精|フェラ|イラマ|パイズリ|手コキ|足コキ|素股|尻コキ|髪コキ|脇コキ|授乳手コキ|クンニ|シックスナイン|アナル|二穴|輪姦|乱交|強姦|レイプ|寝取|種付|ハメ撮り|ハメ|正常位|後背位|騎乗位|対面座位|背面座位|立ちバック|駅弁|松葉崩し|だいしゅきホールド|まんぐり返し|オナニー|自慰|マスターベーション|潮吹き|絶頂|アクメ|メスイキ|連続絶頂|事後|初夜|夜這い|売春|援交|風俗|ソープ|乳首|陥没乳首|チクニー|乳輪|母乳|搾乳|膨乳|陰毛|パイパン|まんこ|オマンコ|ヴァギナ|クリトリス|陰核|ちんぽ|チンポ|ペニス|巨根|包茎|ふたなり|futanari|玉袋|金玉|睾丸|子宮|断面図|精液|ザーメン|愛液|マン汁|アヘ顔|トロ顔|イキ顔|発情|欲情|催眠|洗脳|常識改変|悪堕ち|快楽堕ち|敗北|凌辱|調教|雌豚|メスブタ|肉便器|性奴隷|百合エロ|貝合わせ|全裸|半裸|^裸$|はだけ|下脱ぎ|上脱ぎ|脱衣|服ビリ|衣装破壊|露出|くぱぁ|まんすじ|マンスジ|食い込み|ハミ毛|ハミ乳|乳出し|尻出し|丸出し|ノーパン|ノーブラ|パンチラ|パンモロ|胸チラ|責め|拘束|緊縛|縛り|亀甲縛り|猿轡|ボールギャグ|首輪|触手|苗床|産卵|丸呑|異種姦|機械姦|蟲姦|獣姦|バイブ|ローター|ディルド|電マ|オナホ|貞操帯|浣腸|放尿|おしっこ|失禁|おもらし|スカトロ|妊娠|妊婦|ボテ腹|出産|マイクロビキニ|スリングショット|眼帯ビキニ|逆バニー|ランジェリー|オープンブラ|穴あき)/i;

  const NSFW_TAG_EN_RE =
    /\b(r-?18g?|nsfw|explicit|sex|vaginal|anal|oral|fellatio|blowjob|irrumatio|paizuri|titjob|handjob|footjob|thighjob|creampie|cum|semen|bukkake|facial|ejaculat\w*|orgasm|ahegao|masturbat\w*|fingering|cunnilingus|tribadism|futanari|penis|testicles|erection|pussy|vagina|clitoris|anus|asshole|nipples?|areolae?|lactation|breast_milk|pubic_hair|nude|naked|completely_naked|topless|bottomless|no_panties|no_bra|cameltoe|crotch|spread_legs|spread_pussy|presenting|exhibitionism|bondage|bdsm|bound|tied|shibari|gag|ball_gag|collar|leash|tentacles?|rape|molest\w*|mind_control|hypnosis|corruption|stomach_bulge|pregnant|impregnation|urination|pee|peeing|enema|vibrator|dildo|sex_toy|chastity_belt|lingerie|micro_bikini|slingshot_swimsuit|reverse_bunny|torn_clothes|wardrobe_malfunction|pantyshot|upskirt|grope|groping|spanking|prostitution|netorare|ntr|cuckold|gangbang|threesome|orgy|after_sex|x-ray|cross-section)\b/i;

  const NSFW_TAG_ZH_RE =
    /(中出|射精|颜射|口交|乳交|手交|足交|素股|自慰|高潮|潮吹|绝顶|精液|爱液|阴毛|白虎|乳头|乳晕|母乳|榨乳|扶她|阴茎|巨根|睾丸|子宫|断面图|全裸|半裸|赤裸|裸体|露点|走光|露内裤|真空|无内裤|无胸罩|捆绑|紧缚|拘束|口球|项圈|触手|苗床|产卵|强奸|轮奸|乱交|凌辱|调教|催眠|洗脑|恶堕|快乐堕|淫纹|肉便器|性奴|排尿|失禁|怀孕|孕妇|大肚子|情趣内衣|性爱|交尾|插入|后入|骑乘位|正常位|事后)/i;

  function isR18EntryTag(tag, tr, dbTag, cat, r18Hits, totHits, poolR18Ratio, hideMetaR18) {
    const clean = String(tag || '').trim();
    if (!clean) return false;
    if (cat === 'r18_xp' || cat === 'r18g_xp') return true;
    if (cat === 'character' || cat === 'series_ip' || cat === 'bookmark_milestone' || cat === 'ai_meta') {
      return false;
    }
    if (/^r-?18g?$/i.test(clean)) return !hideMetaR18;
    if (cat === 'meta_general') return false;
    if (NSFW_TAG_JP_RE.test(clean)) return true;
    const dbStr = String(dbTag || '').trim();
    if (dbStr && (NSFW_TAG_EN_RE.test(dbStr) || NSFW_TAG_EN_RE.test(dbStr.replace(/_/g, ' ')))) return true;
    const trStr = String(tr || '').trim();
    if (trStr && (NSFW_TAG_ZH_RE.test(trStr) || NSFW_TAG_EN_RE.test(trStr) || NSFW_TAG_JP_RE.test(trStr))) return true;
    if (poolR18Ratio > 0 && poolR18Ratio <= 0.85 && totHits >= 2 && (r18Hits / totHits) >= 0.72) {
      return true;
    }
    return false;
  }

  // Dedicated R-18G (Guro / Gore / Extreme Violence) Tag Detector — operates 100% locally in 0ms without re-sampling!
  const GURO_TAG_JP_RE =
    /(^r-?18g$|グロ|リョナ|欠損|四肢欠損|部位欠損|単眼化|斬首|断頭|首切り|生首|ギロチン|内臓|臓物|腹裂き|割腹|解剖|解体|人体改造|肉塊|達磨|串刺し|磔|火刑|絞首|窒息|溺死|圧死|焼死|凍死|死体|^屍$|死姦|ネクロフィリア|食人|カニバリズム|丸呑み|丸呑|消化|溶解|血まみれ|大出血|吐血|拷問|処刑|虐殺|惨殺|切断|去勢|局部切断|目抉り|脳姦|蟲姦|寄生|スカトロ|脱糞|食糞)/i;

  const GURO_TAG_EN_RE =
    /\b(r-?18g|guro|gore|snuff|decapitat\w*|headless|severed_\w+|dismember\w*|amputee|amputat\w*|quadruple_amputee|triple_amputee|double_amputee|eviscerat\w*|intestines|internal_organs|organ_prolapse|disembowel\w*|impale\w*|crucifixion|hanging|strangulat\w*|asphyxiat\w*|suffocat\w*|drowning|corpse|dead_body|necrophilia|cannibalism|vore|hard_vore|digestion|torture|execution|guillotine|flaying|castration|enucleation|eye_penetration|brain_fuck|scat|coprophagia)\b/i;

  const GURO_TAG_ZH_RE =
    /(猎奇|血腥|断肢|残肢|人彘|斩首|断头|开膛|破腹|内脏|肠子|解剖|人体改造|穿刺|绞刑|窒息|尸体|奸尸|食人|同类相食|丸吞|消化|拷问|酷刑|处决|虐杀|去势|排泄|粪)/;

  function isR18GEntryTag(tag, tr, dbTag, cat, r18gHits, totHits, poolR18GRatio, hideMetaR18) {
    const clean = String(tag || '').trim();
    if (!clean) return false;
    if (cat === 'r18g_xp') return true;
    if (cat === 'r18_xp') return false;
    if (cat === 'character' || cat === 'series_ip' || cat === 'bookmark_milestone' || cat === 'ai_meta') {
      return false;
    }
    if (/^r-?18g$/i.test(clean)) return !hideMetaR18;
    if (/^r-?18$/i.test(clean)) return false;
    if (cat === 'meta_general') return false;
    if (GURO_TAG_JP_RE.test(clean)) return true;
    const dbStr = String(dbTag || '').trim();
    if (dbStr && (GURO_TAG_EN_RE.test(dbStr) || GURO_TAG_EN_RE.test(dbStr.replace(/_/g, ' ')))) return true;
    const trStr = String(tr || '').trim();
    if (trStr && (GURO_TAG_ZH_RE.test(trStr) || GURO_TAG_EN_RE.test(trStr) || GURO_TAG_JP_RE.test(trStr))) return true;
    if (poolR18GRatio > 0 && poolR18GRatio <= 0.80 && totHits >= 2 && (r18gHits / totHits) >= 0.65) {
      return true;
    }
    return false;
  }

  function getCommunityOverrideCat(tag) {
    const clean = String(tag || '').trim();
    if (!clean) return '';
    const v = state.communityTagOverrides?.[clean];
    return typeof v === 'string' ? v.trim() : String(v?.to || '').trim();
  }

  function persistSubmittedSuggestions() {
    try {
      localStorage.setItem('pixez_submitted_suggestions_v1', JSON.stringify(state.submittedSuggestions || {}));
    } catch (_) {}
  }

  // Reconcile local corrections against live `communityTagOverrides`:
  // Any local correction whose target category ALREADY matches `communityTagOverrides[tag]` has taken effect site-wide,
  // so remove it from pending local corrections & submitted suggestions so it is NEVER re-submitted!
  function reconcileEffectiveCorrections() {
    let archived = 0;
    let listsChanged = false;
    let suggChanged = false;
    for (const [tag, entry] of Object.entries(state.categoryCorrectionLog || {})) {
      const targetCat = String(entry?.to || state.userCategoryOverrides?.[tag] || '').trim();
      const commCat = getCommunityOverrideCat(tag);
      if (commCat && targetCat && commCat === targetCat) {
        delete state.categoryCorrectionLog[tag];
        delete state.userCategoryOverrides[tag];
        archived++;
        if (state.submittedSuggestions?.[tag]) {
          delete state.submittedSuggestions[tag];
          suggChanged = true;
        }
      }
    }
    for (const [tag, targetCat] of Object.entries(state.userCategoryOverrides || {})) {
      const commCat = getCommunityOverrideCat(tag);
      if (commCat && targetCat && commCat === targetCat) {
        delete state.userCategoryOverrides[tag];
        archived++;
      }
    }
    for (const cat of CATEGORY_CYCLE) {
      if (Array.isArray(state.userCategoryLists?.[cat]) && state.userCategoryLists[cat].length > 0) {
        const beforeLen = state.userCategoryLists[cat].length;
        state.userCategoryLists[cat] = state.userCategoryLists[cat].filter((t) => getCommunityOverrideCat(t) !== cat);
        if (state.userCategoryLists[cat].length !== beforeLen) listsChanged = true;
      }
    }
    for (const [tag, sCat] of Object.entries(state.submittedSuggestions || {})) {
      if (getCommunityOverrideCat(tag) === sCat) {
        delete state.submittedSuggestions[tag];
        suggChanged = true;
      }
    }
    if (listsChanged) {
      try {
        localStorage.setItem('pixez_cat_lists', JSON.stringify(state.userCategoryLists));
      } catch (_) {}
    }
    if (suggChanged) persistSubmittedSuggestions();
    if (archived > 0 || listsChanged) {
      persistCategoryCorrections();
    } else {
      refreshCorrectionBadge();
    }
    return archived;
  }

  function persistCategoryCorrections() {
    try {
      localStorage.setItem('pixez_cat_overrides', JSON.stringify(state.userCategoryOverrides));
      localStorage.setItem('pixez_cat_correction_log_v1', JSON.stringify(state.categoryCorrectionLog));
    } catch (_) {}
    refreshCorrectionBadge();
  }

  function countPendingCorrections() {
    const seen = new Set();
    let cnt = 0;
    for (const e of Object.values(state.categoryCorrectionLog || {})) {
      if (e && e.tag && e.to && getCommunityOverrideCat(e.tag) !== e.to && !seen.has(e.tag)) {
        seen.add(e.tag);
        cnt++;
      }
    }
    for (const cat of CATEGORY_CYCLE) {
      for (const t of state.userCategoryLists?.[cat] || []) {
        if (t && !seen.has(t) && getCommunityOverrideCat(t) !== cat) {
          seen.add(t);
          cnt++;
        }
      }
    }
    return cnt;
  }

  function refreshCorrectionBadge() {
    const cnt = countPendingCorrections();
    const badge = $('rulesCorrectionBadge');
    if (badge) {
      badge.textContent = String(cnt);
      badge.classList.toggle('hidden', cnt === 0);
    }
    const cntEl = $('correctionLogCount');
    if (cntEl) cntEl.textContent = String(cnt);
  }

  function formatShortTime(iso) {
    if (!iso) return '本地记录';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '本地记录';
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${mm}-${dd} ${hh}:${mi}`;
  }

  function revertSingleTagCorrection(tag) {
    if (!tag) return;
    delete state.userCategoryOverrides[tag];
    delete state.categoryCorrectionLog[tag];
    if (state.submittedSuggestions?.[tag]) {
      delete state.submittedSuggestions[tag];
      persistSubmittedSuggestions();
    }
    for (const cat of CATEGORY_CYCLE) {
      if (Array.isArray(state.userCategoryLists[cat])) {
        state.userCategoryLists[cat] = state.userCategoryLists[cat].filter((x) => x !== tag);
      }
    }
    localStorage.setItem('pixez_cat_lists', JSON.stringify(state.userCategoryLists));
    persistCategoryCorrections();
    renderCorrectionLogList();
    showToast(`已还原 [${tag}] 为系统自动分类`);
    recomputeAndRender();
  }

  function renderCorrectionLogList() {
    refreshCorrectionBadge();
    const commEntries = Object.entries(state.communityTagOverrides || {});
    const badge = $('communityOverridesBadge');
    if (badge) {
      const m = state.communityOverridesMeta || {};
      badge.textContent = `全站已生效词表: ${commEntries.length} 条${m.source === 'github-live' ? ' (在线同步)' : ''}`;
    }
    const activeSum = $('communityActiveListSummary');
    if (activeSum) activeSum.textContent = `查看全站已生效分类词表 (${commEntries.length} 条)`;
    const activeBox = $('communityActiveListBox');
    if (activeBox) {
      if (!commEntries.length) {
        activeBox.innerHTML = `<div class="empty-placeholder">全站公共词表暂无记录</div>`;
      } else {
        activeBox.innerHTML = commEntries
          .map(([tag, rawV]) => {
            const toCat = typeof rawV === 'string' ? rawV : rawV?.to;
            const fromCat = typeof rawV === 'object' ? rawV?.from : '';
            const toMeta = CATEGORY_META[toCat] || { short: toCat || '未知', badgeClass: 'badge-meta' };
            const fromHtml = fromCat && CATEGORY_META[fromCat]
              ? `<span class="cat-badge ${CATEGORY_META[fromCat].badgeClass}">${escapeHtml(CATEGORY_META[fromCat].short)}</span><span class="correction-log-row__arrow">→</span>`
              : '';
            return `
              <div class="correction-log-row">
                <div class="correction-log-row__main">
                  <span class="correction-log-row__tag">${escapeHtml(tag)}</span>
                  ${fromHtml}
                  <span class="cat-badge ${toMeta.badgeClass}">${escapeHtml(toMeta.short)}</span>
                  <span class="correction-log-row__time">全站已生效</span>
                </div>
              </div>
            `;
          })
          .join('');
      }
    }

    const box = $('correctionLogList');
    if (!box) return;
    const entries = Object.values(state.categoryCorrectionLog || {})
      .filter((e) => e && e.tag && e.to && getCommunityOverrideCat(e.tag) !== e.to)
      .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
    if (!entries.length) {
      const hint = commEntries.length > 0
        ? `当前没有待提交的新增纠错（全站已生效词表共 ${commEntries.length} 条已自动接管分类，不再重复提交）。点击共现排行中任意标签的分类徽标可继续纠错新词条。`
        : `暂无待提交的本地分类纠错。点击共现排行中任意标签的分类徽标进行改类后，系统会自动记录并在发布生效后自动归档。`;
      box.innerHTML = `<div class="empty-placeholder">${escapeHtml(hint)}</div>`;
      return;
    }
    box.innerHTML = entries
      .map((e) => {
        const fromCat = e.from || classifyTagClient(e.tag, '', null, true);
        const fromMeta = CATEGORY_META[fromCat] || { short: fromCat || '默认', badgeClass: 'badge-meta' };
        const toMeta = CATEGORY_META[e.to] || { short: e.to, badgeClass: 'badge-meta' };
        const alreadySuggested = state.submittedSuggestions?.[e.tag] === e.to;
        const suggTag = alreadySuggested ? `<span class="correction-log-row__time" style="opacity:0.9;">[已提建议]</span>` : '';
        return `
          <div class="correction-log-row">
            <div class="correction-log-row__main">
              <span class="correction-log-row__tag">${escapeHtml(e.tag)}</span>
              <span class="cat-badge ${fromMeta.badgeClass}">${escapeHtml(fromMeta.short)}</span>
              <span class="correction-log-row__arrow">→</span>
              <span class="cat-badge ${toMeta.badgeClass}">${escapeHtml(toMeta.short)}</span>
              ${suggTag}
              <span class="correction-log-row__time">${escapeHtml(formatShortTime(e.updatedAt))}</span>
            </div>
            <button class="t-btn t-btn--sm" type="button" data-revert-tag="${escapeHtml(e.tag)}" title="还原为默认自动分类">还原</button>
          </div>
        `;
      })
      .join('');
    box.querySelectorAll('[data-revert-tag]').forEach((btn) => {
      btn.addEventListener('click', () => revertSingleTagCorrection(btn.dataset.revertTag));
    });
  }

  function getTagOverridesEndpoint() {
    // Same-origin /api/tag-overrides on Cloudflare Pages & localhost:3456 proxy;
    // direct CF Pages API origin when opened from GitHub Pages (never under /api/pixiv!).
    const host = window.location.hostname || '';
    if (host === 'localhost' || host === '127.0.0.1' || host === 'madeinmagius-site.pages.dev') {
      return '/api/tag-overrides';
    }
    return 'https://madeinmagius-site.pages.dev/api/tag-overrides';
  }

  async function syncCommunityTagOverrides(showFeedback = false) {
    try {
      const r = await fetch(getTagOverridesEndpoint(), { headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const d = await r.json();
      if (d && d.overrides && typeof d.overrides === 'object') {
        state.communityTagOverrides = d.overrides;
        state.communityOverridesMeta = {
          count: Number(d.count || Object.keys(d.overrides).length),
          updatedAt: d.updatedAt || '',
          source: d.source || 'remote',
          canPublish: Boolean(d.canPublish)
        };
        try {
          localStorage.setItem('pixez_community_tag_overrides_v1', JSON.stringify(d.overrides));
        } catch (_) {}
        const archived = reconcileEffectiveCorrections();
        renderCorrectionLogList();
        if (state.rawDataset) recomputeAndRender();
        if (showFeedback) {
          const archNote = archived > 0 ? `，已自动归档 ${archived} 条已生效本地记录` : '';
          showToast(`已同步全站公共词表 (${Object.keys(d.overrides).length} 条${archNote})`);
        }
      }
    } catch (e) {
      if (showFeedback) showToast(`同步全站公共词表失败: ${e.message}`);
    }
  }

  function cycleTagCategory(tag) {
    const autoCat = classifyTagClient(tag, '', null, true);
    const current = classifyTagClient(tag);
    const idx = CATEGORY_CYCLE.indexOf(current);
    const nextCat = CATEGORY_CYCLE[(idx + 1) % CATEGORY_CYCLE.length];
    const prevLog = state.categoryCorrectionLog[tag];
    const origFrom = prevLog?.from || autoCat;
    if (nextCat === origFrom) {
      delete state.userCategoryOverrides[tag];
      delete state.categoryCorrectionLog[tag];
      persistCategoryCorrections();
      showToast(`已将 [${tag}] 还原为默认分类: ${CATEGORY_META[nextCat].label}`);
    } else {
      state.userCategoryOverrides[tag] = nextCat;
      state.categoryCorrectionLog[tag] = {
        tag,
        from: origFrom,
        to: nextCat,
        updatedAt: new Date().toISOString()
      };
      persistCategoryCorrections();
      showToast(`已纠错 [${tag}]: ${CATEGORY_META[origFrom].short} → ${CATEGORY_META[nextCat].short} (已本地永久记录)`);
    }
    recomputeAndRender();
  }

  // =========================================================================
  // 4. CO-OCCURRENCE RECOMPUTATION & PINNED LOCKED TAGS
  // =========================================================================
  // 4B. MULTI-CORE WEB WORKER POOL + INTEGER-INDEXED CO-OCCURRENCE ENGINE (v4.28)
  // =========================================================================
  // Guarantees 100% bit-for-bit identical output to single-thread Map implementation:
  // - Flat TypedArray artwork index cached on dataset (0ms rebuild on filter/sort/category switches)
  // - Persistent inline-Blob Web Worker pool up to min(8, max(2, hardwareConcurrency - 1)) cores
  // - Tag-partitioned parallel reduction (worker w owns tags u where u % W === w) -> ZERO merge lock
  // - Reusable L2-cache Int32Array accumulators -> >95% RAM reduction & zero main-thread freeze
  const CoOccurrenceEngine = (() => {
    const isR18TagName = (t) => /^r-?18g?$/i.test(String(t || '').trim());
    const isR18GTagName = (t) => /^r-?18g$/i.test(String(t || '').trim());
    const CORE_WORK_GURO_RE = /^(r-?18g|guro|gore|snuff|decapitation|dismemberment|evisceration|amputee|cannibalism|necrophilia|torture|グロ|リョナ|欠損|四肢欠損|斬首|断頭|内臓|臓物|死姦|人体改造|串刺し|解体)$/i;
    const parseYmdInt = (str) => {
      if (!str || str.length < 10) return 0;
      const y = (str.charCodeAt(0) - 48) * 1000 + (str.charCodeAt(1) - 48) * 100 + (str.charCodeAt(2) - 48) * 10 + (str.charCodeAt(3) - 48);
      const m = (str.charCodeAt(5) - 48) * 10 + (str.charCodeAt(6) - 48);
      const d = (str.charCodeAt(8) - 48) * 10 + (str.charCodeAt(9) - 48);
      if (str.charCodeAt(4) !== 45 || str.charCodeAt(7) !== 45 || y < 1990 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return 0;
      return y * 10000 + m * 100 + d;
    };

    // Worker kernel source (shared by both Web Workers and synchronous fallback!)
    const WORKER_SCRIPT = `
      let ds = null;
      let coCounts = null;
      let touched = null;
      let authorStamp = null;
      let stampEpoch = 1;

      function ensureScratch(U, M) {
        if (!coCounts || coCounts.length < U) {
          coCounts = new Int32Array(Math.max(256, U));
          touched = new Int32Array(Math.max(256, U));
        }
        if (!authorStamp || authorStamp.length < M) {
          authorStamp = new Int32Array(Math.max(64, M));
          stampEpoch = 1;
        }
      }

      function runShard(cfg) {
        if (!ds) return { seq: cfg.seq, rows: [] };
        const {
          seq, workerIdx, workerTotal, excludeAi, excludeR18, onlyR18,
          excludeR18G, onlyR18GWorks, splitR18G,
          minDayInt, maxDayInt,
          lockedTagIds, minCount, primaryTagId,
          tagVisibleMask, tagThirdAllowedMask, tagLockedMask
        } = cfg;
        const { N, U, M, workFlags, workDayInts, workBookmarks, workAuthorIds, workTagOffsets, flatTagIds } = ds;
        ensureScratch(U, M);

        // Step 1: Filter active works
        const lockedLen = lockedTagIds ? lockedTagIds.length : 0;
        const activeWorks = new Int32Array(N);
        let activeCount = 0;

        for (let i = 0; i < N; i++) {
          const fl = workFlags[i];
          if (excludeAi && (fl & 1)) continue;
          if (excludeR18 && (fl & 2)) continue;
          if (excludeR18G && (fl & 4)) continue;
          if (onlyR18GWorks && !(fl & 4)) continue;
          if (onlyR18 && (!(fl & 2) || (splitR18G && (fl & 4)))) continue;
          if (minDayInt > 0 || maxDayInt > 0) {
            const di = workDayInts ? workDayInts[i] : 0;
            if (di > 0) {
              if (minDayInt > 0 && di < minDayInt) continue;
              if (maxDayInt > 0 && di > maxDayInt) continue;
            }
          }
          if (lockedLen > 0) {
            const s = workTagOffsets[i];
            const e = workTagOffsets[i + 1];
            let matched = 0;
            for (let li = 0; li < lockedLen; li++) {
              const reqId = lockedTagIds[li];
              let found = false;
              for (let p = s; p < e; p++) {
                if (flatTagIds[p] === reqId) { found = true; break; }
              }
              if (!found) break;
              matched++;
            }
            if (matched !== lockedLen) continue;
          }
          activeWorks[activeCount++] = i;
        }

        if (activeCount === 0 || U === 0) {
          return { seq, rows: [] };
        }

        // Step 2: Count frequencies for OWNED tags (u % workerTotal === workerIdx)
        const ownedCounts = new Int32Array(U);
        const ownedBmkSum = new Float64Array(U);
        for (let ai = 0; ai < activeCount; ai++) {
          const wIdx = activeWorks[ai];
          const s = workTagOffsets[wIdx];
          const e = workTagOffsets[wIdx + 1];
          const bmk = workBookmarks[wIdx];
          for (let p = s; p < e; p++) {
            const u = flatTagIds[p];
            if (u === primaryTagId) continue;
            if ((u % workerTotal) === workerIdx) {
              ownedCounts[u]++;
              ownedBmkSum[u] += bmk;
            }
          }
        }

        // Step 3: Collect surviving owned tags & build compact CSR inverted index for them
        const survivingTags = [];
        let totalPostings = 0;
        for (let u = workerIdx; u < U; u += workerTotal) {
          const cnt = ownedCounts[u];
          if (cnt === 0 || u === primaryTagId) continue;
          if (!tagLockedMask[u] && cnt < minCount) continue;
          if (!tagVisibleMask[u]) continue;
          survivingTags.push(u);
          totalPostings += cnt;
        }

        const S = survivingTags.length;
        if (S === 0) {
          return { seq, rows: [] };
        }

        const tagToSlot = new Int32Array(U).fill(-1);
        const postOffsets = new Uint32Array(S + 1);
        let accOff = 0;
        for (let si = 0; si < S; si++) {
          const u = survivingTags[si];
          tagToSlot[u] = si;
          postOffsets[si] = accOff;
          accOff += ownedCounts[u];
        }
        postOffsets[S] = accOff;

        const postCursor = new Uint32Array(postOffsets);
        const postWorks = new Int32Array(totalPostings);
        for (let ai = 0; ai < activeCount; ai++) {
          const wIdx = activeWorks[ai];
          const s = workTagOffsets[wIdx];
          const e = workTagOffsets[wIdx + 1];
          for (let p = s; p < e; p++) {
            const u = flatTagIds[p];
            const slot = tagToSlot[u];
            if (slot >= 0) {
              postWorks[postCursor[slot]++] = wIdx;
            }
          }
        }

        // Step 4: Exact uniqueArtists + exact Top-4 thirdTags per surviving owned tag (L2-cache flat arrays!)
        const rows = new Array(S);
        for (let si = 0; si < S; si++) {
          const u = survivingTags[si];
          const pStart = postOffsets[si];
          const pEnd = postOffsets[si + 1];
          const cnt = ownedCounts[u];
          let uniqueArtists = 0;
          let touchedLen = 0;

          stampEpoch++;
          if (stampEpoch >= 0x7ffffff0) {
            authorStamp.fill(0);
            stampEpoch = 1;
          }
          const curStamp = stampEpoch;

          for (let pi = pStart; pi < pEnd; pi++) {
            const wIdx = postWorks[pi];
            const aid = workAuthorIds[wIdx];
            if (aid >= 0 && authorStamp[aid] !== curStamp) {
              authorStamp[aid] = curStamp;
              uniqueArtists++;
            }
            const ws = workTagOffsets[wIdx];
            const we = workTagOffsets[wIdx + 1];
            for (let p = ws; p < we; p++) {
              const v = flatTagIds[p];
              if (v === u || v === primaryTagId || !tagThirdAllowedMask[v]) continue;
              if (coCounts[v] === 0) {
                touched[touchedLen++] = v;
              }
              coCounts[v]++;
            }
          }

          // Exact stable Top-4 extraction (preserves first-seen tie order identically to Map.entries().sort()!)
          let id0 = -1, c0 = 0;
          let id1 = -1, c1 = 0;
          let id2 = -1, c2 = 0;
          let id3 = -1, c3 = 0;
          for (let ti = 0; ti < touchedLen; ti++) {
            const v = touched[ti];
            const c = coCounts[v];
            coCounts[v] = 0;
            if (c > c3) {
              if (c > c0) {
                id3 = id2; c3 = c2;
                id2 = id1; c2 = c1;
                id1 = id0; c1 = c0;
                id0 = v; c0 = c;
              } else if (c > c1) {
                id3 = id2; c3 = c2;
                id2 = id1; c2 = c1;
                id1 = v; c1 = c;
              } else if (c > c2) {
                id3 = id2; c3 = c2;
                id2 = v; c2 = c;
              } else {
                id3 = v; c3 = c;
              }
            }
          }

          const tIds = [];
          const tCnts = [];
          if (id0 >= 0) { tIds.push(id0); tCnts.push(c0); }
          if (id1 >= 0) { tIds.push(id1); tCnts.push(c1); }
          if (id2 >= 0) { tIds.push(id2); tCnts.push(c2); }
          if (id3 >= 0) { tIds.push(id3); tCnts.push(c3); }

          rows[si] = {
            tagId: u,
            count: cnt,
            uniqueArtists,
            bookmarkSum: ownedBmkSum[u],
            tIds,
            tCnts
          };
        }

        return { seq, rows };
      }

      self.onmessage = function(e) {
        const msg = e.data;
        if (msg.type === 'setDataset') {
          ds = {
            version: msg.version,
            N: msg.N,
            U: msg.U,
            M: msg.M,
            workFlags: msg.workFlags,
            workDayInts: msg.workDayInts,
            workBookmarks: msg.workBookmarks,
            workAuthorIds: msg.workAuthorIds,
            workTagOffsets: msg.workTagOffsets,
            flatTagIds: msg.flatTagIds
          };
          self.postMessage({ type: 'ack', version: msg.version });
        } else if (msg.type === 'compute') {
          const res = runShard(msg);
          self.postMessage({ type: 'result', seq: res.seq, rows: res.rows });
        }
      };
    `;

    // Direct in-process shard runner (identical math to worker, used for small datasets < 1500 works or CSP fallback)
    let syncScratch = { coCounts: null, touched: null, authorStamp: null, stampEpoch: 1 };
    function runShardSync(idx, cfg) {
      const {
        excludeAi, excludeR18, onlyR18, excludeR18G, onlyR18GWorks, splitR18G,
        minDayInt, maxDayInt, lockedTagIds, minCount, primaryTagId,
        tagVisibleMask, tagThirdAllowedMask, tagLockedMask
      } = cfg;
      const { N, U, M, workFlags, workDayInts, workBookmarks, workAuthorIds, workTagOffsets, flatTagIds } = idx;
      if (!syncScratch.coCounts || syncScratch.coCounts.length < U) {
        syncScratch.coCounts = new Int32Array(Math.max(256, U));
        syncScratch.touched = new Int32Array(Math.max(256, U));
      }
      if (!syncScratch.authorStamp || syncScratch.authorStamp.length < M) {
        syncScratch.authorStamp = new Int32Array(Math.max(64, M));
        syncScratch.stampEpoch = 1;
      }
      const { coCounts, touched, authorStamp } = syncScratch;

      const lockedLen = lockedTagIds ? lockedTagIds.length : 0;
      const activeWorks = new Int32Array(N);
      let activeCount = 0;
      for (let i = 0; i < N; i++) {
        const fl = workFlags[i];
        if (excludeAi && (fl & 1)) continue;
        if (excludeR18 && (fl & 2)) continue;
        if (excludeR18G && (fl & 4)) continue;
        if (onlyR18GWorks && !(fl & 4)) continue;
        if (onlyR18 && (!(fl & 2) || (splitR18G && (fl & 4)))) continue;
        if (minDayInt > 0 || maxDayInt > 0) {
          const di = workDayInts ? workDayInts[i] : 0;
          if (di > 0) {
            if (minDayInt > 0 && di < minDayInt) continue;
            if (maxDayInt > 0 && di > maxDayInt) continue;
          }
        }
        if (lockedLen > 0) {
          const s = workTagOffsets[i];
          const e = workTagOffsets[i + 1];
          let matched = 0;
          for (let li = 0; li < lockedLen; li++) {
            const reqId = lockedTagIds[li];
            let found = false;
            for (let p = s; p < e; p++) {
              if (flatTagIds[p] === reqId) { found = true; break; }
            }
            if (!found) break;
            matched++;
          }
          if (matched !== lockedLen) continue;
        }
        activeWorks[activeCount++] = i;
      }
      if (activeCount === 0 || U === 0) return [];

      const counts = new Int32Array(U);
      const bmkSum = new Float64Array(U);
      for (let ai = 0; ai < activeCount; ai++) {
        const wIdx = activeWorks[ai];
        const s = workTagOffsets[wIdx];
        const e = workTagOffsets[wIdx + 1];
        const bmk = workBookmarks[wIdx];
        for (let p = s; p < e; p++) {
          const u = flatTagIds[p];
          if (u === primaryTagId) continue;
          counts[u]++;
          bmkSum[u] += bmk;
        }
      }

      const survivingTags = [];
      let totalPostings = 0;
      for (let u = 0; u < U; u++) {
        const cnt = counts[u];
        if (cnt === 0 || u === primaryTagId) continue;
        if (!tagLockedMask[u] && cnt < minCount) continue;
        if (!tagVisibleMask[u]) continue;
        survivingTags.push(u);
        totalPostings += cnt;
      }
      const S = survivingTags.length;
      if (S === 0) return [];

      const tagToSlot = new Int32Array(U).fill(-1);
      const postOffsets = new Uint32Array(S + 1);
      let accOff = 0;
      for (let si = 0; si < S; si++) {
        const u = survivingTags[si];
        tagToSlot[u] = si;
        postOffsets[si] = accOff;
        accOff += counts[u];
      }
      postOffsets[S] = accOff;

      const postCursor = new Uint32Array(postOffsets);
      const postWorks = new Int32Array(totalPostings);
      for (let ai = 0; ai < activeCount; ai++) {
        const wIdx = activeWorks[ai];
        const s = workTagOffsets[wIdx];
        const e = workTagOffsets[wIdx + 1];
        for (let p = s; p < e; p++) {
          const slot = tagToSlot[flatTagIds[p]];
          if (slot >= 0) postWorks[postCursor[slot]++] = wIdx;
        }
      }

      const rows = new Array(S);
      for (let si = 0; si < S; si++) {
        const u = survivingTags[si];
        const pStart = postOffsets[si];
        const pEnd = postOffsets[si + 1];
        const cnt = counts[u];
        let uniqueArtists = 0;
        let touchedLen = 0;

        syncScratch.stampEpoch++;
        if (syncScratch.stampEpoch >= 0x7ffffff0) {
          authorStamp.fill(0);
          syncScratch.stampEpoch = 1;
        }
        const curStamp = syncScratch.stampEpoch;

        for (let pi = pStart; pi < pEnd; pi++) {
          const wIdx = postWorks[pi];
          const aid = workAuthorIds[wIdx];
          if (aid >= 0 && authorStamp[aid] !== curStamp) {
            authorStamp[aid] = curStamp;
            uniqueArtists++;
          }
          const ws = workTagOffsets[wIdx];
          const we = workTagOffsets[wIdx + 1];
          for (let p = ws; p < we; p++) {
            const v = flatTagIds[p];
            if (v === u || v === primaryTagId || !tagThirdAllowedMask[v]) continue;
            if (coCounts[v] === 0) touched[touchedLen++] = v;
            coCounts[v]++;
          }
        }

        let id0 = -1, c0 = 0, id1 = -1, c1 = 0, id2 = -1, c2 = 0, id3 = -1, c3 = 0;
        for (let ti = 0; ti < touchedLen; ti++) {
          const v = touched[ti];
          const c = coCounts[v];
          coCounts[v] = 0;
          if (c > c3) {
            if (c > c0) { id3 = id2; c3 = c2; id2 = id1; c2 = c1; id1 = id0; c1 = c0; id0 = v; c0 = c; }
            else if (c > c1) { id3 = id2; c3 = c2; id2 = id1; c2 = c1; id1 = v; c1 = c; }
            else if (c > c2) { id3 = id2; c3 = c2; id2 = v; c2 = c; }
            else { id3 = v; c3 = c; }
          }
        }

        const tIds = [];
        const tCnts = [];
        if (id0 >= 0) { tIds.push(id0); tCnts.push(c0); }
        if (id1 >= 0) { tIds.push(id1); tCnts.push(c1); }
        if (id2 >= 0) { tIds.push(id2); tCnts.push(c2); }
        if (id3 >= 0) { tIds.push(id3); tCnts.push(c3); }

        rows[si] = { tagId: u, count: cnt, uniqueArtists, bookmarkSum: bmkSum[u], tIds, tCnts };
      }
      return rows;
    }

    let workers = null;
    let workerInitFailed = false;
    let syncedDatasetVersion = 0;
    let nextDatasetVersion = 1;
    let pendingResolvers = new Map();

    const targetWorkers = (() => {
      try {
        if (typeof Worker !== 'function' || typeof Blob !== 'function') return 0;
        const hc = Number(navigator.hardwareConcurrency || 4);
        return Math.min(8, Math.max(2, hc >= 4 ? hc - 1 : 2));
      } catch (_) {
        return 0;
      }
    })();

    function ensureWorkers() {
      if (workerInitFailed || targetWorkers < 2) return null;
      if (workers) return workers;
      try {
        const blob = new Blob([WORKER_SCRIPT], { type: 'application/javascript' });
        const url = URL.createObjectURL(blob);
        const list = [];
        for (let i = 0; i < targetWorkers; i++) {
          const w = new Worker(url);
          w.onmessage = (e) => {
            const msg = e.data;
            if (msg && msg.type === 'result') {
              const entry = pendingResolvers.get(msg.seq);
              if (entry) {
                entry.shards[i] = msg.rows;
                entry.done++;
                if (entry.done === entry.total) {
                  pendingResolvers.delete(msg.seq);
                  entry.resolve(entry.shards);
                }
              }
            }
          };
          w.onerror = () => {
            workerInitFailed = true;
            for (const [, entry] of pendingResolvers) {
              entry.reject(new Error('Worker runtime error'));
            }
            pendingResolvers.clear();
            try { list.forEach((wk) => wk.terminate()); } catch (_) {}
            workers = null;
          };
          list.push(w);
        }
        URL.revokeObjectURL(url);
        workers = list;
        return workers;
      } catch (_) {
        workerInitFailed = true;
        return null;
      }
    }

    function buildIndex(ds, normPrimary) {
      const allWorks = ds.artworks || [];
      const N = allWorks.length;
      const sig = `${N}|${normPrimary}|${allWorks[0]?.id || ''}|${allWorks[N - 1]?.id || ''}`;
      if (ds._coIdx && ds._coIdx.sig === sig) {
        return ds._coIdx;
      }

      const tagToId = new Map();
      const tagTable = [];
      const authorToId = new Map();
      let authorCount = 0;

      const workFlags = new Uint8Array(N);
      const workDayInts = new Int32Array(N);
      const workBookmarks = new Float64Array(N);
      const workAuthorIds = new Int32Array(N);
      const workTagOffsets = new Uint32Array(N + 1);
      const flatTmp = [];
      const seenStamp = [];
      let workEpoch = 0;

      for (let i = 0; i < N; i++) {
        const w = allWorks[i];
        workTagOffsets[i] = flatTmp.length;
        if (!w) {
          workAuthorIds[i] = -1;
          continue;
        }
        let fl = 0;
        if (w.isAi) fl |= 1;
        const xr = Number(w.xRestrict || 0);
        let isR18 = xr > 0;
        let isR18G = xr === 2;
        workDayInts[i] = parseYmdInt(String(w.createDate || ''));
        workBookmarks[i] = Number(w.bookmarkCount ?? w.totalBookmarks ?? 0) || 0;

        if (w.userId) {
          const uid = String(w.userId);
          let aid = authorToId.get(uid);
          if (aid === undefined) {
            aid = authorCount++;
            authorToId.set(uid, aid);
          }
          workAuthorIds[i] = aid;
        } else {
          workAuthorIds[i] = -1;
        }

        const tags = w.tags;
        let sawCoreGuro = false;
        if (Array.isArray(tags) && tags.length > 0) {
          workEpoch++;
          for (let ti = 0; ti < tags.length; ti++) {
            const raw = tags[ti];
            if (!raw) continue;
            if (!isR18 && isR18TagName(raw)) isR18 = true;
            if (!isR18G && isR18GTagName(raw)) isR18G = true;
            if (!sawCoreGuro && CORE_WORK_GURO_RE.test(String(raw).trim())) sawCoreGuro = true;
            let tid = tagToId.get(raw);
            if (tid === undefined) {
              tid = tagTable.length;
              tagToId.set(raw, tid);
              tagTable.push(raw);
              seenStamp.push(0);
            }
            if (seenStamp[tid] !== workEpoch) {
              seenStamp[tid] = workEpoch;
              flatTmp.push(tid);
            }
          }
        }
        if (!isR18G && isR18 && xr !== 1 && sawCoreGuro) isR18G = true;
        if (isR18G) isR18 = true;
        if (isR18) fl |= 2;
        if (isR18G) fl |= 4;
        workFlags[i] = fl;
      }
      workTagOffsets[N] = flatTmp.length;

      // Locate primaryTagId (case-insensitive exact match to normPrimary)
      const primaryIds = new Set();
      let primaryTagId = -1;
      if (normPrimary) {
        for (let u = 0; u < tagTable.length; u++) {
          if (tagTable[u].toLowerCase() === normPrimary) {
            primaryIds.add(u);
            if (primaryTagId < 0) primaryTagId = u;
          }
        }
        // Normalize multiple case variants of primaryTag to the single primaryTagId in flatTmp
        if (primaryIds.size > 1) {
          for (let k = 0; k < flatTmp.length; k++) {
            if (primaryIds.has(flatTmp[k])) flatTmp[k] = primaryTagId;
          }
        }
      }

      const flatTagIds = Int32Array.from(flatTmp);
      const U = tagTable.length;
      const tagPoolTotal = new Int32Array(U);
      const tagPoolR18 = new Int32Array(U);
      const tagPoolR18G = new Int32Array(U);
      let poolR18Works = 0;
      let poolR18GWorks = 0;
      for (let i = 0; i < N; i++) {
        const isW18 = (workFlags[i] & 2) !== 0;
        const isW18G = (workFlags[i] & 4) !== 0;
        if (isW18) poolR18Works++;
        if (isW18G) poolR18GWorks++;
        const s = workTagOffsets[i];
        const e = workTagOffsets[i + 1];
        for (let p = s; p < e; p++) {
          const tid = flatTagIds[p];
          tagPoolTotal[tid]++;
          if (isW18) tagPoolR18[tid]++;
          if (isW18G) tagPoolR18G[tid]++;
        }
      }

      const idx = {
        version: nextDatasetVersion++,
        sig,
        N,
        U,
        M: authorCount,
        tagToId,
        tagTable,
        primaryTagId,
        poolR18Works,
        poolR18GWorks,
        tagPoolTotal,
        tagPoolR18,
        tagPoolR18G,
        workFlags,
        workDayInts,
        workBookmarks,
        workAuthorIds,
        workTagOffsets,
        flatTagIds
      };
      ds._coIdx = idx;
      return idx;
    }

    // Exact O(N * k) pair matrix strictly for top K (<= 40) graph nodes (0.5-2ms on 50k works, 100% exact!)
    function computeExactPairMatrix(idx, activeWorkIndices, topTagStrings) {
      const pairMap = new Map();
      const K = topTagStrings ? topTagStrings.length : 0;
      if (!idx || K < 2 || !activeWorkIndices || activeWorkIndices.length === 0) return pairMap;
      const slotByTagId = new Int16Array(idx.U).fill(-1);
      const slotTags = [];
      for (let i = 0; i < K; i++) {
        const t = topTagStrings[i];
        const tid = idx.tagToId.get(t);
        if (tid !== undefined && tid !== idx.primaryTagId && slotByTagId[tid] < 0) {
          slotByTagId[tid] = slotTags.length;
          slotTags.push(t);
        }
      }
      const S = slotTags.length;
      if (S < 2) return pairMap;
      const mat = new Int32Array(S * S);
      const present = new Int16Array(S);
      const { workTagOffsets, flatTagIds } = idx;
      for (let ai = 0; ai < activeWorkIndices.length; ai++) {
        const wIdx = activeWorkIndices[ai];
        const ws = workTagOffsets[wIdx];
        const we = workTagOffsets[wIdx + 1];
        let pLen = 0;
        for (let p = ws; p < we; p++) {
          const sl = slotByTagId[flatTagIds[p]];
          if (sl >= 0) present[pLen++] = sl;
        }
        for (let a = 0; a < pLen; a++) {
          const sa = present[a];
          for (let b = a + 1; b < pLen; b++) {
            const sb = present[b];
            if (sa < sb) mat[sa * S + sb]++;
            else mat[sb * S + sa]++;
          }
        }
      }
      for (let a = 0; a < S; a++) {
        const tA = slotTags[a];
        for (let b = a + 1; b < S; b++) {
          const c = mat[a * S + b];
          if (c > 0) {
            const tB = slotTags[b];
            const pk = tA < tB ? `${tA}|||${tB}` : `${tB}|||${tA}`;
            pairMap.set(pk, c);
          }
        }
      }
      return pairMap;
    }

    async function computeShards(idx, cfg, seq) {
      // Threshold: use multi-core Worker pool for >= 1500 works (instant <2ms sync for tiny datasets)
      const usePool = idx.N >= 1500 ? ensureWorkers() : null;
      if (!usePool) {
        return { rows: runShardSync(idx, cfg), workersUsed: 1 };
      }

      // Broadcast flat TypedArray buffers to workers ONCE per dataset version
      if (syncedDatasetVersion !== idx.version) {
        syncedDatasetVersion = idx.version;
        const payload = {
          type: 'setDataset',
          version: idx.version,
          N: idx.N,
          U: idx.U,
          M: idx.M,
          workFlags: idx.workFlags,
          workDayInts: idx.workDayInts,
          workBookmarks: idx.workBookmarks,
          workAuthorIds: idx.workAuthorIds,
          workTagOffsets: idx.workTagOffsets,
          flatTagIds: idx.flatTagIds
        };
        for (let i = 0; i < usePool.length; i++) {
          usePool[i].postMessage(payload);
        }
      }

      try {
        const W = usePool.length;
        const shards = await new Promise((resolve, reject) => {
          pendingResolvers.set(seq, { shards: new Array(W), done: 0, total: W, resolve, reject });
          for (let i = 0; i < W; i++) {
            usePool[i].postMessage({
              type: 'compute',
              seq,
              workerIdx: i,
              workerTotal: W,
              excludeAi: cfg.excludeAi,
              excludeR18: cfg.excludeR18,
              onlyR18: cfg.onlyR18,
              excludeR18G: Boolean(cfg.excludeR18G),
              onlyR18GWorks: Boolean(cfg.onlyR18GWorks),
              splitR18G: Boolean(cfg.splitR18G),
              minDayInt: cfg.minDayInt || 0,
              maxDayInt: cfg.maxDayInt || 0,
              lockedTagIds: cfg.lockedTagIds,
              minCount: cfg.minCount,
              primaryTagId: cfg.primaryTagId,
              tagVisibleMask: cfg.tagVisibleMask,
              tagThirdAllowedMask: cfg.tagThirdAllowedMask,
              tagLockedMask: cfg.tagLockedMask
            });
          }
        });
        const merged = [];
        for (let i = 0; i < shards.length; i++) {
          const part = shards[i];
          if (part && part.length) {
            for (let j = 0; j < part.length; j++) merged.push(part[j]);
          }
        }
        return { rows: merged, workersUsed: W };
      } catch (_) {
        return { rows: runShardSync(idx, cfg), workersUsed: 1 };
      }
    }

    return { buildIndex, computeShards, computeExactPairMatrix, parseYmdInt, getWorkerCount: () => targetWorkers };
  })();

  let _computeSeq = 0;

  function syncR18GTabVisibility() {
    const excludeR18Works = Boolean($('excludeR18WorksCheck')?.checked);
    const splitR18G = Boolean($('splitR18GCheck')?.checked);
    const excludeR18G = Boolean($('excludeR18GCheck')?.checked);
    const onlyR18GWorks = Boolean($('onlyR18GWorksCheck')?.checked) && !excludeR18Works && !excludeR18G;
    const onlyR18GTags = Boolean($('onlyR18GTagsCheck')?.checked) && !excludeR18G;
    const showR18GTab = splitR18G || onlyR18GTags || onlyR18GWorks;
    if ($('catTabR18GXp')) {
      $('catTabR18GXp').classList.toggle('hidden', !showR18GTab);
    }
    if (!showR18GTab && state.activeCategoryScope === 'r18g_xp') {
      state.activeCategoryScope = 'r18_xp';
      document.querySelectorAll('#categoryScopeTabs .cat-tab').forEach((b) => {
        b.classList.toggle('active', b.dataset.catScope === state.activeCategoryScope);
      });
    }
    return showR18GTab;
  }

  // Pending queries must not change the filters on the displayed results.
  function resetDatasetView() {
    state.lockedSubTags.clear();
    state.tableDisplayLimit = 160;
    state.galleryPage = 1;
  }

  function recomputeAndRender() {
    syncR18GTabVisibility();
    if (!state.rawDataset) return;

    const seq = ++_computeSeq;
    const t0 = performance.now();
    const ds = state.rawDataset;
    const allWorks = ds.artworks || [];
    const primaryTag = ds.primaryTag || ds.meta?.queryTag || '';
    const normPrimary = primaryTag.toLowerCase();

    const excludeAiWorks = $('excludeAiWorksCheck').checked;
    const hideBookmarkTags = $('hideBookmarkTagCheck').checked;
    const hideAiTags = $('hideAiTagCheck').checked;
    const excludeR18Works = Boolean($('excludeR18WorksCheck')?.checked);
    const splitR18G = Boolean($('splitR18GCheck')?.checked);
    const excludeR18G = Boolean($('excludeR18GCheck')?.checked);
    const onlyR18GWorks = Boolean($('onlyR18GWorksCheck')?.checked) && !excludeR18Works && !excludeR18G;
    const onlyR18Works = Boolean($('onlyR18WorksCheck')?.checked) && !excludeR18Works && !onlyR18GWorks;
    const onlyR18GTags = Boolean($('onlyR18GTagsCheck')?.checked) && !excludeR18G;
    const onlyR18Tags = Boolean($('onlyR18TagsCheck')?.checked);
    const hideR18Tags = Boolean($('hideR18TagCheck')?.checked);
    const hideMetaTags = $('hideMetaTagCheck').checked;

    const showR18GTab = splitR18G || onlyR18GTags || onlyR18GWorks;
    if ($('catTabR18GXp')) {
      $('catTabR18GXp').classList.toggle('hidden', !showR18GTab);
    }
    if (!showR18GTab && state.activeCategoryScope === 'r18g_xp') {
      state.activeCategoryScope = 'r18_xp';
      document.querySelectorAll('#categoryScopeTabs .cat-tab').forEach((b) => {
        b.classList.toggle('active', b.dataset.catScope === state.activeCategoryScope);
      });
    }

    const rawViewStart = String($('viewStartDateInput')?.value || '').trim();
    const rawViewEnd = String($('viewEndDateInput')?.value || '').trim();
    let minDayInt = CoOccurrenceEngine.parseYmdInt(rawViewStart);
    let maxDayInt = CoOccurrenceEngine.parseYmdInt(rawViewEnd);
    if (minDayInt > 0 && maxDayInt > 0 && minDayInt > maxDayInt) {
      const tmp = minDayInt;
      minDayInt = maxDayInt;
      maxDayInt = tmp;
    }
    if ($('clearViewDateBtn')) {
      $('clearViewDateBtn').classList.toggle('hidden', !rawViewStart && !rawViewEnd);
    }
    const minCount = Math.max(1, parseInt($('minCountInput').value, 10) || 1);
    const sortMode = $('tableSortSelect').value;
    const activeScope = state.activeCategoryScope;
    const isR18TagName = (t) => /^r-?18g?$/i.test(String(t || '').trim());

    // Build / reuse flat integer index (0ms on checkbox/tab/sort changes!)
    const idx = CoOccurrenceEngine.buildIndex(ds, normPrimary);
    const { N, U, tagTable, tagToId, primaryTagId, poolR18Works, poolR18GWorks, tagPoolTotal, tagPoolR18, tagPoolR18G, workFlags, workDayInts, workTagOffsets, flatTagIds } = idx;
    const poolR18Ratio = N > 0 ? poolR18Works / N : 0;
    const poolR18GRatio = N > 0 ? (poolR18GWorks || 0) / N : 0;

    // Resolve lockedSubTags -> lockedTagIds & filter activeWorks synchronously so Gallery/Inspector are immediately current
    const lockedIdsArr = [];
    let missingLockedTag = false;
    for (const reqTag of state.lockedSubTags) {
      const tid = tagToId.get(reqTag);
      if (tid === undefined) {
        missingLockedTag = true;
        break;
      }
      lockedIdsArr.push(tid);
    }
    const lockedTagIds = Int32Array.from(lockedIdsArr);
    const activeWorks = [];
    const activeWorkIndices = [];

    if (!missingLockedTag) {
      const lockedLen = lockedTagIds.length;
      for (let i = 0; i < N; i++) {
        const fl = workFlags[i];
        if (excludeAiWorks && (fl & 1)) continue;
        if (excludeR18Works && (fl & 2)) continue;
        if (excludeR18G && (fl & 4)) continue;
        if (onlyR18GWorks && !(fl & 4)) continue;
        if (onlyR18Works && (!(fl & 2) || (splitR18G && (fl & 4)))) continue;
        if (minDayInt > 0 || maxDayInt > 0) {
          const di = workDayInts ? workDayInts[i] : 0;
          if (di > 0) {
            if (minDayInt > 0 && di < minDayInt) continue;
            if (maxDayInt > 0 && di > maxDayInt) continue;
          }
        }
        if (lockedLen > 0) {
          const s = workTagOffsets[i];
          const e = workTagOffsets[i + 1];
          let matched = 0;
          for (let li = 0; li < lockedLen; li++) {
            const reqId = lockedTagIds[li];
            let found = false;
            for (let p = s; p < e; p++) {
              if (flatTagIds[p] === reqId) { found = true; break; }
            }
            if (!found) break;
            matched++;
          }
          if (matched !== lockedLen) continue;
        }
        activeWorks.push(allWorks[i]);
        activeWorkIndices.push(i);
      }
    }

    state.filteredArtworks = activeWorks;
    const totalWorks = activeWorks.length;

    // Precompute tag classifications & visibility masks ONCE per unique tag (U instead of N*k^2!)
    const transLookup = ds.translations || ds.tagTranslations || {};
    const tagCats = new Array(U);
    const tagTrans = new Array(U);
    const tagIsR18Entry = new Uint8Array(U);
    const tagIsR18GEntry = new Uint8Array(U);
    const tagVisibleMask = new Uint8Array(U);
    const tagThirdAllowedMask = new Uint8Array(U);
    const tagLockedMask = new Uint8Array(U);

    for (let u = 0; u < U; u++) {
      const tag = tagTable[u];
      const tr = transLookup[tag] || state.pixivTransCache[tag] || '';
      tagTrans[u] = tr;
      const cat = classifyTagClient(tag, tr);
      tagCats[u] = cat;
      const dbEntry = state.danbooruCache[tag] || (ds.danbooruMap && ds.danbooruMap[tag]) || null;
      const trOrAlias = tr || (dbEntry && dbEntry.zhAlias) || '';
      const dbName = dbEntry ? dbEntry.danbooruTag : '';
      const isGuroEnt = isR18GEntryTag(
        tag,
        trOrAlias,
        dbName,
        cat,
        tagPoolR18G ? tagPoolR18G[u] : 0,
        tagPoolTotal[u],
        poolR18GRatio,
        hideR18Tags
      );
      const rawR18Ent = isGuroEnt || isR18EntryTag(
        tag,
        trOrAlias,
        dbName,
        cat,
        tagPoolR18[u],
        tagPoolTotal[u],
        poolR18Ratio,
        hideR18Tags
      );
      const isR18Ent = splitR18G ? (rawR18Ent && !isGuroEnt) : rawR18Ent;
      if (isR18Ent) tagIsR18Entry[u] = 1;
      if (isGuroEnt) tagIsR18GEntry[u] = 1;
      const isLocked = state.lockedSubTags.has(tag);
      if (isLocked) tagLockedMask[u] = 1;

      let vis = 1;
      if (!isLocked) {
        if (hideBookmarkTags && cat === 'bookmark_milestone') vis = 0;
        else if (hideAiTags && cat === 'ai_meta') vis = 0;
        else if (hideR18Tags && isR18TagName(tag)) vis = 0;
        else if (hideMetaTags && (cat === 'meta_general' || cat === 'ai_meta')) vis = 0;
        else if (excludeR18G && isGuroEnt) vis = 0;
        else if (onlyR18GTags && !isGuroEnt) vis = 0;
        else if (onlyR18Tags && !isR18Ent) vis = 0;
      }
      tagVisibleMask[u] = vis;

      let thirdOk = 1;
      if (isLocked) thirdOk = 0;
      else if (hideBookmarkTags && cat === 'bookmark_milestone') thirdOk = 0;
      else if (hideAiTags && cat === 'ai_meta') thirdOk = 0;
      else if (hideR18Tags && isR18TagName(tag)) thirdOk = 0;
      else if (excludeR18G && isGuroEnt) thirdOk = 0;
      else if ((onlyR18GTags || activeScope === 'r18g_xp') && !isGuroEnt) thirdOk = 0;
      else if ((onlyR18Tags || activeScope === 'r18_xp') && !isR18Ent) thirdOk = 0;
      tagThirdAllowedMask[u] = thirdOk;
    }

    const applyComputedRows = (rawRows, workersUsed) => {
      if (seq !== _computeSeq) return; // Discard superseded run cleanly!

      const categoryCounts = {
        all: 0,
        character: 0,
        attribute_xp: 0,
        r18_xp: 0,
        r18g_xp: 0,
        series_ip: 0,
        meta_general: 0,
        bookmark_milestone: 0
      };

      const fullList = new Array(rawRows.length);
      for (let i = 0; i < rawRows.length; i++) {
        const r = rawRows[i];
        const u = r.tagId;
        const tag = tagTable[u];
        const cat = tagCats[u];
        const isLocked = tagLockedMask[u] === 1;
        const isR18Ent = tagIsR18Entry[u] === 1;
        const isR18GEnt = tagIsR18GEntry[u] === 1;
        const dbInfo = state.danbooruCache[tag] || (ds.danbooruMap && ds.danbooruMap[tag]) || null;
        const thirdTags = new Array(r.tIds.length);
        for (let k = 0; k < r.tIds.length; k++) {
          thirdTags[k] = { tag: tagTable[r.tIds[k]], count: r.tCnts[k] };
        }

        fullList[i] = {
          tag,
          translation: tagTrans[u] || (dbInfo && dbInfo.danbooruTag ? dbInfo.danbooruTag.replace(/_/g, ' ') : ''),
          danbooruTag: dbInfo ? dbInfo.danbooruTag : null,
          category: cat,
          isR18Entry: isR18Ent,
          isR18GEntry: isR18GEnt,
          isPinnedLocked: isLocked,
          count: r.count,
          percentage: totalWorks > 0 ? Number(((r.count / totalWorks) * 100).toFixed(1)) : 0,
          uniqueArtists: r.uniqueArtists,
          avgBookmarks: r.count > 0 ? Math.round(r.bookmarkSum / r.count) : 0,
          thirdTags,
          _tid: u
        };

        categoryCounts.all++;
        if (isR18Ent) categoryCounts.r18_xp++;
        if (isR18GEnt) categoryCounts.r18g_xp++;
        if (categoryCounts[cat] !== undefined) categoryCounts[cat]++;
        else if (cat === 'ai_meta') categoryCounts.meta_general++;
      }

      // Preserve exact original tagId insertion order before final sort for deterministic tie-breaking
      fullList.sort((a, b) => a._tid - b._tid);
      for (let i = 0; i < fullList.length; i++) delete fullList[i]._tid;

      $('catCountAll').textContent = categoryCounts.all;
      $('catCountCharacter').textContent = categoryCounts.character;
      $('catCountAttribute').textContent = categoryCounts.attribute_xp;
      if ($('catCountR18Xp')) $('catCountR18Xp').textContent = categoryCounts.r18_xp;
      if ($('catCountR18GXp')) $('catCountR18GXp').textContent = categoryCounts.r18g_xp;
      $('catCountSeries').textContent = categoryCounts.series_ip;
      $('catCountMeta').textContent = categoryCounts.meta_general;
      $('catCountBookmark').textContent = categoryCounts.bookmark_milestone;

      let scopedList = fullList;
      if (activeScope !== 'all') {
        scopedList = fullList.filter((r) => {
          if (r.isPinnedLocked) return true;
          if (activeScope === 'r18_xp') {
            return Boolean(r.isR18Entry);
          }
          if (activeScope === 'r18g_xp') {
            return Boolean(r.isR18GEntry);
          }
          if (activeScope === 'meta_general') {
            return r.category === 'meta_general' || r.category === 'ai_meta';
          }
          return r.category === activeScope;
        });
      }

      scopedList.sort((a, b) => {
        if (a.isPinnedLocked !== b.isPinnedLocked) return a.isPinnedLocked ? -1 : 1;
        if (sortMode === 'count_asc') return a.count - b.count;
        if (sortMode === 'artists_desc') return b.uniqueArtists - a.uniqueArtists || b.count - a.count;
        if (sortMode === 'avg_bmk_desc') return b.avgBookmarks - a.avgBookmarks || b.count - a.count;
        return b.count - a.count || b.uniqueArtists - a.uniqueArtists;
      });

      state.computedCoTags = scopedList;
      // Compute exact pair matrix for the top 40 nodes of the active scope (<1.5ms even on 50k works!)
      state.pairMatrix = CoOccurrenceEngine.computeExactPairMatrix(
        idx,
        activeWorkIndices,
        scopedList.slice(0, 40).map((r) => r.tag)
      );

      const elapsedMs = Math.max(1, Math.round(performance.now() - t0));
      state.lastComputePerf = { works: totalWorks, workersUsed, elapsedMs };
      const ind = $('engineSourceIndicator');
      if (ind && ind.textContent) {
        const baseText = ind.textContent.replace(/\s*·\s*\d+核\s*\d+ms$/, '');
        ind.textContent = workersUsed > 1
          ? `${baseText} · ${workersUsed}核 ${elapsedMs}ms`
          : baseText;
      }

      renderSubFiltersBar();
      renderTelemetry(activeWorks, fullList, scopedList);
      renderBarChart(scopedList);
      renderTable(scopedList);
      if (!$('artworksView').classList.contains('hidden')) {
        renderGallery();
      }
      if (!$('networkView').classList.contains('hidden')) {
        renderNetworkGraph();
      }
    };

    if (totalWorks === 0 || missingLockedTag) {
      applyComputedRows([], 1);
      return;
    }

    const cfg = {
      excludeAi: excludeAiWorks,
      excludeR18: excludeR18Works,
      onlyR18: onlyR18Works,
      excludeR18G,
      onlyR18GWorks,
      splitR18G,
      minDayInt,
      maxDayInt,
      lockedTagIds,
      minCount,
      primaryTagId,
      tagVisibleMask,
      tagThirdAllowedMask,
      tagLockedMask
    };

    CoOccurrenceEngine.computeShards(idx, cfg, seq).then(({ rows, workersUsed }) => {
      applyComputedRows(rows, workersUsed);
    });
  }

  // =========================================================================
  // 5. RENDERING: STICKY BAR, TELEMETRY, TABLE, BAR CHART, GALLERY
  // =========================================================================
  function renderSubFiltersBar() {
    const bar = $('activeSubFiltersBar');
    const list = $('subFiltersList');
    if (state.lockedSubTags.size === 0) {
      bar.classList.add('hidden');
      list.innerHTML = '';
      return;
    }

    bar.classList.remove('hidden');
    const primary = state.rawDataset ? (state.rawDataset.primaryTag || state.rawDataset.meta?.queryTag || '') : '';
    const chips = [
      `<span class="subfilter-chip subfilter-chip--anchor">主: ${escapeHtml(primary)}</span>`
    ];
    for (const t of state.lockedSubTags) {
      chips.push(`
        <span class="subfilter-chip" data-unlock-tag="${escapeHtml(t)}" title="点击取消此必含筛选">
          + ${escapeHtml(t)} <button type="button">×</button>
        </span>
      `);
    }
    list.innerHTML = chips.join('');

    list.querySelectorAll('[data-unlock-tag]').forEach((el) => {
      el.addEventListener('click', () => {
        state.lockedSubTags.delete(el.dataset.unlockTag);
        showToast(`已取消必含筛选: [${el.dataset.unlockTag}]`);
        recomputeAndRender();
      });
    });
  }

  function renderTelemetry(activeWorks, fullList, scopedList) {
    const ds = state.rawDataset;
    if (!ds) return;

    const primaryTag = ds.primaryTag || ds.meta?.queryTag || '';
    const srcMeta = SOURCE_META[ds.source || state.source] || SOURCE_META.pixiv;
    const totalMatches = Number(ds.pixivTotal ?? ds.meta?.totalMatches ?? 0);
    const pagesScanned = ds.pagesScanned ?? ds.meta?.pagesFetched ?? 1;

    const lockedArr = Array.from(state.lockedSubTags);
    const titleStr = lockedArr.length > 0 ? `${primaryTag} + ${lockedArr.join('+')}` : primaryTag;
    $('statPrimaryTag').textContent = `[${srcMeta.label}] ${titleStr}`;
    const bd = ds.totalBreakdown || null;
    if (totalMatches > 0) {
      if (bd && bd.includesR18) {
        const parts = [`含R-18/AI ${totalMatches.toLocaleString()}`];
        if (bd.totalSafe > 0 && bd.totalSafe < totalMatches) parts.push(`全年龄 ${bd.totalSafe.toLocaleString()}`);
        if (bd.totalHuman > 0 && bd.totalHuman < totalMatches) parts.push(`纯手绘 ${bd.totalHuman.toLocaleString()}`);
        $('statTotalMatched').textContent = `(${parts.join(' · ')})`;
      } else if (bd && bd.isSafeBaselineOnly) {
        const humanPart = bd.totalHuman > 0 && bd.totalHuman < totalMatches ? `·纯手绘 ${bd.totalHuman.toLocaleString()}` : '';
        $('statTotalMatched').textContent = `(全年龄基准 ${totalMatches.toLocaleString()}${humanPart} · 含R-18更高)`;
      } else {
        $('statTotalMatched').textContent = `(全站 ${totalMatches.toLocaleString()})`;
      }
    } else if (ds.hasMore) {
      $('statTotalMatched').textContent = `(全站 ${activeWorks.length.toLocaleString()}+ 续翻中)`;
    } else {
      $('statTotalMatched').textContent = `(已采 ${activeWorks.length.toLocaleString()})`;
    }

    const uniqueArtists = new Set(activeWorks.map((w) => w.userId).filter(Boolean)).size;
    $('statSampledCount').textContent = `${activeWorks.length.toLocaleString()} 作`;
    $('statUniqueArtists').textContent = `(${uniqueArtists}画师/${pagesScanned}页)`;

    const totalTagsInWorks = activeWorks.reduce((acc, w) => acc + (w.tags ? w.tags.length : 0), 0);
    const avgTags = activeWorks.length > 0 ? (totalTagsInWorks / activeWorks.length).toFixed(1) : '0.0';
    $('statUniqueCoTags').textContent = `${fullList.length} 个`;
    $('statAvgTagsPerWork').textContent = `(可见${scopedList.length}·均${avgTags})`;

    const topUnlocked = scopedList.find((r) => !r.isPinnedLocked) || scopedList[0];
    if (topUnlocked) {
      const tr = topUnlocked.translation ? ` (${topUnlocked.translation})` : '';
      $('statTopCoTag').textContent = `${topUnlocked.tag}${tr}`;
      $('statTopCoRate').textContent = `${topUnlocked.count}次 (${topUnlocked.percentage}%)`;
    } else {
      $('statTopCoTag').textContent = '—';
      $('statTopCoRate').textContent = '—';
    }

    const allPool = ds.artworks || [];
    const poolAiCount = allPool.filter((w) => w.isAi).length;
    const excludeAi = $('excludeAiWorksCheck')?.checked;
    const aiWorksCount = activeWorks.filter((w) => w.isAi).length;
    const origCount = activeWorks.length - aiWorksCount;
    const origRate = activeWorks.length > 0 ? ((origCount / activeWorks.length) * 100).toFixed(1) : '100.0';
    $('statOriginalRate').textContent = `${origRate}%`;
    $('statAiBreakdown').textContent = excludeAi && poolAiCount > 0
      ? `(已剔AI ${poolAiCount})`
      : `(AI ${aiWorksCount})`;

    const isR18Work = (w) => Number(w.xRestrict || 0) > 0 || (Array.isArray(w.tags) && w.tags.some((t) => /^r-?18g?$/i.test(String(t))));
    const excludeR18 = Boolean($('excludeR18WorksCheck')?.checked);
    const onlyR18 = Boolean($('onlyR18WorksCheck')?.checked) && !excludeR18;
    const poolR18Count = allPool.filter(isR18Work).length;
    const r18WorksCount = activeWorks.filter(isR18Work).length;
    const r18Pct = activeWorks.length > 0 ? ((r18WorksCount / activeWorks.length) * 100).toFixed(1) : '0.0';
    const humanPool = activeWorks.filter((w) => !w.isAi);
    const humanR18Count = humanPool.filter(isR18Work).length;
    const humanR18Pct = humanPool.length > 0 ? ((humanR18Count / humanPool.length) * 100).toFixed(1) : '0.0';
    if ($('statR18Rate')) $('statR18Rate').textContent = `${r18Pct}% (${r18WorksCount}作)`;
    if ($('statR18HumanSub')) {
      $('statR18HumanSub').textContent = excludeR18 && poolR18Count > 0
        ? `(已剔R-18 ${poolR18Count})`
        : onlyR18 && allPool.length > r18WorksCount
        ? `(仅看R-18 · 手绘${humanR18Pct}%)`
        : `手绘${humanR18Pct}%`;
    }

    let minDateStr = '';
    let maxDateStr = '';
    for (const w of activeWorks) {
      const ymd = String(w.createDate || '').slice(0, 10);
      if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) continue;
      if (!minDateStr || ymd < minDateStr) minDateStr = ymd;
      if (!maxDateStr || ymd > maxDateStr) maxDateStr = ymd;
    }
    if ($('statDateSpan')) {
      $('statDateSpan').textContent = minDateStr && maxDateStr
        ? (minDateStr === maxDateStr ? minDateStr : `${minDateStr} ~ ${maxDateStr}`)
        : '—';
    }

    $('galleryTotalBadge').textContent = activeWorks.length;
  }

  // A non-frequency sort can put the smallest count first.
  function maxTagCount(rows, skipLocked = false) {
    let max = 1;
    for (const row of rows) {
      if (!skipLocked || !row.isPinnedLocked) max = Math.max(max, row.count);
    }
    return max;
  }

  function renderBarChart(scopedList) {
    const container = $('barChartContainer');
    const catMeta = CATEGORY_META[state.activeCategoryScope] || CATEGORY_META.all;
    $('activeCategoryLabel').textContent = catMeta.label;

    const top18 = scopedList.filter((r) => !r.isPinnedLocked).slice(0, 18);
    if (top18.length === 0) {
      container.innerHTML = `<div class="empty-placeholder">当前分类下暂无满足条件的共现标签</div>`;
      return;
    }

    const maxCount = maxTagCount(top18);
    container.innerHTML = top18
      .map((item, idx) => {
        const rankNum = idx + 1;
        const rankClass = rankNum <= 3 ? `rank-${rankNum}` : '';
        const widthPct = Math.max(4, Math.round((item.count / maxCount) * 100));
        const cVar = (CATEGORY_META[item.category] || CATEGORY_META.all).colorVar;

        return `
          <div class="chart-bar-row" data-inspect-tag="${escapeHtml(item.tag)}" title="点击查看 [${escapeHtml(item.tag)}] 的作品详情">
            <span class="chart-rank ${rankClass}">${String(rankNum).padStart(2, '0')}</span>
            <div class="chart-tag-info">
              <span class="chart-tag-name">${escapeHtml(item.tag)}</span>
              ${item.translation ? `<span class="chart-tag-trans">${escapeHtml(item.translation)}</span>` : ''}
            </div>
            <div class="chart-track">
              <div class="chart-fill" style="width:${widthPct}%; background:var(${cVar});"></div>
            </div>
            <div class="chart-stat-val">
              ${item.count}次<small>${item.percentage}%</small>
            </div>
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('[data-inspect-tag]').forEach((row) => {
      row.addEventListener('click', () => openInspectorModal(row.dataset.inspectTag));
    });
  }

  // Compact Hepburn Kana -> Romaji converter for Japanese tags missing Pixiv/Danbooru translations
  const KANA_DIGRAPHS = {
    きゃ:'kya',きゅ:'kyu',きょ:'kyo',しゃ:'sha',しゅ:'shu',しょ:'sho',ちゃ:'cha',ちゅ:'chu',ちょ:'cho',
    にゃ:'nya',にゅ:'nyu',にょ:'nyo',ひゃ:'hya',ひゅ:'hyu',ひょ:'hyo',みゃ:'mya',みゅ:'myu',みょ:'myo',
    りゃ:'rya',りゅ:'ryu',りょ:'ryo',ぎゃ:'gya',ぎゅ:'gyu',ぎょ:'gyo',じゃ:'ja',じゅ:'ju',じょ:'jo',
    びゃ:'bya',びゅ:'byu',びょ:'byo',ぴゃ:'pya',ぴゅ:'pyu',ぴょ:'pyo',
    ふぁ:'fa',ふぃ:'fi',ふぇ:'fe',ふぉ:'fo',てぃ:'ti',でぃ:'di',うぃ:'wi',うぇ:'we',うぉ:'wo',
    ゔぁ:'va',ゔぃ:'vi',ゔぇ:'ve',ゔぉ:'vo',しぇ:'she',ちぇ:'che',じぇ:'je',つぁ:'tsa',つぇ:'tse',つぉ:'tso'
  };
  const KANA_SINGLE = {
    あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',
    さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',
    な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',
    ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',
    ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',ゐ:'wi',ゑ:'we',を:'wo',ん:'n',
    が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',
    だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',
    ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ゔ:'vu',
    ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o',ゃ:'ya',ゅ:'yu',ょ:'yo',ゎ:'wa'
  };
  function kanaToRomaji(raw) {
    const s = String(raw || '').trim();
    // Only transliterate pure Kana (+ punctuation/middle-dot/ASCII) so Kanji compounds aren't mangled
    if (!s || /[\u4E00-\u9FFF]/.test(s) || !/[\u3040-\u30FF]/.test(s)) return '';
    // Normalize Katakana -> Hiragana
    const hira = s.replace(/[\u30A1-\u30F6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
    let out = '';
    for (let i = 0; i < hira.length; i++) {
      const c = hira[i];
      if (c === 'っ') {
        const next2 = KANA_DIGRAPHS[hira.slice(i + 1, i + 3)] || KANA_SINGLE[hira[i + 1]] || '';
        if (next2) out += next2[0] === 'c' ? 't' : next2[0];
        continue;
      }
      if (c === 'ー') {
        const last = out[out.length - 1];
        if (last && 'aeiou'.includes(last)) out += last;
        continue;
      }
      if (c === '・' || c === '·' || c === '　') {
        out += ' ';
        continue;
      }
      const pair = hira.slice(i, i + 2);
      if (KANA_DIGRAPHS[pair]) {
        out += KANA_DIGRAPHS[pair];
        i++;
      } else if (KANA_SINGLE[c]) {
        out += KANA_SINGLE[c];
      } else {
        out += c;
      }
    }
    return out.replace(/\s+/g, ' ').trim();
  }

  // Phonetic Romaji normalizer so Hepburn / Kunrei / Pixiv CPS / Danbooru spellings all match cleanly
  // (e.g. `tamakiiroha` == `tamaki_iroha`, `magireco` == `magireko`, `kyuapi-su` == `kyuapiisu`)
  function normRomajiKey(raw) {
    return String(raw || '')
      .toLowerCase()
      .replace(/[\s_\-·・'’`"()（）\[\]]+/g, '')
      .replace(/l/g, 'r')
      .replace(/shi/g, 'si')
      .replace(/chi/g, 'ti')
      .replace(/tsu/g, 'tu')
      .replace(/fu/g, 'hu')
      .replace(/ji/g, 'zi')
      .replace(/sha/g, 'sya')
      .replace(/shu/g, 'syu')
      .replace(/sho/g, 'syo')
      .replace(/cha/g, 'tya')
      .replace(/chu/g, 'tyu')
      .replace(/cho/g, 'tyo')
      .replace(/ja/g, 'zya')
      .replace(/ju/g, 'zyu')
      .replace(/jo/g, 'zyo')
      .replace(/ca/g, 'ka')
      .replace(/co/g, 'ko')
      .replace(/cu/g, 'ku')
      .replace(/nn/g, 'n')
      .replace(/ou|oo|oh/g, 'o')
      .replace(/uu/g, 'u')
      .replace(/aa/g, 'a')
      .replace(/ee/g, 'e')
      .replace(/ii/g, 'i');
  }

  const _tableCpsCache = new Map();
  let _tableCpsTimer = null;

  function tableUsesPixiv() {
    return (state.rawDataset?.source || state.source || 'pixiv') === 'pixiv';
  }

  function scheduleTableCpsLookup(keyword) {
    const q = String(keyword || '').trim().toLowerCase();
    if (!q || q.length < 2) return;
    if (!tableUsesPixiv()) return;
    // Trigger Pixiv official /rpc/cps.php lookup for Romaji/English/Chinese keywords so Kanji tags
    // (e.g. `hadaka`->`裸`, `rakugaki`->`落書き`, `tamakiiroha`->`環いろは`, `megaha-to`->`目がハート`) match cleanly!
    const isAscii = /^[a-z0-9\s\-_'.]+$/i.test(q);
    const hasCjkNoKana = /[\u4E00-\u9FFF]/.test(q) && !/[\u3040-\u30FF]/.test(q);
    if (!isAscii && !hasCjkNoKana) return;
    if (_tableCpsCache.has(q)) return;
    if (_tableCpsTimer) clearTimeout(_tableCpsTimer);
    _tableCpsTimer = setTimeout(async () => {
      _tableCpsTimer = null;
      if (_tableCpsCache.has(q) || !tableUsesPixiv() ||
          ($('tableFilterInput')?.value || '').trim().toLowerCase() !== q) return;
      const hitSet = new Set();
      try {
        let cands = [];
        if (state.bridgeFetchAvailable && typeof window._pixezBridgeFetch === 'function') {
          const r = await window._pixezBridgeFetch(
            `https://www.pixiv.net/rpc/cps.php?keyword=${encodeURIComponent(q)}&lang=zh`,
            { timeout: 5000 }
          );
          if (Array.isArray(r?.json?.candidates)) cands = r.json.candidates;
        }
        if (!cands.length) {
          const r = await apiFetch(`/api/pixiv/autocomplete?source=pixiv&q=${encodeURIComponent(q)}`);
          if (r.ok) {
            const d = await r.json();
            cands = d.candidates || d.tags || [];
          }
        }
        for (const c of cands) {
          const tn = String(c?.tag_name || c?.name || '').trim();
          if (tn) hitSet.add(tn.toLowerCase());
        }
      } catch (_) {}
      _tableCpsCache.set(q, hitSet);
      if (hitSet.size > 0 && tableUsesPixiv() && ($('tableFilterInput')?.value || '').trim().toLowerCase() === q) {
        renderTable(state.computedCoTags);
      }
    }, 200);
  }

  function renderTable(scopedList) {
    const tbody = $('coTagTableBody');
    const keyword = $('tableFilterInput').value.trim().toLowerCase();

    // Stamp TRUE original rank BEFORE applying search filter so searched tags keep their real rank!
    let origRankSeq = 0;
    const rankedAll = scopedList.map((item) => ({
      item,
      origRank: item.isPinnedLocked ? 0 : ++origRankSeq
    }));

    if (keyword) scheduleTableCpsLookup(keyword);
    const normKw = keyword ? normRomajiKey(keyword) : '';
    const cpsHitSet = keyword && tableUsesPixiv() ? _tableCpsCache.get(keyword) : null;
    const filtered = rankedAll.filter(({ item }) => {
      if (item.isPinnedLocked) return true;
      if (keyword) {
        const tagLow = item.tag.toLowerCase();
        const trLow = (item.translation || '').toLowerCase();
        const dbLow = (item.danbooruTag || '').toLowerCase();
        if (tagLow.includes(keyword) || trLow.includes(keyword) || dbLow.includes(keyword)) return true;
        if (dbLow && dbLow.replace(/_/g, ' ').includes(keyword)) return true;
        if (cpsHitSet && cpsHitSet.has(tagLow)) return true;
        // ALWAYS compute Kana Romaji even when translation or danbooruTag exists!
        const rom = kanaToRomaji(item.tag).toLowerCase();
        if (rom && rom.includes(keyword)) return true;
        if (normKw.length >= 2) {
          if (rom && normRomajiKey(rom).includes(normKw)) return true;
          if (dbLow && normRomajiKey(dbLow).includes(normKw)) return true;
          if (trLow && /[a-z]/.test(trLow) && normRomajiKey(trLow).includes(normKw)) return true;
        }
        return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">未找到匹配的共现标签</td></tr>`;
      return;
    }

    const maxCount = maxTagCount(scopedList, true);

    const visibleRows = filtered.slice(0, state.tableDisplayLimit);
    const hasMore = filtered.length > visibleRows.length;

    // On-demand Danbooru Wiki enrichment for ALL currently visible / searched rows (even rank #300 ~ #5000!)
    scheduleVisibleDanbooruEnrich(visibleRows.map((e) => e.item));

    tbody.innerHTML = visibleRows
      .map(({ item, origRank }) => {
        const rankBadgeClass = !item.isPinnedLocked && origRank <= 3 ? `top-${origRank}` : '';
        const rankLabel = item.isPinnedLocked ? '锁' : String(origRank).padStart(2, '0');

        const catInfo = CATEGORY_META[item.category] || CATEGORY_META.meta_general;
        const barW = Math.min(100, Math.max(3, Math.round((item.count / maxCount) * 100)));
        const inBasket = state.basket.has(item.tag);

        const thirdDesktopHtml = (item.thirdTags || [])
          .slice(0, 3)
          .map(
            (t3) =>
              `<span class="third-mini-chip" data-lock-third="${escapeHtml(t3.tag)}" title="点击叠加必含筛选 [${escapeHtml(t3.tag)}]">${escapeHtml(t3.tag)}<b>${t3.count}</b></span>`
          )
          .join('');

        const thirdMobileHtml = (item.thirdTags || [])
          .slice(0, 2)
          .map(
            (t3) =>
              `<span class="third-mini-chip" data-lock-third="${escapeHtml(t3.tag)}" title="伴生3阶Tag: 点击叠加必含筛选">+${escapeHtml(t3.tag)}<b>${t3.count}</b></span>`
          )
          .join('');

        const dbCacheEntry = state.danbooruCache[item.tag];
        const fallbackRomaji = !item.translation && !item.danbooruTag ? kanaToRomaji(item.tag) : '';
        const displayTrans =
          item.translation ||
          dbCacheEntry?.zhAlias ||
          (item.danbooruTag ? item.danbooruTag.replace(/_/g, ' ') : '') ||
          fallbackRomaji;
        const dbBadgeHtml = item.danbooruTag
          ? `<a class="danbooru-badge" href="https://danbooru.donmai.us/posts?tags=${encodeURIComponent(item.danbooruTag)}" target="_blank" rel="noopener" title="Danbooru / NovelAI 英文词条">${escapeHtml(item.danbooruTag)}</a>`
          : '';

        return `
          <tr class="${item.isPinnedLocked ? 'pinned-locked-row' : ''}">
            <td class="col-rank"><span class="rank-badge ${rankBadgeClass}">${rankLabel}</span></td>
            <td class="col-tag">
              <div class="tag-cell-main">
                <span class="tag-name-link" data-inspect="${escapeHtml(item.tag)}">${escapeHtml(item.tag)}</span>
                ${displayTrans && displayTrans.toLowerCase() !== item.tag.toLowerCase() ? `<span class="tag-trans-badge">${escapeHtml(displayTrans)}</span>` : ''}
                ${dbBadgeHtml}
                ${thirdMobileHtml ? `<div class="inline-third-mobile">${thirdMobileHtml}</div>` : ''}
              </div>
            </td>
            <td class="col-cat">
              <span class="cat-badge cat-${item.category}" data-cycle-cat="${escapeHtml(item.tag)}" title="点击切换该标签的语义分类">${catInfo.short}</span>
            </td>
            <td class="col-stat">
              <div class="stat-combined-cell">
                <div class="stat-combined-top">
                  <span class="count-number">${item.count}次</span>
                  <span class="freq-pct">${item.percentage}%</span>
                  <span class="artist-sub">${item.uniqueArtists}人</span>
                </div>
                <div class="freq-mini-bar">
                  <div class="freq-mini-fill" style="width:${barW}%; background:var(${catInfo.colorVar});"></div>
                </div>
              </div>
            </td>
            <td class="col-third td-third-desktop">
              <div class="third-col-cell">${thirdDesktopHtml || '<span style="color:var(--t-muted)">—</span>'}</div>
            </td>
            <td class="col-act text-right">
              <div class="row-actions">
                <button class="t-btn t-btn--sm" data-inspect="${escapeHtml(item.tag)}" type="button" title="弹窗查看包含该标签的作品与详情">看图</button>
                <button class="t-btn t-btn--sm ${item.isPinnedLocked ? 't-btn--danger' : ''}" data-lock="${escapeHtml(item.tag)}" type="button" title="在当前样本中要求必含该标签">${item.isPinnedLocked ? '✓已锁' : '+必含'}</button>
                <button class="t-btn t-btn--sm" data-pivot="${escapeHtml(item.tag)}" type="button" title="单独以此标签重新发起采样">搜Tag</button>
                <button class="t-btn t-btn--sm ${inBasket ? 't-btn--primary' : ''}" data-basket="${escapeHtml(item.tag)}" type="button" title="加入或移出标签收集篮">${inBasket ? '✓已收' : '+收集'}</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('') + (hasMore ? `<tr class="table-load-more-row"><td colspan="6"><button class="t-btn t-btn--sm" id="loadMoreTableRowsBtn" type="button">展开更多标签 (还有 ${filtered.length - visibleRows.length} 条)</button></td></tr>` : '');

    if ($('loadMoreTableRowsBtn')) {
      $('loadMoreTableRowsBtn').addEventListener('click', () => {
        state.tableDisplayLimit += 180;
        renderTable(state.computedCoTags);
      });
    }
    if (opticalScrollUpdater) requestAnimationFrame(opticalScrollUpdater);

    tbody.querySelectorAll('[data-inspect]').forEach((el) => {
      el.addEventListener('click', () => openInspectorModal(el.dataset.inspect));
    });

    tbody.querySelectorAll('[data-cycle-cat]').forEach((el) => {
      el.addEventListener('click', () => cycleTagCategory(el.dataset.cycleCat));
    });

    tbody.querySelectorAll('[data-lock]').forEach((el) => {
      el.addEventListener('click', () => {
        const t = el.dataset.lock;
        if (state.lockedSubTags.has(t)) {
          state.lockedSubTags.delete(t);
          showToast(`已取消必含筛选: [${t}]`);
        } else {
          state.lockedSubTags.add(t);
          showToast(`已叠加必含筛选 [${t}] (顶部悬浮栏可随时取消)`);
        }
        recomputeAndRender();
      });
    });

    tbody.querySelectorAll('[data-lock-third]').forEach((el) => {
      el.addEventListener('click', () => {
        const t = el.dataset.lockThird;
        if (!state.lockedSubTags.has(t)) {
          state.lockedSubTags.add(t);
          showToast(`已叠加必含子标签 [${t}]`);
          recomputeAndRender();
        }
      });
    });

    tbody.querySelectorAll('[data-pivot]').forEach((el) => {
      el.addEventListener('click', () => {
        const nextTag = el.dataset.pivot;
        $('tagSearchInput').value = nextTag;
        hideAutocomplete();
        $('queryConsolePanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        showToast(`已填入目标标签 [${nextTag}]，请确认采集深度后点击「开始采样」`);
      });
    });

    tbody.querySelectorAll('[data-basket]').forEach((el) => {
      el.addEventListener('click', () => {
        const t = el.dataset.basket;
        if (state.basket.has(t)) {
          state.basket.delete(t);
          showToast(`已从收集篮移除: ${t}`);
        } else {
          state.basket.add(t);
          showToast(`已加入收集篮: ${t}`);
        }
        saveBasket();
      });
    });
  }

  // =========================================================================
  // 6. ARTWORKS GALLERY, SORTING & OPTICAL ISOLATED VIEWER
  // =========================================================================
  function artworkTimeKey(w) {
    if (w && w.createDate) {
      const ts = Date.parse(w.createDate);
      if (Number.isFinite(ts) && ts > 0) return ts;
    }
    const raw = String((w && (w.externalId || w.id)) || '');
    const digits = raw.replace(/\D+/g, '');
    return digits ? Number(digits) : 0;
  }

  function artworkPopKey(w) {
    return Number((w && (w.bookmarkCount ?? w.totalBookmarks ?? w.score)) || 0);
  }

  function sortArtworksList(list, sortBy = 'date_desc') {
    const arr = [...(list || [])];
    arr.sort((a, b) => {
      if (sortBy === 'date_asc') return artworkTimeKey(a) - artworkTimeKey(b);
      if (sortBy === 'bmk_desc') return artworkPopKey(b) - artworkPopKey(a) || artworkTimeKey(b) - artworkTimeKey(a);
      if (sortBy === 'bmk_asc') return artworkPopKey(a) - artworkPopKey(b) || artworkTimeKey(a) - artworkTimeKey(b);
      if (sortBy === 'page_desc') return (b.pageCount || 1) - (a.pageCount || 1) || artworkPopKey(b) - artworkPopKey(a);
      return artworkTimeKey(b) - artworkTimeKey(a);
    });
    return arr;
  }

  function createArtworkCardHtml(w, highlightTags = [], eager = false) {
    const hiSet = new Set(highlightTags.map((t) => t.toLowerCase()));
    const badges = [];
    if (w.xRestrict >= 1 || (w.tags && w.tags.includes('R-18'))) {
      badges.push(`<span class="art-badge art-badge--r18">R-18</span>`);
    }
    if (w.illustType === 2) {
      badges.push(`<span class="art-badge art-badge--ugoira">动图</span>`);
    } else if (w.pageCount > 1) {
      badges.push(`<span class="art-badge">${w.pageCount}P</span>`);
    }
    if (w.isAi) {
      badges.push(`<span class="art-badge">AI</span>`);
    }

    const miniTags = (w.tags || [])
      .slice(0, 5)
      .map((t) => {
        const isHi = hiSet.has(t.toLowerCase());
        return `<span class="art-tag-pill ${isHi ? 'highlight' : ''}" data-card-tag="${escapeHtml(t)}">${escapeHtml(t)}</span>`;
      })
      .join('');

    const srcKey = w.source || state.rawDataset?.source || 'pixiv';
    const srcMeta = SOURCE_META[srcKey] || SOURCE_META.pixiv;
    const extUrl = w.externalUrl || `https://www.pixiv.net/artworks/${encodeURIComponent(w.id)}`;
    const popLabel = srcKey === 'pixiv' ? '收藏' : '热度';

    return `
      <article class="artwork-card" data-illust-id="${escapeHtml(w.id)}">
        <div class="artwork-thumb-box clean-optical-media" data-open-viewer="${escapeHtml(w.id)}">
          <div class="artwork-badges">${badges.join('')}</div>
          <img class="clean-optical-media" src="${proxyImg(w.thumbUrl)}" data-fallback-src="${escapeHtml(directFallbackImg(w.thumbUrl))}" alt="${escapeHtml(w.title)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" />
        </div>
        <div class="artwork-meta">
          <div class="artwork-title" data-open-viewer="${escapeHtml(w.id)}" title="${escapeHtml(w.title)}">${escapeHtml(w.title || '无题')}</div>
          <div class="artwork-artist">${escapeHtml(w.userName || srcMeta.label)} · ${popLabel} ${artworkPopKey(w).toLocaleString()}</div>
          <div class="artwork-tags-mini">${miniTags}</div>
          <div class="artwork-card-actions">
            <button class="t-btn t-btn--sm t-btn--primary" data-open-viewer="${escapeHtml(w.id)}" type="button">看高清原图</button>
            <a class="t-btn t-btn--sm" href="${escapeHtml(extUrl)}" target="_blank" rel="noopener">${srcMeta.linkLabel}</a>
          </div>
        </div>
      </article>
    `;
  }

  function bindArtworkCardEvents(container) {
    container.querySelectorAll('img[data-fallback-src]').forEach((img) => {
      img.addEventListener('error', () => {
        const fb = img.dataset.fallbackSrc;
        if (fb && img.src !== fb) {
          img.dataset.fallbackSrc = '';
          img.src = fb;
        }
      });
    });
    container.querySelectorAll('[data-open-viewer]').forEach((el) => {
      el.addEventListener('click', () => openIllustViewer(el.dataset.openViewer));
    });
    container.querySelectorAll('[data-card-tag]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const t = el.dataset.cardTag;
        if (!state.lockedSubTags.has(t)) {
          state.lockedSubTags.add(t);
          showToast(`已叠加必含标签筛选: [${t}]`);
          recomputeAndRender();
        }
      });
    });
  }

  function renderGallery(resetPage = false) {
    const grid = $('artworkGalleryGrid');
    if (!grid) return;

    const q = $('galleryTagFilterInput').value.trim().toLowerCase();
    const typeFilter = $('galleryTypeFilterSelect').value;
    const sortBy = $('gallerySortSelect').value;
    const pageSize = Math.max(24, parseInt($('galleryPageSizeSelect')?.value || '60', 10) || 60);

    let list = (state.filteredArtworks || []).filter((w) => {
      if (typeFilter !== 'all' && String(w.illustType) !== typeFilter) return false;
      if (q) {
        const inTitle = (w.title || '').toLowerCase().includes(q);
        const inUser = (w.userName || '').toLowerCase().includes(q);
        const inTags = (w.tags || []).some((t) => t.toLowerCase().includes(q));
        if (!inTitle && !inUser && !inTags) return false;
      }
      return true;
    });

    list = sortArtworksList(list, sortBy);

    const pager = $('galleryPaginationBar');
    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-placeholder">暂无匹配的作品样本</div>`;
      if (pager) pager.classList.add('hidden');
      return;
    }

    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (resetPage || !state.galleryPage) state.galleryPage = 1;
    if (state.galleryPage > totalPages) state.galleryPage = totalPages;
    if (state.galleryPage < 1) state.galleryPage = 1;

    const startIdx = (state.galleryPage - 1) * pageSize;
    const pageItems = list.slice(startIdx, startIdx + pageSize);
    const hiTags = [state.rawDataset?.primaryTag || '', ...Array.from(state.lockedSubTags)];
    grid.innerHTML = pageItems.map((w, idx) => createArtworkCardHtml(w, hiTags, idx < 12)).join('');
    bindArtworkCardEvents(grid);

    if (pager) {
      if (totalPages > 1) {
        pager.classList.remove('hidden');
        pager.innerHTML = `
          <button class="t-btn t-btn--sm" type="button" data-gpage="1" ${state.galleryPage <= 1 ? 'disabled' : ''}>首页</button>
          <button class="t-btn t-btn--sm" type="button" data-gpage="${state.galleryPage - 1}" ${state.galleryPage <= 1 ? 'disabled' : ''}>上一页</button>
          <span class="gallery-pager-info">第 <strong>${state.galleryPage}</strong> / ${totalPages} 页 · 共 ${list.length.toLocaleString()} 作</span>
          <button class="t-btn t-btn--sm" type="button" data-gpage="${state.galleryPage + 1}" ${state.galleryPage >= totalPages ? 'disabled' : ''}>下一页</button>
          <button class="t-btn t-btn--sm" type="button" data-gpage="${totalPages}" ${state.galleryPage >= totalPages ? 'disabled' : ''}>末页</button>
        `;
        pager.querySelectorAll('[data-gpage]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const p = parseInt(btn.dataset.gpage, 10);
            if (!Number.isFinite(p) || p === state.galleryPage) return;
            state.galleryPage = Math.max(1, Math.min(totalPages, p));
            renderGallery(false);
            grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        });
      } else {
        pager.classList.add('hidden');
      }
    }
  }

  // =========================================================================
  // 7. DEEP INSPECTOR MODAL (WITH FULL SORTING: TIME ASC/DESC, POPULARITY ASC/DESC, PAGES)
  // =========================================================================
  function renderInspectorArtworks() {
    const tag = state.inspectorTag;
    if (!tag || !state.rawDataset) return;
    const sortBy = $('modalArtworksSortSelect')?.value || 'date_desc';
    const typeFilter = $('modalArtworksTypeSelect')?.value || 'all';

    let matchingWorks = (state.filteredArtworks || []).filter((w) => {
      if (!(w.tags || []).includes(tag)) return false;
      if (typeFilter !== 'all' && String(w.illustType) !== typeFilter) return false;
      return true;
    });
    matchingWorks = sortArtworksList(matchingWorks, sortBy);
    $('modalArtworkCount').textContent = matchingWorks.length;

    const worksGrid = $('modalArtworksGrid');
    const shown = matchingWorks.slice(0, state.inspectorLimit);
    if (shown.length === 0) {
      worksGrid.innerHTML = `<div class="empty-placeholder">当前筛选条件下暂无作品</div>`;
    } else {
      worksGrid.innerHTML = shown
        .map((w, idx) => createArtworkCardHtml(w, [state.rawDataset.primaryTag, tag], idx < 8))
        .join('');
      bindArtworkCardEvents(worksGrid);
    }

    const moreWrap = $('modalArtworksMoreWrap');
    const moreBtn = $('modalArtworksLoadMoreBtn');
    if (moreWrap && moreBtn) {
      const rem = matchingWorks.length - shown.length;
      if (rem > 0) {
        moreWrap.classList.remove('hidden');
        moreBtn.textContent = `加载更多作品 (还有 ${rem} 件)`;
      } else {
        moreWrap.classList.add('hidden');
      }
    }
  }

  function openInspectorModal(tag) {
    const item = state.computedCoTags.find((r) => r.tag === tag);
    if (!item || !state.rawDataset) return;

    state.inspectorTag = tag;
    state.inspectorLimit = 36;

    const modal = $('inspectModal');
    const trText = item.translation ? ` (${item.translation})` : '';
    const dbText = item.danbooruTag ? ` // Danbooru: ${item.danbooruTag}` : '';
    $('modalTitle').textContent = `#${item.tag}${trText}${dbText}`;

    $('modalStatsRow').innerHTML = `
      <div class="ins-stat-box">
        <span class="ins-stat-label">共同出现作品数</span>
        <strong class="ins-stat-val">${item.count} 件</strong>
      </div>
      <div class="ins-stat-box">
        <span class="ins-stat-label">共现占比</span>
        <strong class="ins-stat-val">${item.percentage}%</strong>
      </div>
      <div class="ins-stat-box">
        <span class="ins-stat-label">涉及独立画师</span>
        <strong class="ins-stat-val">${item.uniqueArtists} 位</strong>
      </div>
      <div class="ins-stat-box">
        <span class="ins-stat-label">语义分类</span>
        <strong class="ins-stat-val">${CATEGORY_META[item.category]?.label || '其他'}</strong>
      </div>
    `;

    const thirdContainer = $('modalThirdTags');
    if (item.thirdTags && item.thirdTags.length > 0) {
      thirdContainer.innerHTML = item.thirdTags
        .map((t3, idx) => {
          const pct = item.count > 0 ? ((t3.count / item.count) * 100).toFixed(1) : '0.0';
          return `
            <div class="third-tag-card" data-modal-lock="${escapeHtml(t3.tag)}">
              <span>${String(idx + 1).padStart(2, '0')}</span>
              <strong>${escapeHtml(t3.tag)}</strong>
              <span>${t3.count}次 (${pct}%)</span>
            </div>
          `;
        })
        .join('');

      thirdContainer.querySelectorAll('[data-modal-lock]').forEach((card) => {
        card.addEventListener('click', () => {
          state.lockedSubTags.add(tag);
          state.lockedSubTags.add(card.dataset.modalLock);
          modal.classList.add('hidden');
          showToast(`已叠加筛选: [${tag} + ${card.dataset.modalLock}]`);
          recomputeAndRender();
        });
      });
    } else {
      thirdContainer.innerHTML = `<span style="color:var(--t-muted)">暂无显著的三阶伴生标签</span>`;
    }

    renderInspectorArtworks();
    modal.classList.remove('hidden');
  }

  // =========================================================================
  // 8. HD ARTWORK VIEWER & UGOIRA ANIMATION SYNTHESIZER (PIXIV + MULTI-BOORU)
  // =========================================================================
  let viewerSession = null;

  function endViewerSession() {
    const old = viewerSession;
    viewerSession = null;
    old?.abort();
    stopUgoiraTimer();
    state.viewer.illust = null;
    const image = $('viewerMainImg');
    image.onload = image.onerror = null;
    image.removeAttribute('src');
    const canvas = $('viewerUgoiraCanvas');
    if (canvas.width) canvas.width = canvas.height = 0;
    $('illustViewerModal').classList.add('hidden');
  }

  // Suspend instead of discarding decoded frames when switching tabs.
  document.addEventListener('visibilitychange', () => {
    if (!viewerSession?.renderFrame) return;
    if (document.hidden) {
      clearTimeout(state.viewer.ugoiraTimer);
      state.viewer.ugoiraTimer = null;
    } else if (state.viewer.ugoiraTimer == null) {
      viewerSession.renderFrame();
    }
  });

  function stopUgoiraTimer() {
    if (state.viewer.ugoiraTimer) {
      clearTimeout(state.viewer.ugoiraTimer);
      state.viewer.ugoiraTimer = null;
    }
    if (Array.isArray(state.viewer.ugoiraObjectUrls)) {
      for (const u of state.viewer.ugoiraObjectUrls) {
        try { URL.revokeObjectURL(u); } catch (_) {}
      }
      state.viewer.ugoiraObjectUrls = [];
    }
    state.viewer.ugoiraFrames = null;
    state.viewer.ugoiraIllustId = null;
  }

  // Pure-browser PKZIP unpacker (reads Central Directory; supports STORE=0 & DEFLATE=8 via DecompressionStream)
  async function unpackZipEntriesInBrowser(arrayBuffer, signal) {
    const bytes = new Uint8Array(arrayBuffer);
    const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    // Locate End of Central Directory (0x06054b50)
    let eocdOffset = -1;
    const minSearch = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= minSearch; i--) {
      if (dv.getUint32(i, true) === 0x06054b50) {
        eocdOffset = i;
        break;
      }
    }
    const entries = new Map();
    const dec = new TextDecoder('utf-8');
    const inflateRaw = async (chunk) => {
      if (typeof DecompressionStream !== 'function') {
        throw new Error('当前浏览器不支持内置 deflate-raw 解压');
      }
      const ds = new DecompressionStream('deflate-raw');
      const writer = ds.writable.getWriter();
      writer.write(chunk);
      writer.close();
      const out = await new Response(ds.readable).arrayBuffer();
      return new Uint8Array(out);
    };

    if (eocdOffset >= 0) {
      const cdOffset = dv.getUint32(eocdOffset + 16, true);
      const totalEntries = dv.getUint16(eocdOffset + 10, true);
      let ptr = cdOffset;
      for (let idx = 0; idx < totalEntries && ptr + 46 <= bytes.length; idx++) {
        if (signal.aborted) break;
        if (dv.getUint32(ptr, true) !== 0x02014b50) break;
        const method = dv.getUint16(ptr + 10, true);
        const compSize = dv.getUint32(ptr + 20, true);
        const nameLen = dv.getUint16(ptr + 28, true);
        const extraLen = dv.getUint16(ptr + 30, true);
        const commentLen = dv.getUint16(ptr + 32, true);
        const localHeaderOffset = dv.getUint32(ptr + 42, true);
        const name = dec.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
        ptr += 46 + nameLen + extraLen + commentLen;

        if (localHeaderOffset + 30 > bytes.length) continue;
        if (dv.getUint32(localHeaderOffset, true) !== 0x04034b50) continue;
        const lhNameLen = dv.getUint16(localHeaderOffset + 26, true);
        const lhExtraLen = dv.getUint16(localHeaderOffset + 28, true);
        const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
        const dataEnd = dataStart + compSize;
        if (dataEnd > bytes.length) continue;
        const rawSlice = bytes.subarray(dataStart, dataEnd);
        if (method === 0) {
          entries.set(name, rawSlice);
        } else if (method === 8) {
          entries.set(name, await inflateRaw(rawSlice));
        }
      }
    }
    return entries;
  }

  // Self-contained pure-JS GIF89a Encoder (Median-Cut 256-color palette + variable-bit LZW + NETSCAPE2.0 loop)
  async function synthesizeUgoiraGifBlob(frames, onProgress) {
    if (!Array.isArray(frames) || !frames.length) {
      throw new Error('无可用动图帧');
    }
    const srcW = frames[0].img.naturalWidth || frames[0].img.width || 480;
    const srcH = frames[0].img.naturalHeight || frames[0].img.height || 480;
    const maxEdge = 600;
    const scale = Math.min(1, maxEdge / Math.max(srcW, srcH));
    const width = Math.max(1, Math.round(srcW * scale));
    const height = Math.max(1, Math.round(srcH * scale));

    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const ctx = off.getContext('2d', { willReadFrequently: true });

    // 1. Sample colors across up to 16 evenly spaced frames into a 5-5-5 RGB histogram (32,768 bins)
    const hist = new Uint32Array(32768);
    const sampleStep = Math.max(1, Math.floor(frames.length / 16));
    const pixelStep = Math.max(1, Math.floor((width * height) / 14000));
    for (let f = 0; f < frames.length; f += sampleStep) {
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(frames[f].img, 0, 0, width, height);
      const data = ctx.getImageData(0, 0, width, height).data;
      for (let i = 0; i < data.length; i += 4 * pixelStep) {
        const key = ((data[i] >> 3) << 10) | ((data[i + 1] >> 3) << 5) | (data[i + 2] >> 3);
        hist[key]++;
      }
    }

    // 2. Median-cut quantization into 256 palette entries
    const activeBins = [];
    for (let k = 0; k < 32768; k++) {
      if (hist[k] > 0) {
        activeBins.push({
          r: ((k >> 10) & 31) * 8 + 4,
          g: ((k >> 5) & 31) * 8 + 4,
          b: (k & 31) * 8 + 4,
          count: hist[k]
        });
      }
    }
    const boxes = [activeBins.length ? activeBins : [{ r: 0, g: 0, b: 0, count: 1 }]];
    while (boxes.length < 256) {
      let bestIdx = -1;
      let bestScore = -1;
      let bestChan = 'r';
      for (let i = 0; i < boxes.length; i++) {
        const box = boxes[i];
        if (box.length <= 1) continue;
        let rMin = 255, rMax = 0, gMin = 255, gMax = 0, bMin = 255, bMax = 0, total = 0;
        for (let j = 0; j < box.length; j++) {
          const c = box[j];
          if (c.r < rMin) rMin = c.r;
          if (c.r > rMax) rMax = c.r;
          if (c.g < gMin) gMin = c.g;
          if (c.g > gMax) gMax = c.g;
          if (c.b < bMin) bMin = c.b;
          if (c.b > bMax) bMax = c.b;
          total += c.count;
        }
        const rr = rMax - rMin;
        const gr = gMax - gMin;
        const br = bMax - bMin;
        const maxRange = Math.max(rr, gr, br);
        const score = maxRange * Math.log2(total + 2);
        if (score > bestScore) {
          bestScore = score;
          bestIdx = i;
          bestChan = rr >= gr && rr >= br ? 'r' : (gr >= br ? 'g' : 'b');
        }
      }
      if (bestIdx < 0) break;
      const box = boxes[bestIdx];
      box.sort((a, b) => a[bestChan] - b[bestChan]);
      let total = 0;
      for (let j = 0; j < box.length; j++) total += box[j].count;
      let acc = 0;
      let mid = 1;
      for (let j = 0; j < box.length - 1; j++) {
        acc += box[j].count;
        if (acc >= total / 2) {
          mid = j + 1;
          break;
        }
      }
      boxes.splice(bestIdx, 1, box.slice(0, mid), box.slice(mid));
    }

    const palette = new Uint8Array(256 * 3);
    const palLen = boxes.length;
    for (let i = 0; i < palLen; i++) {
      const box = boxes[i];
      let rs = 0, gs = 0, bs = 0, cnt = 0;
      for (let j = 0; j < box.length; j++) {
        rs += box[j].r * box[j].count;
        gs += box[j].g * box[j].count;
        bs += box[j].b * box[j].count;
        cnt += box[j].count;
      }
      palette[i * 3] = cnt ? Math.round(rs / cnt) : 0;
      palette[i * 3 + 1] = cnt ? Math.round(gs / cnt) : 0;
      palette[i * 3 + 2] = cnt ? Math.round(bs / cnt) : 0;
    }

    // Fast 5-5-5 RGB -> nearest palette index lookup cache
    const lut = new Int16Array(32768).fill(-1);
    const mapRgb555 = (r5, g5, b5) => {
      const key = (r5 << 10) | (g5 << 5) | b5;
      const cached = lut[key];
      if (cached >= 0) return cached;
      const r = r5 * 8 + 4;
      const g = g5 * 8 + 4;
      const b = b5 * 8 + 4;
      let best = 0;
      let bestD = 0x7fffffff;
      for (let i = 0; i < palLen; i++) {
        const dr = r - palette[i * 3];
        const dg = g - palette[i * 3 + 1];
        const db = b - palette[i * 3 + 2];
        const d = dr * dr * 2 + dg * dg * 4 + db * db;
        if (d < bestD) {
          bestD = d;
          best = i;
          if (d === 0) break;
        }
      }
      lut[key] = best;
      return best;
    };

    const chunks = [];
    const pushBytes = (arr) => chunks.push(arr instanceof Uint8Array ? arr : new Uint8Array(arr));
    const u16 = (v) => [v & 0xff, (v >> 8) & 0xff];

    // GIF89a Header + Logical Screen Descriptor (256-color Global Color Table)
    pushBytes([
      0x47, 0x49, 0x46, 0x38, 0x39, 0x61, // GIF89a
      ...u16(width),
      ...u16(height),
      0xf7, // GCT flag=1, color res=7, sort=0, size=7 (256 entries)
      0x00,
      0x00
    ]);
    pushBytes(palette);
    // NETSCAPE2.0 Application Extension (loop infinitely)
    pushBytes([
      0x21, 0xff, 0x0b,
      0x4e, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2e, 0x30,
      0x03, 0x01, 0x00, 0x00, 0x00
    ]);

    // Standard variable-bit-width GIF LZW encoder (minCodeSize = 8)
    const lzwEncodeFrame = (indexed) => {
      const minCodeSize = 8;
      const clearCode = 256;
      const eoiCode = 257;
      const out = [minCodeSize];
      const subBlock = new Uint8Array(255);
      let subLen = 0;
      let bitBuf = 0;
      let bitCnt = 0;

      const emitCode = (code, bits) => {
        bitBuf |= code << bitCnt;
        bitCnt += bits;
        while (bitCnt >= 8) {
          subBlock[subLen++] = bitBuf & 0xff;
          bitBuf >>= 8;
          bitCnt -= 8;
          if (subLen === 255) {
            out.push(255);
            for (let k = 0; k < 255; k++) out.push(subBlock[k]);
            subLen = 0;
          }
        }
      };

      // Open-addressing hash table for fast prefix+suffix lookup (power-of-2 size 8192)
      const TABLE_SIZE = 8192;
      const MASK = TABLE_SIZE - 1;
      const keys = new Int32Array(TABLE_SIZE).fill(-1);
      const vals = new Int16Array(TABLE_SIZE);

      let nextCode = 258;
      let codeBits = 9;
      emitCode(clearCode, codeBits);

      let prefix = indexed[0];
      for (let i = 1; i < indexed.length; i++) {
        const k = indexed[i];
        const combined = (prefix << 8) | k;
        let slot = ((combined * 2654435761) >>> 19) & MASK;
        let found = -1;
        while (true) {
          const cur = keys[slot];
          if (cur === -1) break;
          if (cur === combined) {
            found = vals[slot];
            break;
          }
          slot = (slot + 1) & MASK;
        }
        if (found >= 0) {
          prefix = found;
        } else {
          emitCode(prefix, codeBits);
          if (nextCode < 4096) {
            keys[slot] = combined;
            vals[slot] = nextCode++;
            if (nextCode > (1 << codeBits) && codeBits < 12) {
              codeBits++;
            }
          } else {
            emitCode(clearCode, codeBits);
            keys.fill(-1);
            nextCode = 258;
            codeBits = 9;
          }
          prefix = k;
        }
      }
      emitCode(prefix, codeBits);
      emitCode(eoiCode, codeBits);
      if (bitCnt > 0) {
        subBlock[subLen++] = bitBuf & 0xff;
      }
      if (subLen > 0) {
        out.push(subLen);
        for (let k = 0; k < subLen; k++) out.push(subBlock[k]);
      }
      out.push(0x00); // Block terminator
      return new Uint8Array(out);
    };

    const indexedBuf = new Uint8Array(width * height);
    for (let f = 0; f < frames.length; f++) {
      const frame = frames[f];
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(frame.img, 0, 0, width, height);
      const rgba = ctx.getImageData(0, 0, width, height).data;
      for (let p = 0, q = 0; p < rgba.length; p += 4, q++) {
        indexedBuf[q] = mapRgb555(rgba[p] >> 3, rgba[p + 1] >> 3, rgba[p + 2] >> 3);
      }
      const delayCs = Math.max(2, Math.round((frame.delay || 50) / 10));
      // Graphic Control Extension
      pushBytes([0x21, 0xf9, 0x04, 0x04, ...u16(delayCs), 0x00, 0x00]);
      // Image Descriptor
      pushBytes([0x2c, 0x00, 0x00, 0x00, 0x00, ...u16(width), ...u16(height), 0x00]);
      pushBytes(lzwEncodeFrame(indexedBuf));

      if (typeof onProgress === 'function') {
        onProgress(f + 1, frames.length);
      }
      if (f % 3 === 2) {
        await new Promise((r) => setTimeout(r, 0));
      }
    }
    pushBytes([0x3b]); // GIF Trailer
    return new Blob(chunks, { type: 'image/gif' });
  }

  function formatViewerDateTime(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const d = new Date(s);
    if (!Number.isNaN(d.getTime())) {
      const yy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const hh = String(d.getHours()).padStart(2, '0');
      const mi = String(d.getMinutes()).padStart(2, '0');
      return `${yy}-${mm}-${dd} ${hh}:${mi}`;
    }
    return s.replace('T', ' ').slice(0, 16);
  }

  function renderViewerCommentCardHtml(c, isReply = false) {
    const author = c.userName || '用户';
    const initial = String(author).trim().charAt(0).toUpperCase() || 'U';
    const rawAvatar = String(c.avatarUrl || '').trim();
    const hasRealAvatar = rawAvatar && !/no_profile/i.test(rawAvatar);
    const avatarHtml = hasRealAvatar
      ? `<img class="viewer-comment-avatar clean-optical-media" src="${proxyImg(rawAvatar)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'" />`
      : `<span class="viewer-comment-initial" aria-hidden="true">${escapeHtml(initial)}</span>`;
    const dateStr = formatViewerDateTime(c.commentDate || '');
    const replyPrefix = c.replyToUserName ? `<span style="color:var(--t-accent);font-weight:700;">@${escapeHtml(c.replyToUserName)} </span>` : '';
    const textHtml = c.comment
      ? `<div class="viewer-comment-text">${replyPrefix}${escapeHtml(c.comment).replace(/\r?\n/g, '<br/>')}</div>`
      : '';
    const stampHtml = c.stampUrl
      ? `<img class="viewer-comment-stamp clean-optical-media" src="${proxyImg(c.stampUrl)}" alt="stamp" loading="lazy" decoding="async" />`
      : '';
    const repliesBtnHtml = !isReply && c.hasReplies && c.id
      ? `<div><button class="t-btn t-btn--sm" type="button" data-load-comment-replies="${escapeHtml(c.id)}">查看回复</button></div><div class="viewer-comment-replies hidden" id="viewerReplies_${escapeHtml(c.id)}"></div>`
      : '';
    return `
      <div class="viewer-comment-item">
        ${avatarHtml}
        <div class="viewer-comment-body">
          <div class="viewer-comment-meta">
            <span class="viewer-comment-author">${escapeHtml(author)}</span>
            ${dateStr ? `<span class="viewer-comment-date">${escapeHtml(dateStr)}</span>` : ''}
          </div>
          ${textHtml}
          ${stampHtml}
          ${repliesBtnHtml}
        </div>
      </div>
    `;
  }

  async function loadCommentReplies(commentId, btnEl) {
    if (!commentId) return;
    const box = $(`viewerReplies_${commentId}`);
    if (!box) return;
    if (!box.classList.contains('hidden') && box.children.length > 0) {
      box.classList.add('hidden');
      if (btnEl) btnEl.textContent = '查看回复';
      return;
    }
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = '加载回复中...';
    }
    try {
      let replies = [];
      if (state.bridgeFetchAvailable && typeof window._pixezBridgeFetch === 'function') {
        const br = await window._pixezBridgeFetch(
          `https://www.pixiv.net/ajax/illusts/comments/replies?comment_id=${encodeURIComponent(commentId)}&page=1&lang=zh`,
          { timeout: 9000 }
        );
        const rb = br?.ok && br.json && !br.json.error ? br.json.body : null;
        if (rb && Array.isArray(rb.comments)) {
          replies = rb.comments.map((c) => ({
            id: String(c.id || ''),
            userId: String(c.userId || ''),
            userName: c.userName || 'Pixiv用户',
            avatarUrl: c.img || '',
            comment: c.comment || '',
            stampUrl:
              c.stampLink ||
              (c.stampId ? `https://s.pximg.net/common/images/stamp/generated-stamps/${c.stampId}_s.jpg?20180605` : ''),
            commentDate: c.commentDate || '',
            replyToUserName: c.replyToUserName || ''
          }));
        }
      }
      if (!replies.length) {
        const resp = await apiFetch(`/api/illust/comments?commentId=${encodeURIComponent(commentId)}&page=1`, {
          headers: state.cookie ? { 'X-Pixiv-Cookie': state.cookie } : {}
        });
        const d = await resp.json().catch(() => null);
        if (resp.ok && d && Array.isArray(d.comments)) replies = d.comments;
      }
      box.innerHTML = replies.length
        ? replies.map((r) => renderViewerCommentCardHtml(r, true)).join('')
        : `<div class="empty-placeholder">暂无回复内容</div>`;
      box.classList.remove('hidden');
      if (btnEl) btnEl.textContent = `收起回复 (${replies.length})`;
    } catch (_) {
      if (btnEl) btnEl.textContent = '查看回复';
    } finally {
      if (btnEl) btnEl.disabled = false;
    }
  }

  async function loadIllustComments(illustId, source = 'pixiv', append = false) {
    const box = $('viewerCommentsBox');
    const cntEl = $('viewerCommentsCount');
    const stEl = $('viewerCommentsStatus');
    const moreBtn = $('viewerMoreCommentsBtn');
    if (!box) return;

    if (!viewerSession) return;
    const { signal } = viewerSession;
    if (!append) state.viewer.comments = {};
    const cm = state.viewer.comments;
    if (!append) {
      cm.illustId = String(illustId || '');
      cm.source = source || 'pixiv';
      cm.offset = 0;
      cm.page = 1;
      cm.hasNext = false;
      cm.loading = false;
      cm.items = [];
      box.innerHTML = `<div class="empty-placeholder">正在加载评论...</div>`;
      if (cntEl) cntEl.textContent = '…';
      if (stEl) stEl.textContent = '';
      moreBtn?.classList.add('hidden');
    }
    if (!illustId || cm.loading) return;
    if (source !== 'pixiv' && source !== 'danbooru') {
      box.innerHTML = `<div class="empty-placeholder">当前站点暂不支持内嵌评论预览，可点击上方「打开原网页」查看</div>`;
      if (cntEl) cntEl.textContent = '—';
      return;
    }

    cm.loading = true;
    if (moreBtn) {
      moreBtn.disabled = true;
      moreBtn.textContent = '正在加载更多...';
    }

    try {
      let fetched = [];
      let hasNext = false;
      let nextOffset = cm.offset;
      let viaLabel = '';

      if (source === 'danbooru') {
        const r = await fetch(
          `https://danbooru.donmai.us/comments.json?group_by=comment&search[post_id]=${encodeURIComponent(illustId)}&limit=20&page=${cm.page}`,
          { signal, headers: { Accept: 'application/json' } }
        );
        const arr = await r.json().catch(() => []);
        if (Array.isArray(arr)) {
          fetched = arr
            .filter((c) => c && !c.is_deleted)
            .map((c) => ({
              id: String(c.id || ''),
              userName: c.creator_name || `User #${c.creator_id || ''}`,
              avatarUrl: '',
              comment: c.body || '',
              stampUrl: '',
              commentDate: c.created_at || '',
              hasReplies: false
            }));
          hasNext = arr.length >= 20;
          cm.page += 1;
          viaLabel = 'Danbooru';
        }
      } else {
        // Pixiv: try Chrome Userscript Bridge FIRST so logged-in R-18 artwork comments always load directly!
        let gotFromBridge = false;
        if (state.bridgeFetchAvailable && typeof window._pixezBridgeFetch === 'function') {
          try {
            const br = await window._pixezBridgeFetch(
              `https://www.pixiv.net/ajax/illusts/comments/roots?illust_id=${encodeURIComponent(illustId)}&offset=${cm.offset}&limit=20&lang=zh`,
              { timeout: 10000 }
            );
            const wb = br?.ok && br.json && !br.json.error ? br.json.body : null;
            if (wb && Array.isArray(wb.comments)) {
              gotFromBridge = true;
              fetched = wb.comments.map((c) => ({
                id: String(c.id || ''),
                userId: String(c.userId || ''),
                userName: c.userName || 'Pixiv用户',
                avatarUrl: c.img || '',
                comment: c.comment || '',
                stampId: c.stampId ? String(c.stampId) : '',
                stampUrl:
                  c.stampLink ||
                  (c.stampId ? `https://s.pximg.net/common/images/stamp/generated-stamps/${c.stampId}_s.jpg?20180605` : ''),
                commentDate: c.commentDate || '',
                hasReplies: Boolean(c.hasReplies)
              }));
              hasNext = Boolean(wb.hasNext);
              nextOffset = cm.offset + fetched.length;
              viaLabel = '直连';
            }
          } catch (_) {}
        }
        if (signal.aborted) return;
        if (!gotFromBridge) {
          const resp = await apiFetch(
            `/api/illust/comments?id=${encodeURIComponent(illustId)}&offset=${cm.offset}&limit=20`,
            { signal, headers: state.cookie ? { 'X-Pixiv-Cookie': state.cookie } : {} }
          );
          const d = await resp.json().catch(() => null);
          if (resp.ok && d && Array.isArray(d.comments)) {
            fetched = d.comments;
            hasNext = Boolean(d.hasNext);
            nextOffset = Number.isFinite(Number(d.nextOffset)) ? Number(d.nextOffset) : cm.offset + fetched.length;
          }
        }
      }

      if (signal.aborted || String(state.viewer.illust?.id || '') !== String(illustId)) return;

      const existingIds = new Set(cm.items.map((x) => x.id).filter(Boolean));
      for (const item of fetched) {
        if (item.id && existingIds.has(item.id)) continue;
        if (item.id) existingIds.add(item.id);
        cm.items.push(item);
      }
      cm.offset = nextOffset;
      cm.hasNext = hasNext;

      if (cntEl) cntEl.textContent = cm.hasNext ? `${cm.items.length}+` : String(cm.items.length);
      if (stEl) stEl.textContent = viaLabel ? viaLabel : '';

      if (cm.items.length === 0) {
        box.innerHTML = `<div class="empty-placeholder">暂无评论</div>`;
      } else {
        box.innerHTML = cm.items.map((c) => renderViewerCommentCardHtml(c, false)).join('');
        box.querySelectorAll('[data-load-comment-replies]').forEach((btn) => {
          btn.addEventListener('click', () => loadCommentReplies(btn.dataset.loadCommentReplies, btn));
        });
      }
      if (moreBtn) {
        moreBtn.classList.toggle('hidden', !cm.hasNext);
        moreBtn.disabled = false;
        moreBtn.textContent = '加载更多评论';
      }
    } catch (_) {
      if (signal.aborted || String(state.viewer.illust?.id || '') !== String(illustId)) return;
      if (!cm.items.length) {
        box.innerHTML = `<div class="empty-placeholder">评论暂不可用，可点击上方「打开原网页」查看</div>`;
        if (cntEl) cntEl.textContent = '0';
      }
      if (moreBtn) {
        moreBtn.classList.add('hidden');
        moreBtn.disabled = false;
        moreBtn.textContent = '加载更多评论';
      }
    } finally {
      cm.loading = false;
    }
  }

  // The animation canvas is not a page of the previous image.
  function setViewerControls(pages, frames = 0) {
    $('viewerPageIndicator').textContent = pages ? (state.viewer.pageIndex + 1) + ' / ' + pages
      : (frames ? frames + ' 帧' : '… / …');
    $('viewerPrevPageBtn').disabled = pages <= 1;
    $('viewerNextPageBtn').disabled = pages <= 1;
    const quality = $('viewerQualityToggleBtn');
    quality.disabled = !pages;
    quality.textContent = pages ? (state.viewer.useOriginal ? '当前: 原图' : '切换原图')
      : (frames ? '动图' : '加载中');
    $('viewerThumbStrip').classList.toggle('hidden', pages <= 1);
  }

  async function openIllustViewer(illustId) {
    if (!illustId) return;
    endViewerSession();
    const session = viewerSession = new AbortController();
    const { signal } = session;
    $('viewerTitle').textContent = '正在加载作品…';
    $('viewerOpenPixivBtn').removeAttribute('href');
    for (const id of ['viewerMetaSubtitle', 'viewerStatsBox', 'viewerTagsList', 'viewerDescriptionBox', 'viewerCommentsStatus']) {
      const field = $(id);
      if (field) field.textContent = '';
    }

    const modal = $('illustViewerModal');
    const loading = $('viewerLoadingOverlay');
    const mainImg = $('viewerMainImg');
    const canvas = $('viewerUgoiraCanvas');

    modal.classList.remove('hidden');
    loading.classList.remove('hidden');
    mainImg.classList.remove('hidden');
    mainImg.removeAttribute('src');
    canvas.classList.add('hidden');
    if ($('viewerThumbStrip')) {
      $('viewerThumbStrip').innerHTML = '';
      $('viewerThumbStrip').classList.add('hidden');
    }
    setViewerControls(0);
    clearViewerDownloadButton($('viewerDownloadCurrentBtn'), '正在解析原图...');
    clearViewerDownloadButton($('viewerDownloadUgoiraZipBtn'), '下载 Ugoira 动图帧 ZIP');
    $('viewerDownloadUgoiraZipBtn')?.classList.add('hidden');
    $('viewerDownloadUgoiraGifBtn')?.classList.add('hidden');
    if ($('viewerCommentsBox')) $('viewerCommentsBox').innerHTML = `<div class="empty-placeholder">正在加载评论...</div>`;
    if ($('viewerCommentsCount')) $('viewerCommentsCount').textContent = '…';
    $('viewerMoreCommentsBtn')?.classList.add('hidden');

    try {
      const localWork = (state.rawDataset?.artworks || []).find((w) => String(w.id) === String(illustId));
      const isBooruWork = Boolean(localWork && localWork.source && localWork.source !== 'pixiv');
      let json = null;

      if (isBooruWork) {
        const reg = localWork.regularUrl || localWork.originalUrl || localWork.thumbUrl || '';
        const orig = localWork.originalUrl || reg;
        json = {
          id: localWork.externalId || localWork.id,
          source: localWork.source,
          externalUrl: localWork.externalUrl || '#',
          title: localWork.title || `${localWork.source} #${localWork.externalId || localWork.id}`,
          description: `来源站点: ${(SOURCE_META[localWork.source] || {}).label || localWork.source}`,
          createDate: localWork.createDate || '',
          userName: localWork.userName || localWork.source,
          userId: localWork.userId || '',
          width: localWork.width || 0,
          height: localWork.height || 0,
          pageCount: localWork.pageCount || 1,
          illustType: localWork.illustType || 0,
          isAi: Boolean(localWork.isAi),
          bookmarkCount: artworkPopKey(localWork),
          viewCount: 0,
          thumbUrl: localWork.thumbUrl || reg,
          regularUrl: reg,
          originalUrl: orig,
          tags: localWork.tags || [],
          pages: [{ thumb: localWork.thumbUrl || reg, regular: reg, large: reg, original: orig }]
        };
      } else {
        let fetchedJson = null;
        // 1) Try Chrome Userscript Bridge FIRST so logged-in Pixiv sessions load R-18 originals, multi-page, description & upload time directly!
        if (state.bridgeFetchAvailable && typeof window._pixezBridgeFetch === 'function') {
          try {
            const br = await window._pixezBridgeFetch(
              `https://www.pixiv.net/ajax/illust/${encodeURIComponent(illustId)}?lang=zh`,
              { timeout: 10000 }
            );
            if (signal.aborted) return;
            const b = br?.ok && br.json && !br.json.error ? br.json.body : null;
            if (b) {
              const singleOrig = b.urls?.original || '';
              const singleReg = b.urls?.regular || '';
              const singleThumb = b.urls?.thumb || b.urls?.small || '';
              let pages = [];
              if (Number(b.pageCount || 1) > 1 || (!singleOrig && singleReg)) {
                const pr = await window._pixezBridgeFetch(
                  `https://www.pixiv.net/ajax/illust/${encodeURIComponent(illustId)}/pages?lang=zh`,
                  { timeout: 10000 }
                );
                if (signal.aborted) return;
                if (pr?.ok && Array.isArray(pr.json?.body)) {
                  pages = pr.json.body
                    .map((p) => ({
                      thumb: p.urls?.thumb_mini || p.urls?.small || singleThumb,
                      regular: p.urls?.regular || '',
                      large: p.urls?.regular || '',
                      original: p.urls?.original || p.urls?.regular || ''
                    }))
                    .filter((p) => p.original || p.regular);
                }
              } else if (singleOrig || singleReg) {
                pages = [{ thumb: singleThumb, regular: singleReg || singleOrig, large: singleReg || singleOrig, original: singleOrig || singleReg }];
              }
              const tags = (b.tags?.tags || []).map((t) => t.tag).filter(Boolean);
              if (singleOrig || singleReg || pages.length > 0) {
                fetchedJson = {
                  id: String(b.illustId || b.id || illustId),
                  title: b.illustTitle || b.title || '',
                  description: b.illustComment || b.description || '',
                  createDate: b.createDate || b.uploadDate || '',
                  userName: b.userName || '',
                  userId: String(b.userId || ''),
                  width: b.width || 0,
                  height: b.height || 0,
                  pageCount: b.pageCount || pages.length || 1,
                  illustType: b.illustType || 0,
                  xRestrict: Number(b.xRestrict || 0),
                  isAi: b.aiType === 2,
                  bookmarkCount: b.bookmarkCount || 0,
                  viewCount: b.viewCount || 0,
                  thumbUrl: singleThumb,
                  regularUrl: singleReg || pages[0]?.regular || '',
                  originalUrl: singleOrig || pages[0]?.original || singleReg || '',
                  tags,
                  pages
                };
              }
            }
          } catch (_) {}
        }

        // 2) Fallback to API proxy (/api/illust/detail -> Web AJAX + HibiAPI)
        if (signal.aborted) return;
        if (!fetchedJson) {
          try {
            const resp = await apiFetch(`/api/illust/detail?id=${encodeURIComponent(illustId)}`, {
              signal, headers: state.cookie ? { 'X-Pixiv-Cookie': state.cookie } : {}
            });
            const rawJson = await resp.json();
            if (resp.ok && !rawJson.error) {
              fetchedJson = rawJson.data || rawJson;
            }
          } catch (_) {}
        }

        if (signal.aborted) return;
        const hasFetchedMedia = Boolean(
          fetchedJson &&
            (fetchedJson.originalUrl ||
              fetchedJson.regularUrl ||
              fetchedJson.largeUrl ||
              (Array.isArray(fetchedJson.pages) && fetchedJson.pages.some((p) => p && (p.original || p.regular || p.large))))
        );
        if (fetchedJson && hasFetchedMedia) {
          json = {
            ...fetchedJson,
            createDate: fetchedJson.createDate || fetchedJson.uploadDate || (localWork && localWork.createDate) || ''
          };
        } else if (localWork && (localWork.originalUrl || localWork.regularUrl || localWork.largeUrl || localWork.thumbUrl)) {
          const fallbackReg = localWork.regularUrl || localWork.largeUrl || localWork.originalUrl || localWork.thumbUrl || '';
          const fallbackOrig = localWork.originalUrl || fallbackReg;
          json = {
            ...(fetchedJson || {}),
            id: String(localWork.id),
            title: (fetchedJson && fetchedJson.title) || localWork.title || `Artwork #${localWork.id}`,
            description: (fetchedJson && fetchedJson.description) || '',
            createDate: (fetchedJson && (fetchedJson.createDate || fetchedJson.uploadDate)) || localWork.createDate || '',
            userName: (fetchedJson && fetchedJson.userName) || localWork.userName || '',
            userId: (fetchedJson && fetchedJson.userId) || localWork.userId || '',
            width: (fetchedJson && fetchedJson.width) || localWork.width || 0,
            height: (fetchedJson && fetchedJson.height) || localWork.height || 0,
            pageCount: (fetchedJson && fetchedJson.pageCount) || localWork.pageCount || 1,
            illustType: (fetchedJson && fetchedJson.illustType) ?? localWork.illustType ?? 0,
            isAi: Boolean((fetchedJson && fetchedJson.isAi) || localWork.isAi),
            bookmarkCount: (fetchedJson && (fetchedJson.totalBookmarks ?? fetchedJson.bookmarkCount)) || localWork.bookmarkCount || 0,
            viewCount: (fetchedJson && (fetchedJson.totalView ?? fetchedJson.viewCount)) || 0,
            thumbUrl: localWork.thumbUrl || fallbackReg,
            regularUrl: fallbackReg,
            originalUrl: fallbackOrig,
            tags: (fetchedJson && Array.isArray(fetchedJson.tags) && fetchedJson.tags.length ? fetchedJson.tags : localWork.tags) || [],
            pages: [{ thumb: localWork.thumbUrl || fallbackReg, regular: fallbackReg, large: fallbackReg, original: fallbackOrig }]
          };
        } else {
          throw new Error('无法读取该作品的高清原图地址，请点击「打开原网页」查看');
        }
        json.source = 'pixiv';
        json.externalUrl = `https://www.pixiv.net/artworks/${encodeURIComponent(json.id)}`;
      }

      const srcMeta = SOURCE_META[json.source || 'pixiv'] || SOURCE_META.pixiv;
      if (signal.aborted) return;
      state.viewer.illust = json;
      state.viewer.pageIndex = 0;
      state.viewer.useOriginal = false;

      const formattedTime = formatViewerDateTime(json.createDate);
      $('viewerTitle').textContent = json.title || `Artwork #${json.id}`;
      const timeMetaPart = formattedTime ? ` // 投稿: ${formattedTime}` : '';
      const dimText = json.width && json.height ? ` // ${json.width}×${json.height}` : '';
      $('viewerMetaSubtitle').textContent = `[${srcMeta.label}] ID: ${json.id} // 画师: ${json.userName || 'Unknown'}${timeMetaPart}${dimText}`;
      $('viewerOpenPixivBtn').href = json.externalUrl || `https://www.pixiv.net/artworks/${encodeURIComponent(json.id)}`;
      $('viewerOpenPixivBtn').textContent = `在 ${srcMeta.label} 打开原网页 ↗`;

      $('viewerStatsBox').innerHTML = `
        <div class="ins-stat-box"><span class="ins-stat-label">${json.source === 'pixiv' ? '收藏数' : '热度/评分'}</span><strong class="ins-stat-val">★ ${Number(json.totalBookmarks ?? json.bookmarkCount ?? 0).toLocaleString()}</strong></div>
        <div class="ins-stat-box"><span class="ins-stat-label">浏览量</span><strong class="ins-stat-val">${Number(json.totalView ?? json.viewCount ?? 0).toLocaleString()}</strong></div>
        <div class="ins-stat-box"><span class="ins-stat-label">投稿时间</span><strong class="ins-stat-val">${escapeHtml(formattedTime || '未知时间')}</strong></div>
        <div class="ins-stat-box"><span class="ins-stat-label">页数 / 类型 / AI</span><strong class="ins-stat-val">${json.pageCount || 1}P · ${json.illustType === 2 ? '动图' : (json.illustType === 1 ? '漫画' : '插画')} · ${json.isAi ? 'AI' : '手绘'}${json.xRestrict === 2 ? ' · R-18G' : (json.xRestrict === 1 ? ' · R-18' : '')}</strong></div>
      `;

      // Fire non-blocking comments loader immediately!
      loadIllustComments(json.id, json.source || 'pixiv', false);

      $('viewerTagsList').innerHTML = (json.tags || [])
        .map((t) => `<span class="third-tag-card" data-viewer-tag="${escapeHtml(t)}">#${escapeHtml(t)}</span>`)
        .join('');

      $('viewerTagsList').querySelectorAll('[data-viewer-tag]').forEach((pill) => {
        pill.addEventListener('click', () => {
          const nextTag = pill.dataset.viewerTag;
          endViewerSession();
          $('tagSearchInput').value = nextTag;
          hideAutocomplete();
          $('queryConsolePanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          showToast(`已填入目标标签 [${nextTag}]，请确认采集深度后点击「开始采样」`);
        });
      });

      $('viewerDescriptionBox').innerHTML = json.description || '<em>该作品无简介说明</em>';

      const thumbStrip = $('viewerThumbStrip');
      const pages = json.pages || [];
      if (pages.length > 1) {
        thumbStrip.innerHTML = pages
          .map(
            (p, idx) => `
            <div class="viewer-thumb-item clean-optical-media ${idx === 0 ? 'active' : ''}" data-page-idx="${idx}" title="第 ${idx + 1} / ${pages.length} 页">
              <img class="clean-optical-media" loading="lazy" src="${proxyImg(p.square_medium || p.thumb || p.medium || p.large || p.regular || p.original)}" alt="P${idx + 1}" />
              <span class="viewer-thumb-item__idx">${idx + 1}</span>
            </div>
          `
          )
          .join('');
        thumbStrip.querySelectorAll('[data-page-idx]').forEach((th) => {
          th.addEventListener('click', () => {
            state.viewer.pageIndex = parseInt(th.dataset.pageIdx, 10) || 0;
            updateViewerPage();
          });
        });
      } else {
        thumbStrip.innerHTML = '';
        thumbStrip.classList.add('hidden');
      }

      if (json.source === 'pixiv' && json.illustType === 2) {
        const coverUrl = json.originalUrl || json.regularUrl || json.largeUrl || json.pages?.[0]?.original || json.pages?.[0]?.large || '';
        const coverExt = sanitizeMediaExt(coverUrl, 'jpg');
        setViewerDownloadButton(
          $('viewerDownloadCurrentBtn'),
          coverUrl,
          `pixiv_${json.id}_ugoira_cover.${coverExt}`,
          coverUrl ? '下载动图高清封面' : '暂无可下载原图'
        );
        await playUgoiraInViewer(json.id, session);
      } else {
        $('viewerDownloadUgoiraZipBtn').classList.add('hidden');
        updateViewerPage();
      }
    } catch (err) {
      if (signal.aborted) return;
      $('viewerTitle').textContent = '作品加载失败';
      $('viewerPageIndicator').textContent = '—';
      $('viewerQualityToggleBtn').textContent = '画质不可用';
      loading.classList.add('hidden');
      clearViewerDownloadButton($('viewerDownloadCurrentBtn'), '原图解析失败');
      showToast(`看图加载失败: ${err.message}`);
    }
  }

  function updateViewerPage() {
    const ill = state.viewer.illust;
    if (!ill) return;
    const pages = ill.pages || [];
    const page = pages[state.viewer.pageIndex] || {
      large: ill.largeUrl || ill.regularUrl || ill.thumbUrl,
      original: ill.originalUrl || ill.largeUrl || ill.regularUrl || ill.thumbUrl
    };

    const total = pages.length || 1;
    setViewerControls(total);

    let activeThumbEl = null;
    document.querySelectorAll('#viewerThumbStrip .viewer-thumb-item').forEach((el, idx) => {
      const isAct = idx === state.viewer.pageIndex;
      el.classList.toggle('active', isAct);
      if (isAct) activeThumbEl = el;
    });
    if (activeThumbEl && typeof activeThumbEl.scrollIntoView === 'function') {
      activeThumbEl.scrollIntoView({ block: 'nearest' });
    }

    const regUrl = page.large || page.regular || page.medium || page.original || ill.regularUrl || ill.thumbUrl || '';
    const origUrl = page.original || regUrl;
    const targetUrl = state.viewer.useOriginal ? origUrl : regUrl;
    const mainImg = $('viewerMainImg');
    const loading = $('viewerLoadingOverlay');
    loading.classList.remove('hidden');

    mainImg.onload = () => loading.classList.add('hidden');
    mainImg.onerror = () => {
      const fb = directFallbackImg(targetUrl);
      if (fb && mainImg.src !== fb) {
        mainImg.src = fb;
      } else {
        loading.classList.add('hidden');
      }
    };
    if (targetUrl) {
      const nextSrc = proxyImg(targetUrl);
      if (mainImg.getAttribute('src') === nextSrc && mainImg.complete && mainImg.naturalWidth > 0) {
        loading.classList.add('hidden');
      } else {
        mainImg.src = nextSrc;
        if (mainImg.complete && mainImg.naturalWidth > 0) {
          loading.classList.add('hidden');
        }
      }
    } else {
      mainImg.removeAttribute('src');
      loading.classList.add('hidden');
    }

    const dlUrl = origUrl;
    const ext = sanitizeMediaExt(dlUrl, 'jpg');
    const srcPrefix = (ill.source || 'pixiv').replace(/[^a-z0-9_-]/gi, '');
    setViewerDownloadButton(
      $('viewerDownloadCurrentBtn'),
      dlUrl,
      `${srcPrefix}_${ill.id}_p${state.viewer.pageIndex}.${ext}`,
      dlUrl ? (ill.illustType === 2 ? '下载动图高清封面' : '下载当前页高清原图') : '暂无可下载原图'
    );
  }

  async function playUgoiraInViewer(illustId, session) {
    const { signal } = session;
    const loading = $('viewerLoadingOverlay');
    const mainImg = $('viewerMainImg');
    const canvas = $('viewerUgoiraCanvas');
    const gifBtn = $('viewerDownloadUgoiraGifBtn');

    try {
      const resp = await apiFetch(`/api/illust/ugoira?id=${encodeURIComponent(illustId)}`, {
        signal, headers: state.cookie ? { 'X-Pixiv-Cookie': state.cookie } : {}
      });
      const rawData = await resp.json();
      if (signal.aborted) return;
      const data = rawData.data || rawData;
      const playZipUrl = data.zipUrl || data.originalZipUrl || '';
      const dlZipUrl = data.originalZipUrl || data.zipUrl || '';
      if (resp.ok && !rawData.error && dlZipUrl) {
        const zipBtn = $('viewerDownloadUgoiraZipBtn');
        zipBtn.classList.remove('hidden');
        setViewerDownloadButton(zipBtn, dlZipUrl, `pixiv_ugoira_${illustId}.zip`, '下载 Ugoira 动图帧 ZIP');
      }

      let frameSources = [];
      // Own URLs before decoding, so closing mid-load releases them too.
      const createdObjUrls = state.viewer.ugoiraObjectUrls = [];
      if (resp.ok && !rawData.error && Array.isArray(data.frames) && data.frames.length > 0) {
        frameSources = data.frames.map((f) => ({ src: f.dataUrl, delay: f.delay || 50 }));
      } else if (resp.ok && !rawData.error && playZipUrl && Array.isArray(data.framesMeta) && data.framesMeta.length > 0) {
        // Cloud / Cloudflare Pages mode: fetch Ugoira ZIP via CORS proxy and unpack frames directly in browser!
        const proxyZipHref = downloadImgUrl(playZipUrl, `pixiv_ugoira_${illustId}.zip`);
        let zipBuf = null;
        for (const candidateUrl of [proxyZipHref, directFallbackImg(playZipUrl)]) {
          if (signal.aborted) return;
          if (!candidateUrl) continue;
          try {
            const zRes = await fetch(candidateUrl, {
              signal, headers: { Accept: 'application/zip,application/octet-stream,*/*' }
            });
            const ct = (zRes.headers.get('content-type') || '').toLowerCase();
            if (zRes.ok && !ct.includes('text/html') && !ct.includes('application/json')) {
              const ab = await zRes.arrayBuffer();
              if (ab.byteLength > 100 && new DataView(ab).getUint32(0, true) === 0x04034b50) {
                zipBuf = ab;
                break;
              }
            }
          } catch (_) {}
        }
        if (zipBuf) {
          if (signal.aborted) return;
          const fileMap = await unpackZipEntriesInBrowser(zipBuf, signal);
          if (signal.aborted) return;
          for (const fm of data.framesMeta) {
            const bytes = fileMap.get(fm.file);
            if (!bytes) continue;
            const mime = /\.png$/i.test(fm.file) ? 'image/png' : 'image/jpeg';
            const objUrl = URL.createObjectURL(new Blob([bytes], { type: mime }));
            createdObjUrls.push(objUrl);
            frameSources.push({ src: objUrl, delay: Number(fm.delay) || 50 });
          }
        }
      }

      if (signal.aborted) return;
      if (!frameSources.length) {
        stopUgoiraTimer();
        updateViewerPage();
        return;
      }

      const images = await Promise.all(
        frameSources.map(
          (f) =>
            new Promise((resolve) => {
              const img = new Image();
              img.onload = () => resolve({ img, delay: f.delay || 50 });
              img.onerror = () => resolve(null);
              img.src = f.src;
            })
        )
      );

      if (signal.aborted) return;
      const validFrames = images.filter(Boolean);
      if (validFrames.length === 0 || String(state.viewer.illust?.id || '') !== String(illustId)) {
        stopUgoiraTimer();
        if (String(state.viewer.illust?.id || '') === String(illustId)) updateViewerPage();
        return;
      }

      state.viewer.ugoiraFrames = validFrames;
      state.viewer.ugoiraIllustId = String(illustId);
      if (gifBtn) {
        gifBtn.classList.remove('hidden');
        gifBtn.disabled = false;
        gifBtn.textContent = `合成并下载动图 GIF (${validFrames.length}帧)`;
      }

      canvas.width = validFrames[0].img.naturalWidth || 800;
      canvas.height = validFrames[0].img.naturalHeight || 800;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('动画画布不可用');
      setViewerControls(0, validFrames.length);

      mainImg.classList.add('hidden');
      canvas.classList.remove('hidden');
      loading.classList.add('hidden');

      let fIdx = 0;
      function renderFrame() {
        if (signal.aborted || document.hidden) return;
        const frame = validFrames[fIdx];
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(frame.img, 0, 0);
        // A single decodable frame is complete. If decoding ended in a
        // hidden tab we still draw exactly once on the first resume.
        if (validFrames.length === 1) {
          session.renderFrame = null;
          return;
        }
        fIdx = (fIdx + 1) % validFrames.length;
        state.viewer.ugoiraTimer = setTimeout(renderFrame, frame.delay);
      }
      session.renderFrame = renderFrame;
      renderFrame();
    } catch (_) {
      if (signal.aborted) return;
      session.renderFrame = null;
      stopUgoiraTimer();
      canvas.classList.add('hidden');
      mainImg.classList.remove('hidden');
      updateViewerPage();
    }
  }

  // =========================================================================
  // 9. PRE-FLIGHT TOTAL COUNT + MULTI-CHUNK STREAMING SAMPLING ENGINE (v4.3)
  // =========================================================================
  function hidePreflightBanner() {
    state.pendingPreflight = null;
    state.pendingCacheHit = null;
    $('preflightNoticeBar')?.classList.add('hidden');
    $('preflightConfirmActions')?.classList.add('hidden');
    $('preflightResumeActions')?.classList.add('hidden');
    $('preflightCacheHitActions')?.classList.add('hidden');
  }

  function showPreflightBanner(text, needsConfirm = false, showResume = false, cacheHitOpts = null) {
    const bar = $('preflightNoticeBar');
    const textEl = $('preflightNoticeText');
    const acts = $('preflightConfirmActions');
    const resActs = $('preflightResumeActions');
    const cacheActs = $('preflightCacheHitActions');
    if (!bar || !textEl) return;
    textEl.textContent = text;
    bar.classList.remove('hidden');
    if (acts) acts.classList.toggle('hidden', !needsConfirm);
    if (resActs) resActs.classList.toggle('hidden', !showResume);
    if (cacheActs) {
      const showCache = Boolean(cacheHitOpts);
      cacheActs.classList.toggle('hidden', !showCache);
      if (showCache) {
        const useBtn = $('preflightUseCacheBtn');
        const resumeBtn = $('preflightCacheResumeBtn');
        const forceBtn = $('preflightForceRefreshBtn');
        if (useBtn) {
          useBtn.classList.toggle('hidden', !cacheHitOpts.showUse);
          useBtn.classList.toggle('t-btn--primary', cacheHitOpts.primaryAction === 'use');
          if (cacheHitOpts.useLabel) useBtn.textContent = cacheHitOpts.useLabel;
        }
        if (resumeBtn) {
          resumeBtn.classList.toggle('hidden', !cacheHitOpts.showResume);
          resumeBtn.classList.toggle('t-btn--primary', cacheHitOpts.primaryAction !== 'use');
          if (cacheHitOpts.resumeLabel) resumeBtn.textContent = cacheHitOpts.resumeLabel;
        }
        if (forceBtn && cacheHitOpts.forceLabel) {
          forceBtn.textContent = cacheHitOpts.forceLabel;
        }
      }
    }
  }

  const _danbooruQueriedTags = new Set();
  const _pixivTransQueriedTags = new Set();
  const _pixivFetchedIllustIds = new Set();
  let _visibleEnrichTimer = null;

  function persistPixivTransCache() {
    try {
      const entries = Object.entries(state.pixivTransCache || {});
      const trimmed = entries.length > 4000 ? Object.fromEntries(entries.slice(-4000)) : state.pixivTransCache;
      localStorage.setItem('pixez_pixiv_trans_cache_v1', JSON.stringify(trimmed));
    } catch (_) {}
  }

  // Pixiv Web /ajax/search/artworks only fills body.tagTranslation for ~30 tags/page, whereas
  // Pixiv's /ajax/illust/<id>?lang=zh returns Pixiv's official ZH/EN translation for 100% of tags on that work.
  // We use greedy set-cover over sampled artworks (max 4~6 tiny JSON calls) to recover official Pixiv translations!
  async function enrichPixivOfficialTranslations(targetTags, maxIllusts = 4) {
    if (!state.bridgeFetchAvailable || typeof window._pixezBridgeFetch !== 'function') return;
    const ds = state.rawDataset;
    if (!ds || ds.source !== 'pixiv' || !Array.isArray(ds.artworks) || !ds.artworks.length) return;
    const transLookup = ds.translations || (ds.translations = {});
    const needed = new Set();
    for (const t of targetTags || []) {
      if (!t || /\d+users入り$/i.test(t) || /^[a-z0-9_\-.\s]+$/i.test(t)) continue;
      if (transLookup[t] || state.pixivTransCache[t] || _pixivTransQueriedTags.has(t)) continue;
      needed.add(t);
    }
    if (!needed.size) return;
    for (const t of needed) _pixivTransQueriedTags.add(t);

    // Greedy set-cover: pick up to maxIllusts artworks covering the maximum number of missing tags
    const pickedIds = [];
    const remaining = new Set(needed);
    for (let k = 0; k < maxIllusts && remaining.size > 0; k++) {
      let bestId = '';
      let bestCover = 0;
      for (const w of ds.artworks) {
        const wid = String(w?.id || '');
        if (!wid || !/^\d+$/.test(wid) || _pixivFetchedIllustIds.has(wid)) continue;
        const wTags = w.tags;
        if (!Array.isArray(wTags) || !wTags.length) continue;
        let hit = 0;
        for (let i = 0; i < wTags.length; i++) {
          if (remaining.has(wTags[i])) hit++;
        }
        if (hit > bestCover) {
          bestCover = hit;
          bestId = wid;
          if (hit >= Math.min(remaining.size, 8)) break;
        }
      }
      if (!bestId || bestCover === 0) break;
      pickedIds.push(bestId);
      _pixivFetchedIllustIds.add(bestId);
      const pickedWork = ds.artworks.find((w) => String(w?.id || '') === bestId);
      if (pickedWork && Array.isArray(pickedWork.tags)) {
        for (const t of pickedWork.tags) remaining.delete(t);
      }
    }
    if (!pickedIds.length) return;

    let added = 0;
    await Promise.all(
      pickedIds.map(async (wid) => {
        try {
          const r = await window._pixezBridgeFetch(
            `https://www.pixiv.net/ajax/illust/${encodeURIComponent(wid)}?lang=zh`,
            { timeout: 8000 }
          );
          const list = r?.json?.body?.tags?.tags;
          if (!Array.isArray(list)) return;
          for (const item of list) {
            const tagName = String(item?.tag || '').trim();
            if (!tagName) continue;
            const trObj = item?.translation || {};
            const tr = String(trObj.zh || trObj.zh_tw || trObj.en || item?.romaji || '').trim();
            if (tr && tr.toLowerCase() !== tagName.toLowerCase()) {
              if (!transLookup[tagName]) {
                transLookup[tagName] = tr;
                added++;
              }
              state.pixivTransCache[tagName] = tr;
            }
          }
        } catch (_) {}
      })
    );
    if (added > 0) {
      persistPixivTransCache();
      recomputeAndRender();
    }
  }

  function scheduleVisibleDanbooruEnrich(visibleItems) {
    if (!Array.isArray(visibleItems) || !visibleItems.length) return;
    const src = state.rawDataset?.source || state.source || 'pixiv';
    if (!['pixiv', 'safebooru', 'zerochan', 'rule34'].includes(src)) return;
    const missingDb = [];
    const missingPixiv = [];
    const transLookup = state.rawDataset?.translations || {};
    for (const item of visibleItems) {
      const t = item?.tag;
      if (!t || /\d+users入り$/i.test(t) || /\s/.test(t)) continue;
      if (!state.danbooruCache[t] && !_danbooruQueriedTags.has(t) && missingDb.length < 75) {
        missingDb.push(t);
      }
      if (
        src === 'pixiv' &&
        !transLookup[t] &&
        !state.pixivTransCache[t] &&
        !_pixivTransQueriedTags.has(t) &&
        missingPixiv.length < 40
      ) {
        missingPixiv.push(t);
      }
    }
    if (!missingDb.length && !missingPixiv.length) return;
    if (_visibleEnrichTimer) clearTimeout(_visibleEnrichTimer);
    _visibleEnrichTimer = setTimeout(() => {
      _visibleEnrichTimer = null;
      if (missingDb.length) enrichTagListViaDanbooru(missingDb);
      if (missingPixiv.length) enrichPixivOfficialTranslations(missingPixiv, 4);
    }, 220);
  }

  async function enrichTagListViaDanbooru(tagList) {
    const todo = [];
    for (const t of tagList || []) {
      if (!t || /\d+users入り$/i.test(t) || /\s/.test(t)) continue;
      if (state.danbooruCache[t] || _danbooruQueriedTags.has(t)) continue;
      _danbooruQueriedTags.add(t);
      todo.push(t);
    }
    if (!todo.length) return;
    let map = {};
    try {
      const r = await apiFetch('/api/danbooru/enrich', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tags: todo.slice(0, 100) })
      });
      if (r.ok) {
        const d = await r.json();
        if (d && d.danbooruMap) map = d.danbooruMap;
      }
    } catch (_) {}

    // Direct-browser CORS enrichment (danbooru.donmai.us returns Access-Control-Allow-Origin: *)
    const stillMissing = todo.filter((t) => !map[t]);
    if (stillMissing.length > 0) {
      try {
        const chunks = [];
        for (let i = 0; i < stillMissing.length; i += 25) chunks.push(stillMissing.slice(i, i + 25));
        await Promise.all(
          chunks.map(async (chunk) => {
            // Also include stripped parenthetical stems like `エクアル(プリキュア)` -> `エクアル`
            const expandedTerms = new Set(chunk);
            for (const t of chunk) {
              const stem = t.replace(/[（(][^）)]+[）)]$/, '').trim();
              if (stem && stem !== t && stem.length >= 2) expandedTerms.add(stem);
            }
            const qs = new URLSearchParams({
              'search[other_names_include_any]': Array.from(expandedTerms).join(' '),
              limit: '100',
              only: 'title,other_names,tag[name,category,post_count]'
            });
            const r = await fetch(`https://danbooru.donmai.us/wiki_pages.json?${qs.toString()}`);
            if (!r.ok) return;
            const items = await r.json();
            if (!Array.isArray(items)) return;
            for (const pixTag of chunk) {
              const lp = pixTag.toLowerCase();
              const stemLow = pixTag.replace(/[（(][^）)]+[）)]$/, '').trim().toLowerCase();
              let best = null;
              for (const item of items) {
                const others = Array.isArray(item.other_names) ? item.other_names : [];
                const exactHit = others.some((n) => String(n).toLowerCase() === lp) || String(item.title || '').toLowerCase() === lp;
                const stemHit = !exactHit && stemLow && stemLow !== lp && others.some((n) => String(n).toLowerCase() === stemLow);
                if (exactHit || stemHit) {
                  const pc = Number(item.tag?.post_count || 0) + (exactHit ? 100000000 : 0);
                  if (!best || pc > best.sortScore) {
                    const code = Number(item.tag?.category ?? 0);
                    // Extract a Chinese alias from other_names if available (Hanzi without Kana)
                    const zhAlias = others.find((n) => {
                      const ns = String(n || '').trim();
                      return ns && ns !== pixTag && /[\u4E00-\u9FFF]/.test(ns) && !/[\u3040-\u30FF]/.test(ns);
                    }) || '';
                    best = {
                      danbooruTag: item.title || item.tag?.name || '',
                      category: code === 4 ? 'character' : code === 3 ? 'series_ip' : (code === 1 || code === 5 ? 'meta_general' : 'attribute_xp'),
                      postCount: Number(item.tag?.post_count || 0),
                      zhAlias,
                      sortScore: pc
                    };
                  }
                }
              }
              if (best && best.danbooruTag) {
                map[pixTag] = {
                  danbooruTag: best.danbooruTag,
                  category: best.category,
                  postCount: best.postCount,
                  ...(best.zhAlias ? { zhAlias: best.zhAlias } : {})
                };
              }
            }
          })
        );
      } catch (_) {}
    }

    if (Object.keys(map).length > 0) {
      Object.assign(state.danbooruCache, map);
      persistDanbooruCache();
      if (state.rawDataset) {
        state.rawDataset.danbooruMap = { ...(state.rawDataset.danbooruMap || {}), ...map };
        state.rawDataset.translations = state.rawDataset.translations || {};
        for (const [k, v] of Object.entries(map)) {
          if (v.zhAlias && !state.rawDataset.translations[k]) {
            state.rawDataset.translations[k] = v.zhAlias;
          }
        }
      }
      recomputeAndRender();
    }
  }

  async function enrichTopTagsViaDanbooru(works, primaryTag) {
    const counts = new Map();
    const normPrimary = String(primaryTag || '').toLowerCase();
    for (const w of works) {
      for (const t of w.tags || []) {
        if (!t || t.toLowerCase() === normPrimary || /\d+users入り$/i.test(t) || /\s/.test(t)) continue;
        if (state.danbooruCache[t] || state.rawDataset?.nativeTagCategories?.[t]) continue;
        counts.set(t, (counts.get(t) || 0) + 1);
      }
    }
    const topUncached = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 300)
      .map(([t]) => t);
    if (topUncached.length) {
      await enrichTagListViaDanbooru(topUncached);
    }
    if (state.rawDataset?.source === 'pixiv' && state.bridgeFetchAvailable) {
      const topUntranslated = Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 80)
        .map(([t]) => t);
      await enrichPixivOfficialTranslations(topUntranslated, 6);
    }
  }

  // =========================================================================
  // 9A. 1GB LOCAL SEGMENTED CACHE (IndexedDB: pixez_pulse_cache_v1)
  // =========================================================================
  const PulseCacheDB = (() => {
    const DB_NAME = 'pixez_pulse_cache_v1';
    const STORE = 'datasets';
    let dbPromise = null;

    function open() {
      if (dbPromise) return dbPromise;
      dbPromise = new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB unavailable'));
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE)) {
            db.createObjectStore(STORE, { keyPath: 'key' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      return dbPromise;
    }

    async function getAll() {
      try {
        const db = await open();
        return await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE, 'readonly');
          const req = tx.objectStore(STORE).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => reject(req.error);
        });
      } catch (_) {
        return [];
      }
    }

    async function get(key) {
      try {
        const db = await open();
        return await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE, 'readonly');
          const req = tx.objectStore(STORE).get(key);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => reject(req.error);
        });
      } catch (_) {
        return null;
      }
    }

    async function remove(key) {
      try {
        const db = await open();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).delete(key);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (_) {}
    }

    async function clearAll() {
      try {
        const db = await open();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).clear();
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (_) {}
    }

    async function putWithEviction(record, maxBytes) {
      try {
        const approxBytes = new Blob([JSON.stringify(record)]).size;
        record.bytes = approxBytes;
        record.updatedAt = Date.now();
        const existing = await getAll();
        let totalBytes = approxBytes + existing.filter((r) => r.key !== record.key).reduce((s, r) => s + (r.bytes || 0), 0);
        if (maxBytes > 0 && totalBytes > maxBytes) {
          const oldest = existing.filter((r) => r.key !== record.key).sort((a, b) => (a.updatedAt || 0) - (b.updatedAt || 0));
          for (const old of oldest) {
            if (totalBytes <= maxBytes) break;
            await remove(old.key);
            totalBytes -= old.bytes || 0;
          }
        }
        const db = await open();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(record);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      } catch (_) {}
    }

    return { getAll, get, remove, del: remove, clearAll, putWithEviction };
  })();

  function makeCacheKey(source, tag, mode) {
    return `${String(source || 'pixiv').toLowerCase()}::${String(tag || '').trim().toLowerCase()}::${mode || 'all'}`;
  }

  // Bidirectional Date-Interval Set Calculus for Local Cache (Forward 0ms Slice & Reverse Complement Gap Crawl)
  function shiftYmdDate(ymd, deltaDays) {
    if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return '';
    const ts = Date.parse(`${ymd}T00:00:00Z`) + deltaDays * 86400000;
    return Number.isFinite(ts) ? new Date(ts).toISOString().slice(0, 10) : '';
  }

  function normalizeDateIntervals(ranges) {
    if (!Array.isArray(ranges) || !ranges.length) return [];
    const valid = [];
    for (const r of ranges) {
      if (!Array.isArray(r) || r.length < 2) continue;
      let [s, e] = [String(r[0] || '').slice(0, 10), String(r[1] || '').slice(0, 10)];
      if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || !/^\d{4}-\d{2}-\d{2}$/.test(e)) continue;
      if (s > e) { const t = s; s = e; e = t; }
      valid.push([s, e]);
    }
    if (!valid.length) return [];
    valid.sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));
    const merged = [valid[0].slice()];
    for (let i = 1; i < valid.length; i++) {
      const cur = merged[merged.length - 1];
      const nxt = valid[i];
      const curPlus1 = shiftYmdDate(cur[1], 1);
      if (nxt[0] <= cur[1] || (curPlus1 && nxt[0] <= curPlus1)) {
        if (nxt[1] > cur[1]) cur[1] = nxt[1];
      } else {
        merged.push(nxt.slice());
      }
    }
    return merged;
  }

  function formatIntervalsLabel(ranges) {
    const norm = normalizeDateIntervals(ranges);
    if (!norm.length) return '';
    return norm
      .map(([s, e]) => (s <= '2007-09-01' ? `最早~${e}` : `${s}~${e}`))
      .join(', ');
  }

  function inferCacheCoveredIntervals(rec) {
    if (!rec || !Array.isArray(rec.artworks) || rec.artworks.length === 0) return [];
    let actualMax = String(rec.newestDate || '').slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(actualMax)) actualMax = '';
    for (let i = 0; i < rec.artworks.length; i++) {
      const d = String(rec.artworks[i]?.createDate || '').slice(0, 10);
      if (/^\d{4}-\d{2}-\d{2}$/.test(d) && (!actualMax || d > actualMax)) actualMax = d;
    }
    const intervals = Array.isArray(rec.coveredRanges) ? rec.coveredRanges.slice() : [];
    const tot = Number(rec.pixivTotal || 0);
    const ratioComplete = tot > 0 && !rec.dateRange && rec.artworks.length >= Math.floor(tot * 0.92);
    if ((!rec.hasMore && !rec.dateRange) || (!rec.hasMore && ratioComplete)) {
      if (actualMax) intervals.push(['2007-01-01', actualMax]);
    } else if (!rec.hasMore && rec.dateRange && typeof rec.dateRange === 'string' && rec.dateRange.includes('~')) {
      const [rs, re] = rec.dateRange.split('~');
      const s = /^\d{4}-\d{2}-\d{2}$/.test(rs || '') ? rs : '2007-01-01';
      const e = /^\d{4}-\d{2}-\d{2}$/.test(re || '') ? re : actualMax;
      if (s && e) intervals.push([s, e]);
    }
    return normalizeDateIntervals(intervals);
  }

  function subtractDateIntervals(targetStart, targetEnd, coveredRanges, preferDesc = true) {
    const tS = /^\d{4}-\d{2}-\d{2}$/.test(targetStart || '') ? targetStart : '2007-09-01';
    const tE = /^\d{4}-\d{2}-\d{2}$/.test(targetEnd || '')
      ? targetEnd
      : new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
    if (tS > tE) return [];
    const cov = normalizeDateIntervals(coveredRanges);
    if (!cov.length) return [[tS, tE]];
    const gaps = [];
    let cur = tS;
    for (const [cs, ce] of cov) {
      if (ce < cur) continue;
      if (cs > tE) break;
      if (cs > cur) {
        const gEnd = shiftYmdDate(cs, -1);
        if (gEnd && cur <= gEnd) gaps.push([cur, gEnd < tE ? gEnd : tE]);
      }
      const nextCur = shiftYmdDate(ce, 1);
      if (!nextCur || nextCur > tE) {
        cur = '';
        break;
      }
      cur = nextCur;
    }
    if (cur && cur <= tE) gaps.push([cur, tE]);
    if (preferDesc && gaps.length > 1) gaps.reverse();
    return gaps;
  }

  function filterWorksForQuerySlice(works, opts = {}) {
    if (!Array.isArray(works) || !works.length) return [];
    const { mode = 'all', type = 'all', startDate = '', endDate = '', order = 'date_d', limitWorks = 0 } = opts;
    const out = [];
    for (let i = 0; i < works.length; i++) {
      const w = works[i];
      if (!w || !w.id) continue;
      if (mode === 'r18' || mode === 'safe') {
        const isR18 = Number(w.xRestrict || 0) > 0 || (Array.isArray(w.tags) && w.tags.some((t) => /^r-?18g?$/i.test(String(t))));
        if (mode === 'r18' && !isR18) continue;
        if (mode === 'safe' && isR18) continue;
      }
      if (type && type !== 'all') {
        const it = Number(w.illustType ?? 0);
        if (type === 'illust' && it !== 0) continue;
        if (type === 'manga' && it !== 1) continue;
        if (type === 'ugoira' && it !== 2) continue;
        if (type === 'illust_and_ugoira' && it !== 0 && it !== 2) continue;
      }
      if (startDate || endDate) {
        const ymd = String(w.createDate || '').slice(0, 10);
        if (ymd && /^\d{4}-\d{2}-\d{2}$/.test(ymd)) {
          if (startDate && ymd < startDate) continue;
          if (endDate && ymd > endDate) continue;
        }
      }
      out.push(w);
    }
    if (order === 'popular_d') {
      out.sort((a, b) => (Number(b.bookmarkCount || 0) - Number(a.bookmarkCount || 0)) || String(b.createDate || '').localeCompare(String(a.createDate || '')));
    } else if (order === 'date') {
      out.sort((a, b) => String(a.createDate || '').localeCompare(String(b.createDate || '')) || (Number(a.id) - Number(b.id)));
    } else {
      out.sort((a, b) => String(b.createDate || '').localeCompare(String(a.createDate || '')) || (Number(b.id) - Number(a.id)));
    }
    return limitWorks > 0 && out.length > limitWorks ? out.slice(0, limitWorks) : out;
  }

  async function findCompatibleCacheRecord(source, primaryTag, altTag, mode, sMode, type, requireR18Capable) {
    const tagsToTry = [primaryTag];
    if (altTag && altTag.trim().toLowerCase() !== String(primaryTag || '').trim().toLowerCase()) {
      tagsToTry.push(altTag);
    }
    const modesToTry = mode === 'all' ? ['all'] : [mode, 'all'];
    let best = null;
    let bestScore = -1;
    for (const t of tagsToTry) {
      if (!t) continue;
      for (const m of modesToTry) {
        const rec = await PulseCacheDB.get(makeCacheKey(source, t, m));
        if (!rec || !Array.isArray(rec.artworks) || !rec.artworks.length) continue;
        const recSMode = rec.sMode || 's_tag';
        const recType = rec.type || 'all';
        if (recSMode !== sMode) continue;
        if (recType !== type && recType !== 'all') continue;
        if (requireR18Capable && Boolean(rec.totalBreakdown?.isSafeBaselineOnly)) continue;
        const cov = inferCacheCoveredIntervals(rec);
        const score = (cov.length > 0 ? 1000000 : 0) + rec.artworks.length + (m === mode ? 500 : 0);
        if (score > bestScore) {
          bestScore = score;
          best = rec;
        }
      }
    }
    return best;
  }

  async function refreshCacheBadge() {
    const records = await PulseCacheDB.getAll();
    if ($('cacheCountBadge')) $('cacheCountBadge').textContent = String(records.length);
    return records;
  }

  function formatCacheLimitLabel(mb) {
    if (!mb || mb <= 0) return '不限上限';
    if (mb >= 1024) return `${mb} MB (${(mb / 1024).toFixed(mb % 1024 === 0 ? 0 : 2)} GB)`;
    return `${mb} MB`;
  }

  async function renderCacheModal() {
    const records = (await refreshCacheBadge()).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const totalBytes = records.reduce((s, r) => s + (r.bytes || 0), 0);
    const usedMb = (totalBytes / (1024 * 1024)).toFixed(2);
    if ($('cacheUsageSummary')) {
      $('cacheUsageSummary').textContent = `本地已缓存 ${records.length} 份数据集 · 已占用 ${usedMb} MB / 上限 ${formatCacheLimitLabel(state.cacheLimitMb)}`;
    }
    const sel = $('cacheLimitMbSelect');
    const customInp = $('cacheLimitCustomInput');
    const presetValues = ['256', '512', '1024', '2048', '4096', '8192', '0'];
    if (sel) {
      sel.value = presetValues.includes(String(state.cacheLimitMb)) ? String(state.cacheLimitMb) : 'custom';
    }
    if (customInp) {
      customInp.value = String(state.cacheLimitMb);
    }
    const listEl = $('cacheRecordsList');
    if (!listEl) return;
    if (!records.length) {
      listEl.innerHTML = `<div class="empty-placeholder">暂无本地缓存记录（采样完成后会自动保存至本地 IndexedDB，支持断点分段续采与合并计算）</div>`;
      return;
    }
    listEl.innerHTML = records
      .map((rec) => {
        const srcLabel = (SOURCE_META[rec.source] || {}).label || rec.source;
        const cnt = (rec.artworks || []).length;
        const mb = ((rec.bytes || 0) / (1024 * 1024)).toFixed(2);
        const dt = rec.updatedAt ? new Date(rec.updatedAt).toLocaleString() : '';
        const covLabel = formatIntervalsLabel(inferCacheCoveredIntervals(rec));
        const dateHint = covLabel
          ? ` · 已覆盖 ${covLabel}`
          : (rec.oldestDate ? ` · 最早至 ${rec.oldestDate}` : '');
        const totalHint = rec.pixivTotal > 0 ? ` / 全站 ${Number(rec.pixivTotal).toLocaleString()}` : '';
        return `
          <div class="cache-record-card">
            <div class="cache-record-info">
              <div class="cache-record-title">[${escapeHtml(srcLabel)}] ${escapeHtml(rec.primaryTag)}</div>
              <div class="cache-record-meta">已缓存 ${cnt.toLocaleString()} 作${totalHint} · ${rec.pagesScanned || 1}页${dateHint} · ${mb} MB · ${escapeHtml(dt)}</div>
            </div>
            <div class="cache-record-actions">
              <button class="t-btn t-btn--sm t-btn--primary" data-cache-load="${escapeHtml(rec.key)}" type="button">载入计算</button>
              <button class="t-btn t-btn--sm" data-cache-resume="${escapeHtml(rec.key)}" type="button">续采下一段</button>
              <button class="t-btn t-btn--sm t-btn--danger" data-cache-del="${escapeHtml(rec.key)}" type="button">删除</button>
            </div>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('[data-cache-load]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const rec = await PulseCacheDB.get(btn.dataset.cacheLoad);
        if (!rec) return;
        state.source = SOURCE_META[rec.source] ? rec.source : 'pixiv';
        applySourceUI();
        $('tagSearchInput').value = rec.primaryTag || '';
        resetDatasetView();
        state.rawDataset = rec;
        if (rec.danbooruMap) Object.assign(state.danbooruCache, rec.danbooruMap);
        $('cacheModal')?.classList.add('hidden');
        recomputeAndRender();
        showToast(`已从本地缓存瞬间载入 [${rec.primaryTag}] (${(rec.artworks || []).length.toLocaleString()} 件作品)`);
      });
    });

    listEl.querySelectorAll('[data-cache-resume]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const rec = await PulseCacheDB.get(btn.dataset.cacheResume);
        if (!rec) return;
        $('cacheModal')?.classList.add('hidden');
        executeAnalysis(rec.primaryTag, {
          source: rec.source,
          overridePages: 'ALL',
          skipConfirm: true,
          resumeFromCache: rec
        });
      });
    });

    listEl.querySelectorAll('[data-cache-del]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await PulseCacheDB.remove(btn.dataset.cacheDel);
        renderCacheModal();
        showToast('已删除该条本地缓存');
      });
    });
  }

  // Direct-browser CORS adapters for Danbooru & Sankaku (bypass CF-Worker-to-CF WAF cleanly!)
  function mapDirectBooruCat(code) {
    const n = Number(code);
    if (n === 4) return 'character';
    if (n === 3) return 'series_ip';
    if (n === 1 || n === 5 || n === 8 || n === 9) return 'meta_general';
    return 'attribute_xp';
  }

  async function directResolveCjkTag(rawTag) {
    const t = String(rawTag || '').trim();
    if (!t || /^[\x00-\x7F]+$/.test(t)) return { tag: t.replace(/\s+/g, '_'), resolvedFromCjk: false };
    try {
      const r = await fetch(
        `https://danbooru.donmai.us/wiki_pages.json?search[other_names_match]=${encodeURIComponent(t)}&limit=5&only=title,other_names,tag[name,category,post_count]`
      );
      if (r.ok) {
        const items = await r.json();
        if (Array.isArray(items) && items.length) {
          items.sort((a, b) => Number(b.tag?.post_count || 0) - Number(a.tag?.post_count || 0));
          if (items[0]?.title) return { tag: items[0].title, resolvedFromCjk: true };
        }
      }
    } catch (_) {}
    return { tag: t, resolvedFromCjk: false };
  }

  async function directBrowserAutocomplete(source, q) {
    if (source === 'danbooru') {
      const out = [];
      if (/[^\x00-\x7F]/.test(q)) {
        const [wRes, aRes] = await Promise.all([
          fetch(`https://danbooru.donmai.us/wiki_pages.json?search[other_names_match]=${encodeURIComponent(q + '*')}&limit=8&only=title,other_names,tag[name,category,post_count]`).then((r) => (r.ok ? r.json() : [])).catch(() => []),
          fetch(`https://danbooru.donmai.us/artists.json?search[any_name_matches]=${encodeURIComponent(q + '*')}&limit=5`).then((r) => (r.ok ? r.json() : [])).catch(() => [])
        ]);
        if (Array.isArray(wRes)) {
          for (const w of wRes) {
            if (!w?.title) continue;
            const alias = Array.isArray(w.other_names) ? w.other_names.find((n) => /[^\x00-\x7F]/.test(n)) || '' : '';
            out.push({ tag_name: w.title, tag_translation: alias || w.title.replace(/_/g, ' '), access_count: Number(w.tag?.post_count || 0), category: mapDirectBooruCat(w.tag?.category ?? 0) });
          }
        }
        if (Array.isArray(aRes)) {
          for (const a of aRes) {
            if (!a?.name || out.some((x) => x.tag_name === a.name)) continue;
            out.push({ tag_name: a.name, tag_translation: `画师: ${(a.other_names || []).slice(0, 2).join(' / ') || a.name}`, access_count: 0, category: 'meta_general' });
          }
        }
        if (out.length) return out.slice(0, 10);
      }
      const r = await fetch(`https://danbooru.donmai.us/autocomplete.json?search[query]=${encodeURIComponent(q)}&search[type]=tag_query&limit=10`);
      if (!r.ok) return [];
      const arr = await r.json();
      return Array.isArray(arr)
        ? arr.filter((x) => x?.value).map((x) => ({ tag_name: x.value, tag_translation: x.label || '', access_count: Number(x.post_count || 0), category: mapDirectBooruCat(x.category ?? 0) }))
        : [];
    }
    if (source === 'sankaku') {
      const r = await fetch(`https://sankakuapi.com/tags/autosuggestCreating?tag=${encodeURIComponent(q)}`, {
        headers: { Accept: 'application/vnd.sankaku.api+json;v=2' }
      });
      if (!r.ok) return [];
      const arr = await r.json();
      return Array.isArray(arr)
        ? arr.slice(0, 10).map((t) => ({ tag_name: t.tagName || t.name || '', tag_translation: t.name_ja || t.name_en || '', access_count: Number(t.post_count || t.count || 0), category: mapDirectBooruCat(t.type ?? 0) })).filter((x) => x.tag_name)
        : [];
    }
    return [];
  }

  async function directBrowserTagInfo(source, rawTag, mode) {
    const res = await directResolveCjkTag(rawTag);
    if (source === 'danbooru') {
      let q = res.tag;
      if (mode === 'safe' && !/rating:/i.test(q)) q += ' rating:g';
      else if (mode === 'r18' && !/rating:/i.test(q)) q += ' rating:e';
      const r = await fetch(`https://danbooru.donmai.us/counts/posts.json?tags=${encodeURIComponent(q)}`);
      if (!r.ok) return null;
      const d = await r.json();
      const totalPosts = Number(d?.counts?.posts || 0);
      return {
        error: false,
        source: 'danbooru',
        resolvedTag: res.tag,
        resolvedFromCjk: res.resolvedFromCjk,
        totalPosts,
        pageSize: 100,
        estimatedPages: totalPosts > 0 ? Math.ceil(totalPosts / 100) : 0,
        apiCeilingWorks: 100000,
        note: res.resolvedFromCjk
          ? `已通过 Danbooru Wiki 自动将 [${rawTag}] 映射为 [${res.tag}]；全站共 ${totalPosts.toLocaleString()} 件作品（浏览器直连 CORS，每页 100 件，官方原生角色/作品/属性/画师分类）`
          : `Danbooru 全站共 ${totalPosts.toLocaleString()} 件作品（浏览器直连 CORS，每页 100 件，官方原生角色/作品/属性/画师分类）`
      };
    }
    if (source === 'sankaku') {
      const r = await fetch(`https://sankakuapi.com/tags/autosuggestCreating?tag=${encodeURIComponent(res.tag)}`, {
        headers: { Accept: 'application/vnd.sankaku.api+json;v=2' }
      });
      if (!r.ok) return null;
      const arr = await r.json();
      const exact = Array.isArray(arr) ? (arr.find((x) => String(x.tagName || x.name || '').toLowerCase() === res.tag.toLowerCase()) || arr[0]) : null;
      const totalPosts = Number(exact?.post_count || exact?.count || 0);
      return {
        error: false,
        source: 'sankaku',
        resolvedTag: res.tag,
        resolvedFromCjk: res.resolvedFromCjk,
        totalPosts,
        pageSize: 40,
        estimatedPages: totalPosts > 0 ? Math.ceil(totalPosts / 40) : 0,
        apiCeilingWorks: 20000,
        note: `Sankaku Complex 全站约 ${totalPosts.toLocaleString()} 件作品（浏览器直连 CORS，每页 40 件，原生双语分类与 Keyset 翻页）`
      };
    }
    return null;
  }

  async function directBrowserSampleChunk({ source, tag, startPage, chunkPages, cursor, mode, order, signal, onProgress }) {
    const artworks = [];
    const nativeTagCategories = {};
    const translations = {};
    let pagesScanned = 0;
    let nextPage = startPage;
    let nextCursor = '';
    let hasMore = false;

    if (source === 'danbooru') {
      let apiTags = tag;
      if (mode === 'safe' && !/rating:/i.test(apiTags)) apiTags += ' rating:g';
      else if (mode === 'r18' && !/rating:/i.test(apiTags)) apiTags += ' rating:e';
      if (order === 'popular_d' && !/order:/i.test(apiTags)) apiTags += ' order:favcount';
      else if (order === 'date' && !/order:/i.test(apiTags)) apiTags += ' order:id_asc';
      let reachedEnd = false;
      const isKeysetCursor = typeof startPage === 'string' && /^[ab]\d+$/i.test(startPage);
      let activeKeyset = isKeysetCursor ? startPage : '';
      for (let off = 0; off < chunkPages && !reachedEnd && !signal.aborted; off += isKeysetCursor ? 1 : 3) {
        const batch = [];
        if (isKeysetCursor) {
          batch.push(activeKeyset);
        } else {
          for (let k = 0; k < 3 && off + k < chunkPages; k++) batch.push(startPage + off + k);
        }
        onProgress?.(isKeysetCursor ? `游标 ${activeKeyset}` : batch[0], artworks.length);
        const results = await Promise.all(
          batch.map((p) =>
            fetch(`https://danbooru.donmai.us/posts.json?tags=${encodeURIComponent(apiTags)}&limit=100&page=${encodeURIComponent(String(p))}`, { signal })
              .then((r) => (r.ok ? r.json() : []))
              .catch(() => [])
              .then((data) => ({ p, data }))
          )
        );
        for (const { p, data } of results) {
          if (!Array.isArray(data) || !data.length) { reachedEnd = true; continue; }
          pagesScanned++;
          if (typeof p === 'number') {
            nextPage = Math.max(typeof nextPage === 'number' ? nextPage : 1, p + 1);
          } else {
            let minBatchId = Infinity;
            let maxBatchId = 0;
            for (const it of data) {
              const nid = Number(it?.id || 0);
              if (nid > 0) {
                if (nid < minBatchId) minBatchId = nid;
                if (nid > maxBatchId) maxBatchId = nid;
              }
            }
            if (order === 'date' && maxBatchId > 0) activeKeyset = `a${maxBatchId}`;
            else if (Number.isFinite(minBatchId)) activeKeyset = `b${minBatchId}`;
            nextPage = activeKeyset;
          }
          for (const item of data) {
            if (!item?.id) continue;
            const id = String(item.id);
            const cTags = String(item.tag_string_character || '').split(/\s+/).filter(Boolean);
            const sTags = String(item.tag_string_copyright || '').split(/\s+/).filter(Boolean);
            const gTags = String(item.tag_string_general || '').split(/\s+/).filter(Boolean);
            const aTags = String(item.tag_string_artist || '').split(/\s+/).filter(Boolean);
            const mTags = String(item.tag_string_meta || '').split(/\s+/).filter(Boolean);
            for (const t of cTags) nativeTagCategories[t] = 'character';
            for (const t of sTags) nativeTagCategories[t] = 'series_ip';
            for (const t of gTags) if (!nativeTagCategories[t]) nativeTagCategories[t] = 'attribute_xp';
            for (const t of aTags) nativeTagCategories[t] = 'meta_general';
            for (const t of mTags) nativeTagCategories[t] = 'meta_general';
            const allTags = [...new Set([...cTags, ...sTags, ...gTags, ...aTags, ...mTags])];
            const thumb = item.preview_file_url || item.large_file_url || item.file_url || '';
            artworks.push({
              id: `db_${id}`,
              externalId: id,
              source: 'danbooru',
              externalUrl: `https://danbooru.donmai.us/posts/${id}`,
              title: cTags[0] ? cTags[0].replace(/_/g, ' ') : `Danbooru #${id}`,
              tags: allTags,
              userId: aTags[0] || String(item.uploader_id || ''),
              userName: aTags.join(', ') || `Uploader #${item.uploader_id || ''}`,
              thumbUrl: thumb,
              regularUrl: item.large_file_url || item.file_url || thumb,
              originalUrl: item.file_url || item.large_file_url || thumb,
              createDate: item.created_at || '',
              pageCount: 1,
              illustType: item.file_ext === 'mp4' || item.file_ext === 'webm' ? 2 : 0,
              xRestrict: String(item.rating || '').toLowerCase() === 'e' ? 1 : 0,
              isAi: allTags.some((t) => /^ai[-_]?generated$/i.test(t)),
              bookmarkCount: Number(item.fav_count || item.score || 0)
            });
          }
          if (data.length < 95) reachedEnd = true;
        }
      }
      hasMore = !reachedEnd && (isKeysetCursor || (typeof nextPage === 'number' && nextPage <= 1001));
    } else if (source === 'sankaku') {
      let skTags = tag;
      if (order === 'popular_d' && !/order:/i.test(skTags)) skTags += ' order:popular';
      else if (order === 'date' && !/order:/i.test(skTags)) skTags += ' order:id_asc';
      let cur = cursor;
      let reachedEnd = false;
      for (let i = 0; i < chunkPages && !reachedEnd && !signal.aborted; i++) {
        const pNum = startPage + i;
        onProgress?.(pNum, artworks.length);
        const u = cur
          ? `https://sankakuapi.com/posts/keyset?tags=${encodeURIComponent(skTags)}&limit=40&next=${encodeURIComponent(cur)}`
          : `https://sankakuapi.com/posts/keyset?tags=${encodeURIComponent(skTags)}&limit=40`;
        const r = await fetch(u, { headers: { Accept: 'application/vnd.sankaku.api+json;v=2' }, signal });
        if (!r.ok) { reachedEnd = true; break; }
        const d = await r.json();
        const list = Array.isArray(d?.data) ? d.data : Array.isArray(d) ? d : [];
        if (!list.length) { reachedEnd = true; break; }
        pagesScanned++;
        nextPage = pNum + 1;
        cur = d?.meta?.next || '';
        nextCursor = cur;
        for (const item of list) {
          if (!item?.id) continue;
          const id = String(item.id);
          const rLow = String(item.rating || '').toLowerCase();
          const xRestrict = rLow === 'e' || rLow === 'explicit' ? 1 : 0;
          if (mode === 'safe' && (xRestrict > 0 || rLow === 'q')) continue;
          if (mode === 'r18' && xRestrict === 0) continue;
          const tags = [];
          let artistName = item.author?.name || '';
          for (const tObj of Array.isArray(item.tags) ? item.tags : []) {
            const tn = tObj?.tagName || tObj?.name || '';
            if (!tn) continue;
            tags.push(tn);
            nativeTagCategories[tn] = mapDirectBooruCat(tObj.type ?? 0);
            if (tObj.name_ja && tObj.name_ja !== tn) translations[tn] = tObj.name_ja;
            if (Number(tObj.type) === 1 && !artistName) artistName = tObj.name_en || tn;
          }
          artworks.push({
            id: `sk_${id}`,
            externalId: id,
            source: 'sankaku',
            externalUrl: `https://beta.sankakucomplex.com/post/show/${id}`,
            title: `Sankaku #${id}`,
            tags,
            userId: String(item.author?.id || ''),
            userName: artistName || 'Sankaku',
            thumbUrl: item.preview_url || item.sample_url || '',
            regularUrl: item.sample_url || item.file_url || item.preview_url || '',
            originalUrl: item.file_url || item.sample_url || '',
            pageCount: 1,
            illustType: String(item.file_type || '').startsWith('video/') ? 2 : 0,
            xRestrict,
            isAi: Boolean(item.has_ai_derivatives) || tags.some((t) => /ai_generated|novelai/i.test(t)),
            bookmarkCount: Number(item.fav_count || item.total_score || 0)
          });
        }
        if (!cur) reachedEnd = true;
      }
      hasMore = !reachedEnd && Boolean(nextCursor);
    }

    return {
      source,
      primaryTag: tag,
      pagesScanned,
      nextPage,
      nextCursor,
      hasMore,
      engine: `${source.toUpperCase()}-DIRECT`,
      artworks,
      nativeTagCategories,
      translations
    };
  }

  async function executeAnalysis(overrideQuery, opts = {}) {
    if (state.activeStreamAbort) {
      state.activeStreamAbort.abort();
      state.activeStreamAbort = null;
    }

    const rawInput = overrideQuery !== undefined ? overrideQuery : $('tagSearchInput').value;
    const parsed = parseUserQueryInput(rawInput);
    if (!parsed.tag) {
      showToast('请输入标签或粘贴图站链接');
      return;
    }

    if (parsed.source && SOURCE_META[parsed.source]) {
      state.source = parsed.source;
      localStorage.setItem('pixez_source_v43', state.source);
      if ($('sourceSelect')) $('sourceSelect').value = state.source;
      applySourceUI();
    } else if (opts.source && SOURCE_META[opts.source]) {
      state.source = opts.source;
      localStorage.setItem('pixez_source_v43', state.source);
      if ($('sourceSelect')) $('sourceSelect').value = state.source;
      applySourceUI();
    }

    const source = state.source || 'pixiv';
    const srcMeta = SOURCE_META[source] || SOURCE_META.pixiv;

    $('tagSearchInput').value = parsed.tag;
    recordRecentSearch(parsed.tag, source);
    if (parsed.mode) $('modeSelect').value = parsed.mode;
    if (parsed.sMode) $('sModeSelect').value = parsed.sMode;
    if ($('crawlOnlyR18Check') && $('modeSelect')) {
      $('crawlOnlyR18Check').checked = $('modeSelect').value === 'r18';
      if ($('modeSelect').value === 'r18' && $('excludeR18WorksCheck')) $('excludeR18WorksCheck').checked = false;
    }
    syncCustomSelects();
    hideAutocomplete();

    const rawPagesChoice = opts.overridePages || $('pagesSelect').value;
    const isAllModeRaw = String(rawPagesChoice).toUpperCase() === 'ALL';
    const isCustomDepth = String(rawPagesChoice).toUpperCase() === 'CUSTOM';
    const isDateRangeDepth = String(rawPagesChoice).toUpperCase() === 'DATE_RANGE';
    let userStartDate = isDateRangeDepth ? String($('customStartDateInput')?.value || '').trim() : '';
    let userEndDate = isDateRangeDepth ? String($('customEndDateInput')?.value || '').trim() : '';
    if (userStartDate && userEndDate && userStartDate > userEndDate) {
      const tmp = userStartDate;
      userStartDate = userEndDate;
      userEndDate = tmp;
    }
    if (isDateRangeDepth && !userStartDate && !userEndDate) {
      showToast('请至少填写起始日期或结束日期');
      return;
    }
    const isAllMode = isAllModeRaw || isDateRangeDepth;
    const customUnit = $('customDepthUnit')?.value === 'pages' ? 'pages' : 'works';
    const customNumRaw = parseInt($('customDepthValue')?.value || '2000', 10);
    const customNum = Number.isFinite(customNumRaw) && customNumRaw > 0 ? customNumRaw : (customUnit === 'works' ? 2000 : 20);
    const targetWorksLimit = isCustomDepth && customUnit === 'works' ? Math.max(10, Math.min(200000, customNum)) : 0;
    const requestedMaxPages = isAllMode
      ? 2000
      : isCustomDepth
      ? (customUnit === 'works'
          ? Math.max(1, Math.min(8000, Math.ceil(targetWorksLimit / 25)))
          : Math.max(1, Math.min(5000, customNum)))
      : Math.max(1, parseInt(rawPagesChoice, 10) || 3);
    const pages = isAllMode || targetWorksLimit > 0 || requestedMaxPages > 1000 ? 'ALL' : String(requestedMaxPages);
    const order = $('orderSelect')?.value || 'date_d';
    const mode = $('modeSelect').value;
    const sMode = $('sModeSelect').value;
    const type = $('typeSelect').value;
    const includePopular = $('includePopularCheck').checked;

    // If the user previously stopped / got interrupted on THIS exact tag, ask whether to resume or clear & restart!
    if (!opts.resumeFromCache && !opts.freshRestart) {
      const ic = state.interruptedCrawl;
      if (
        ic &&
        ic.count > 0 &&
        ic.source === source &&
        ic.mode === mode &&
        ic.tag.toLowerCase() === parsed.tag.toLowerCase()
      ) {
        const btn = $('preflightResumeBtn');
        if (btn) btn.textContent = `接着采集 (从 ${ic.count.toLocaleString()} 作继续)`;
        const totPart = ic.total > 0 ? ` / 全站 ${ic.total.toLocaleString()}` : '';
        showPreflightBanner(
          `检测到 [${ic.tag}] 已有上次中断保留的 ${ic.count.toLocaleString()}${totPart} 件样本（最旧至 ${ic.oldestDate || '—'}），请选择「接着采集」断点续采，或「清空重采」从零开始：`,
          false,
          true
        );
        return;
      }
    }
    if (opts.freshRestart) state.interruptedCrawl = null;

    const progressWrap = $('progressBarWrap');
    const progressText = $('progressText');
    const progressPct = $('progressPercent');
    const progressFill = $('progressBarFill');
    const stopBtn = $('stopStreamBtn');
    const analyzeBtn = $('analyzeBtn');

    const commonHeaders = {};
    if (state.cookie) commonHeaders['X-Pixiv-Cookie'] = state.cookie;
    if (state.accessToken) commonHeaders['X-Pixiv-Token'] = state.accessToken;
    if (state.r34Key) commonHeaders['X-R34-Key'] = state.r34Key;
    if (state.r34Uid) commonHeaders['X-R34-Uid'] = state.r34Uid;

    // Step 1: Pre-flight tag total count lookup BEFORE running progress bar!
    const hasVerifiedChromePixivSession = Boolean(
      state.authStatus?.loggedIn &&
      (state.chromeBridgeProfile || state.authStatus.mode === 'chrome_bridge' || state.authStatus.mode === 'cookie')
    );

    // Fast 0-Network Local Superset Cache Slice:
    // If the user queries a bounded date range [userStartDate, userEndDate] whose interval is ALREADY 100% covered
    // by a local full/superset cache, slice & compute directly in 0ms without even touching the network!
    let intervalSeedRec = null;
    let intervalMissingGaps = null;
    if (!opts.freshRestart && !opts.resumeFromCache && !opts.ignoreCacheReuse && isDateRangeDepth && userEndDate) {
      const preCand = await findCompatibleCacheRecord(
        source,
        parsed.tag,
        '',
        mode,
        sMode,
        type,
        mode !== 'safe' && hasVerifiedChromePixivSession
      );
      if (preCand) {
        const preCov = inferCacheCoveredIntervals(preCand);
        const preGaps = subtractDateIntervals(userStartDate || '2007-09-01', userEndDate, preCov, order !== 'date');
        if (preCov.length > 0 && preGaps.length === 0) {
          const slicedWorks = filterWorksForQuerySlice(preCand.artworks, {
            mode,
            type,
            startDate: userStartDate,
            endDate: userEndDate,
            order
          });
          resetDatasetView();
          state.rawDataset = {
            ...preCand,
            mode,
            type,
            order,
            dateRange: `${userStartDate}~${userEndDate}`,
            pixivTotal: slicedWorks.length,
            hasMore: false,
            artworks: slicedWorks
          };
          if (preCand.danbooruMap) Object.assign(state.danbooruCache, preCand.danbooruMap);
          if ($('engineSourceIndicator')) {
            $('engineSourceIndicator').textContent = `LOCAL-CACHE-SLICE · 差集秒切 (${slicedWorks.length.toLocaleString()}/${preCand.artworks.length.toLocaleString()}作)`;
            $('engineSourceIndicator').classList.remove('hidden');
          }
          state.pendingCacheHit = {
            tag: preCand.primaryTag || parsed.tag,
            source,
            record: preCand,
            preflightInfo: null,
            overridePages: rawPagesChoice,
            isSubsetSlice: true
          };
          recomputeAndRender();
          showPreflightBanner(
            `已从本地缓存 [${preCand.primaryTag || parsed.tag}]（原缓存共 ${preCand.artworks.length.toLocaleString()} 作）直接差集切出 [${userStartDate || '最早'} ~ ${userEndDate}] 区间内的 ${slicedWorks.length.toLocaleString()} 件作品（0 网络请求 · 原全量缓存完整保留）。`,
            false,
            false,
            { showUse: false, showResume: false, forceLabel: '强制联网重抓该区间' }
          );
          showToast(`已从本地缓存差集秒切 ${slicedWorks.length.toLocaleString()} 件作品 (0 流量)`);
          return;
        }
      }
    }
    let preflightInfo = opts.preflightInfo || null;
    if (!preflightInfo) {
      showPreflightBanner(`正在探测 [${srcMeta.label}] 标签 [${parsed.tag}] 的全站作品总数...`, false);
      try {
        // Logged-in Chrome Userscript direct preflight: gives EXACT 4-way breakdown (全量含R-18/AI vs 全年龄 vs R-18 vs 纯手绘)!
        // Plus automatic Pixiv official CPS translation resolution when user searches English/Romaji directly (e.g. `cure sky` -> `キュアスカイ`)
        let effectivePixivQuery = parsed.tag;
        let autoMappedFrom = '';
        if (source === 'pixiv' && state.bridgeFetchAvailable && typeof window._pixezBridgeFetch === 'function' && hasVerifiedChromePixivSession) {
          const probePixivQuery = async (qTag) => {
            const encP = encodeURIComponent(qTag).replace(/%2F/gi, '%252F');
            const encW = encodeURIComponent(qTag);
            const preDateQs = `${userStartDate ? `&scd=${encodeURIComponent(userStartDate)}` : ''}${userEndDate ? `&ecd=${encodeURIComponent(userEndDate)}` : ''}`;
            const mkU = (m, aiT) => `https://www.pixiv.net/ajax/search/artworks/${encP}?word=${encW}&order=date_d&mode=${encodeURIComponent(m)}&p=1&s_mode=${encodeURIComponent(sMode)}&type=${encodeURIComponent(type)}&ai_type=${aiT}&lang=zh${preDateQs}`;
            const probes = [
              window._pixezBridgeFetch(mkU(mode, 0), { timeout: 9000 }),
              window._pixezBridgeFetch(mkU(mode, 1), { timeout: 9000 })
            ];
            if (mode === 'all') probes.push(window._pixezBridgeFetch(mkU('safe', 0), { timeout: 9000 }));
            const [rAll, rHuman, rSafe] = await Promise.all(probes);
            const getTot = (r) => {
              const b = r?.json?.body;
              const blk = b?.illustManga || b?.illust || b?.manga || {};
              return Number(blk.total || 0);
            };
            return {
              totalAllAi: getTot(rAll),
              totalHuman: getTot(rHuman),
              totalSafe: mode === 'all' ? getTot(rSafe) : (mode === 'safe' ? getTot(rAll) : 0)
            };
          };
          let counts = await probePixivQuery(effectivePixivQuery);
          // If pure ASCII English/Romaji returned few literal hits (<250), resolve via Pixiv official /rpc/cps.php!
          if (counts.totalAllAi < 250 && /^[A-Za-z0-9\s\-_'.:!?/]+$/.test(effectivePixivQuery) && /[A-Za-z]{2,}/.test(effectivePixivQuery)) {
            try {
              const cpsRes = await window._pixezBridgeFetch(
                `https://www.pixiv.net/rpc/cps.php?keyword=${encodeURIComponent(effectivePixivQuery)}&lang=zh`,
                { timeout: 6000 }
              );
              const cands = Array.isArray(cpsRes?.json?.candidates) ? cpsRes.json.candidates : [];
              const qLow = effectivePixivQuery.trim().toLowerCase();
              const qNorm = normRomajiKey(qLow);
              const exactHit =
                cands.find(
                  (c) =>
                    c?.tag_name &&
                    (c.type === 'tag_translation' || c.type === 'romaji') &&
                    (String(c.tag_translation || '').trim().toLowerCase() === qLow ||
                      (qNorm.length >= 3 && normRomajiKey(c.tag_translation) === qNorm))
                ) ||
                (counts.totalAllAi < 30
                  ? cands.find((c) => c?.tag_name && c.type === 'romaji' && Number(c.access_count || 0) >= 50000)
                  : null);
              if (exactHit && exactHit.tag_name !== effectivePixivQuery) {
                const mappedCounts = await probePixivQuery(exactHit.tag_name);
                if (mappedCounts.totalAllAi > counts.totalAllAi * 2) {
                  autoMappedFrom = effectivePixivQuery;
                  effectivePixivQuery = exactHit.tag_name;
                  counts = mappedCounts;
                }
              }
            } catch (_) {}
          }
          const { totalAllAi, totalHuman, totalSafe } = counts;
          if (totalAllAi > 0) {
            const totalR18 = mode === 'all' && totalSafe > 0 && totalAllAi >= totalSafe ? totalAllAi - totalSafe : (mode === 'r18' ? totalAllAi : 0);
            const totalAi = totalHuman > 0 && totalAllAi >= totalHuman ? totalAllAi - totalHuman : 0;
            const r18RateStr = mode === 'all' && totalAllAi > 0 && totalSafe > 0 ? ` (${((totalR18 / totalAllAi) * 100).toFixed(1)}%)` : '';
            const modeDesc = mode === 'safe' ? '全年龄含AI' : mode === 'r18' ? '仅R-18含AI' : '全量含R-18与AI';
            const rangeBadge = isDateRangeDepth ? ` [${userStartDate || '最早'}~${userEndDate || '至今'}]` : '';
            const mappedBadge = autoMappedFrom ? ` [Pixiv官方译名映射: ${autoMappedFrom} → ${effectivePixivQuery}]` : '';
            const detailParts = [];
            if (mode === 'all' && totalSafe > 0) detailParts.push(`全年龄 ${totalSafe.toLocaleString()} + R-18 ${totalR18.toLocaleString()}${r18RateStr}`);
            if (totalHuman > 0) detailParts.push(`纯手绘 ${totalHuman.toLocaleString()} / AI ${totalAi.toLocaleString()}`);
            preflightInfo = {
              error: false,
              source: 'pixiv',
              resolvedTag: effectivePixivQuery,
              totalPosts: totalAllAi,
              pageSize: 60,
              estimatedPages: Math.ceil(totalAllAi / 60),
              totalBreakdown: {
                totalAllAi,
                totalSafe,
                totalR18,
                totalHuman,
                totalAi,
                includesR18: mode !== 'safe',
                isSafeBaselineOnly: false
              },
              note: `Pixiv [${effectivePixivQuery}]${mappedBadge}${rangeBadge} ${modeDesc}共 ${totalAllAi.toLocaleString()} 件${detailParts.length ? `（${detailParts.join(' · ')}）` : ''} · 油猴已登录直连 (60作/页·支持日期分段)`
            };
          }
        }
        // Danbooru & Sankaku support direct browser CORS cleanly (avoids CF-Worker egress WAF)
        if (!preflightInfo && (source === 'danbooru' || source === 'sankaku') && API_BASE) {
          preflightInfo = await directBrowserTagInfo(source, parsed.tag, mode);
        }
        if (!preflightInfo) {
          const infoQs = new URLSearchParams({ source, tag: parsed.tag, mode, s_mode: sMode, type });
          const infoCtrl = new AbortController();
          const infoTimer = setTimeout(() => infoCtrl.abort(), 16000);
          let ir;
          try {
            ir = await apiFetch(`/api/tag-info?${infoQs.toString()}`, {
              headers: commonHeaders,
              signal: infoCtrl.signal
            });
          } finally {
            clearTimeout(infoTimer);
          }
          const idata = await ir.json().catch(() => null);
          if (idata && idata.error) {
            showPreflightBanner(idata.message || '无法连接目标数据源', false);
            if (idata.needsAuth) {
              showToast(idata.message, 4500);
              $('authModal')?.classList.remove('hidden');
            }
            return;
          }
          if (idata && source === 'pixiv' && !idata.totalBreakdown && idata.totalPosts > 0) {
            idata.totalBreakdown = {
              totalAllAi: Number(idata.totalPosts),
              totalSafe: Number(idata.totalPosts),
              totalHuman: Number(idata.totalHuman || 0),
              includesR18: Boolean(!idata.totalIsSafeBaseline && (state.cookie || state.accessToken)),
              isSafeBaselineOnly: Boolean(idata.totalIsSafeBaseline || (!state.cookie && !state.accessToken && mode !== 'safe'))
            };
          }
          preflightInfo = idata || null;
        }
      } catch (_) {}
    }

    if (preflightInfo) {
      const totalPosts = Number(preflightInfo.totalPosts || 0);
      const estPages = Number(preflightInfo.estimatedPages || 0);
      const resolvedTagForCache = preflightInfo.resolvedTag || parsed.tag;
      const bannerNote =
        preflightInfo.note ||
        (totalPosts > 0
          ? `[${srcMeta.label}] 标签 [${resolvedTagForCache}] 全站共 ${totalPosts.toLocaleString()} 件作品 (约 ${estPages.toLocaleString()} 页)`
          : `[${srcMeta.label}] 已连接 [${resolvedTagForCache}]`);

      // Smart Bidirectional Cache Calculus:
      // 1) Forward Slice (Superset -> Date Window / Mode / Type / Page-Cap Subset): 0 crawl pages, instant local slice!
      // 2) Reverse Complement (Cached Sub-Windows -> Wider Window or Full Crawl): crawls ONLY missing date intervals!
      if (!opts.freshRestart && !opts.resumeFromCache && !opts.ignoreCacheReuse) {
        const needR18Cap = mode !== 'safe' && !Boolean(preflightInfo.totalBreakdown?.isSafeBaselineOnly);
        const cachedRec = await findCompatibleCacheRecord(
          source,
          resolvedTagForCache,
          parsed.tag,
          mode,
          sMode,
          type,
          needR18Cap
        );
        if (cachedRec && Array.isArray(cachedRec.artworks) && cachedRec.artworks.length > 0) {
          const recMode = cachedRec.mode || 'all';
          const recType = cachedRec.type || 'all';
          const recOrder = cachedRec.order || 'date_d';
          const isExactPool = recMode === mode && recType === type && !cachedRec.dateRange;
          const baselineCompatible =
            Boolean(cachedRec.totalBreakdown?.isSafeBaselineOnly) ===
            Boolean(preflightInfo.totalBreakdown?.isSafeBaselineOnly);
          const cachedWorksCount = cachedRec.artworks.length;
          const cachedTotal = Number(cachedRec.pixivTotal || 0);
          const sameTotalCount = isExactPool && totalPosts > 0 && cachedTotal > 0 && totalPosts === cachedTotal;
          const pageSizeEst = Number(preflightInfo.pageSize || (source === 'pixiv' ? 60 : 100));
          const requestedApproxWorks = isAllMode
            ? totalPosts
            : (targetWorksLimit > 0 ? targetWorksLimit : requestedMaxPages * pageSizeEst);
          const sliceLimit = targetWorksLimit > 0
            ? targetWorksLimit
            : (!isAllMode ? requestedApproxWorks : 0);
          const cov = inferCacheCoveredIntervals(cachedRec);
          const todayJst = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
          const reqStart = userStartDate || '2007-09-01';
          const reqEnd = userEndDate || (sameTotalCount && cachedRec.newestDate ? cachedRec.newestDate : todayJst);
          const missingGaps = cov.length > 0
            ? subtractDateIntervals(reqStart, reqEnd, cov, order !== 'date')
            : [];
          const cacheRatioOk = totalPosts <= 0 || cachedWorksCount >= Math.floor(totalPosts * 0.92);
          const cacheIsComplete = isExactPool && ((!cachedRec.hasMore && cacheRatioOk) || (totalPosts > 0 && cachedWorksCount >= totalPosts));
          const coversRequestedDepth =
            (cov.length > 0 && missingGaps.length === 0) ||
            (sameTotalCount && (cacheIsComplete || (recOrder === order && cachedWorksCount >= Math.min(totalPosts || Infinity, requestedApproxWorks))));

          if (baselineCompatible && coversRequestedDepth) {
            const slicedWorks = filterWorksForQuerySlice(cachedRec.artworks, {
              mode,
              type,
              startDate: userStartDate,
              endDate: userEndDate,
              order,
              limitWorks: sliceLimit
            });
            resetDatasetView();
            state.rawDataset = {
              ...cachedRec,
              mode,
              type,
              order,
              dateRange: isDateRangeDepth ? `${userStartDate}~${userEndDate}` : '',
              pixivTotal: isDateRangeDepth ? (totalPosts || slicedWorks.length) : (totalPosts || cachedTotal),
              totalBreakdown: preflightInfo.totalBreakdown || cachedRec.totalBreakdown || null,
              hasMore: false,
              artworks: slicedWorks
            };
            if (cachedRec.danbooruMap) Object.assign(state.danbooruCache, cachedRec.danbooruMap);
            if ($('engineSourceIndicator')) {
              $('engineSourceIndicator').textContent = isDateRangeDepth || recMode !== mode || recType !== type || sliceLimit > 0
                ? `LOCAL-CACHE-SLICE · 差集秒切 (${slicedWorks.length.toLocaleString()}/${cachedWorksCount.toLocaleString()}作)`
                : `LOCAL-CACHE · 秒开复用 (${slicedWorks.length.toLocaleString()}作)`;
              $('engineSourceIndicator').classList.remove('hidden');
            }
            state.pendingCacheHit = {
              tag: resolvedTagForCache,
              source,
              record: cachedRec,
              preflightInfo,
              overridePages: rawPagesChoice,
              isSubsetSlice: Boolean(isDateRangeDepth || recMode !== mode || recType !== type || sliceLimit > 0)
            };
            recomputeAndRender();
            const reuseMsg = isDateRangeDepth
              ? `${bannerNote} —— 本地缓存已完整覆盖 [${userStartDate || '最早'} ~ ${userEndDate || '至今'}]，已直接从 ${cachedWorksCount.toLocaleString()} 件缓存中差集切出 ${slicedWorks.length.toLocaleString()} 件作品（0 翻页请求）。`
              : `${bannerNote} —— 核对全站作品数与本地缓存一致，已直接复用缓存（${slicedWorks.length.toLocaleString()} / ${cachedWorksCount.toLocaleString()} 作，0 流量秒开）。`;
            showPreflightBanner(
              reuseMsg,
              false,
              false,
              { showUse: false, showResume: false, forceLabel: isDateRangeDepth ? '强制联网重抓该区间' : '强制重新抓取' }
            );
            showToast(`已从本地缓存直接切出/复用 ${slicedWorks.length.toLocaleString()} 作`);
            return;
          }

          // Reverse Case: Cached sub-intervals cover PART of the requested wider range or full crawl!
          if (baselineCompatible && cov.length > 0 && missingGaps.length > 0) {
            const reusableSlice = filterWorksForQuerySlice(cachedRec.artworks, {
              mode,
              type,
              startDate: userStartDate,
              endDate: userEndDate,
              order
            });
            if (reusableSlice.length > 0) {
              if (isDateRangeDepth || opts.skipConfirm) {
                // Directly preload cached sub-intervals and crawl ONLY the missing complement intervals!
                intervalSeedRec = cachedRec;
                intervalMissingGaps = missingGaps;
                showToast(`已复用缓存区间 ${reusableSlice.length.toLocaleString()} 作，仅补抓差集区间 [${formatIntervalsLabel(missingGaps)}]`, 3800);
              } else if (recMode === mode && (recType === type || recType === 'all')) {
                const seedWithGaps = { ...cachedRec, _missingGaps: missingGaps };
                state.pendingCacheHit = {
                  tag: resolvedTagForCache,
                  source,
                  record: seedWithGaps,
                  preflightInfo,
                  overridePages: rawPagesChoice
                };
                showPreflightBanner(
                  `${bannerNote} —— 检测到本地已缓存区间 [${formatIntervalsLabel(cov)}]（可直接复用 ${reusableSlice.length.toLocaleString()} 作），仅需补抓差集时间段 [${formatIntervalsLabel(missingGaps)}] 即可合并补全：`,
                  false,
                  false,
                  {
                    primaryAction: 'resume',
                    showResume: true,
                    resumeLabel: `差集补抓余下区间 (复用 ${reusableSlice.length.toLocaleString()} 作)`,
                    showUse: true,
                    useLabel: `仅查看已缓存区间 (${reusableSlice.length.toLocaleString()}作)`,
                    forceLabel: '清空从零重采'
                  }
                );
                return;
              }
            }
          }

          // Legacy / interrupted partial cache without finalized coveredRanges (exact pool match)
          if (isExactPool && baselineCompatible && !intervalSeedRec) {
            state.pendingCacheHit = {
              tag: resolvedTagForCache,
              source,
              record: cachedRec,
              preflightInfo,
              overridePages: rawPagesChoice
            };
            const delta = totalPosts > 0 && cachedTotal > 0 ? totalPosts - cachedTotal : 0;
            const missingAllowance = Math.max(120, Math.round(totalPosts * 0.05));
            const isIncompleteCache = Boolean(totalPosts > 0 && cachedWorksCount < totalPosts - missingAllowance);
            const missingWorks = Math.max(0, totalPosts - cachedWorksCount);
            const canResume = Boolean(isAllMode || cachedRec.hasMore || isIncompleteCache || delta > 0 || cachedWorksCount < totalPosts);
            const deltaText = isIncompleteCache
              ? `本地缓存尚未采全：仅 ${cachedWorksCount.toLocaleString()} / ${totalPosts.toLocaleString()} 作，尚缺约 ${missingWorks.toLocaleString()} 作${delta > 0 ? `（全站另新增 +${delta.toLocaleString()} 作）` : ''}`
              : sameTotalCount
              ? `全站总数未变（${totalPosts.toLocaleString()} 作），当前已缓存 ${cachedWorksCount.toLocaleString()} 作`
              : delta > 0
              ? `全站总数较上次新增 +${delta.toLocaleString()} 作（${cachedTotal.toLocaleString()} → ${totalPosts.toLocaleString()}）`
              : delta < 0
              ? `全站总数较上次变化 ${delta.toLocaleString()} 作（${cachedTotal.toLocaleString()} → ${totalPosts.toLocaleString()}）`
              : `上次已缓存 ${cachedWorksCount.toLocaleString()} 作`;
            const bannerPrompt = isIncompleteCache
              ? `${bannerNote} —— 检测到 [${resolvedTagForCache}] ${deltaText}。请点击右侧「续采补全」继续把剩余作品采完，或先「仅查看缓存」：`
              : `${bannerNote} —— 检测到本地已有 [${resolvedTagForCache}] 缓存（${deltaText}），可点击「增量续采」合并新增作品，或仅查看旧缓存：`;
            showPreflightBanner(
              bannerPrompt,
              false,
              false,
              {
                primaryAction: canResume ? 'resume' : 'use',
                showResume: canResume,
                resumeLabel: isIncompleteCache
                  ? `续采补全余下 ${missingWorks.toLocaleString()} 作`
                  : (delta > 0 ? `增量续采 (+${delta.toLocaleString()}作)` : '基于缓存续采合并'),
                showUse: true,
                useLabel: isIncompleteCache
                  ? `仅查看已存缓存 (${cachedWorksCount.toLocaleString()}作)`
                  : `直接复用缓存 (${cachedWorksCount.toLocaleString()}作)`,
                forceLabel: isIncompleteCache ? '清空从零重采' : '强制重新抓取'
              }
            );
            return;
          }
        }
      }

      const isHugeAll =
        isAllModeRaw &&
        !isDateRangeDepth &&
        !intervalSeedRec &&
        !opts.skipConfirm &&
        (totalPosts > 2400 || estPages > 40 || Boolean(preflightInfo.totalIsApproximate));

      if (isHugeAll) {
        state.pendingPreflight = { tag: parsed.tag, source, preflightInfo };
        showPreflightBanner(
          `${bannerNote} —— 当前选择了「全部页」，完整采集耗时较长（过程中可随时点击「停止翻页」锁定样本），请确认采集深度：`,
          true
        );
        return;
      }
      showPreflightBanner(bannerNote, false);
    }

    // Step 2: Start Multi-Chunk Streaming Sampling!
    progressWrap.classList.remove('hidden');
    stopBtn.classList.remove('hidden');
    analyzeBtn.disabled = true;
    progressText.textContent = `正在连接 ${srcMeta.label} 采样 [${parsed.tag}]...`;
    progressPct.textContent = '3%';
    progressFill.style.width = '3%';

    const abortCtrl = new AbortController();
    state.activeStreamAbort = abortCtrl;

    const resumeRec = opts.resumeFromCache || intervalSeedRec || null;
    const explicitMissingGaps =
      (resumeRec && Array.isArray(resumeRec._missingGaps) && resumeRec._missingGaps.length > 0)
        ? resumeRec._missingGaps
        : intervalMissingGaps;
    const wipeMasterCache = Boolean(opts.freshRestart && isAllModeRaw && !isDateRangeDepth && !opts.isSubsetSliceRefresh);
    const accumWorks = new Map();
    const accumTrans = { ...(resumeRec?.translations || {}) };
    const accumNativeCats = { ...(resumeRec?.nativeTagCategories || {}) };
    const accumDanbooru = { ...(resumeRec?.danbooruMap || {}) };
    if (resumeRec && Array.isArray(resumeRec.artworks)) {
      const seedFiltered = filterWorksForQuerySlice(resumeRec.artworks, {
        mode,
        type,
        startDate: userStartDate,
        endDate: userEndDate,
        order
      });
      for (const w of seedFiltered) {
        if (w && w.id) accumWorks.set(String(w.id), w);
      }
    }
    let totalPagesScanned = Number(explicitMissingGaps ? 0 : (resumeRec?.pagesScanned || 0));
    let knownTotalPosts = isDateRangeDepth
      ? Number(preflightInfo?.totalPosts || 0)
      : Math.max(Number(preflightInfo?.totalPosts || 0), Number(resumeRec?.pixivTotal || 0));
    let knownBreakdown = preflightInfo?.totalBreakdown || (!isDateRangeDepth ? resumeRec?.totalBreakdown : null) || null;
    let primaryResolvedTag = preflightInfo?.resolvedTag || resumeRec?.primaryTag || parsed.tag;
    let lastEngine = resumeRec?.engine || `${srcMeta.label.toUpperCase()}-API`;
    const preExistingMasterCache = wipeMasterCache
      ? null
      : await PulseCacheDB.get(makeCacheKey(source, primaryResolvedTag, mode));

    const chunkSize = source === 'pixiv' ? 16 : 10;
    const reachedDepthCap = () =>
      (targetWorksLimit > 0 && accumWorks.size >= targetWorksLimit) ||
      (!isAllMode && targetWorksLimit === 0 && totalPagesScanned >= requestedMaxPages);
    const canAcceptMoreWorks = () => targetWorksLimit <= 0 || accumWorks.size < targetWorksLimit;
    const wantContinueBeyondSingleWindow = () =>
      isAllMode || (targetWorksLimit > 0 && accumWorks.size < targetWorksLimit) || (targetWorksLimit === 0 && totalPagesScanned < requestedMaxPages);
    let startPage = 1;
    let cursor = resumeRec?.nextCursor || '';
    let activeEndDate = userEndDate || (order === 'date' ? '' : (resumeRec?.oldestDate || ''));
    let activeStartDate = userStartDate || (order === 'date' ? (resumeRec?.newestDate || '') : '');
    const isWorkInDateRange = (w) => {
      if (!isDateRangeDepth) return true;
      const ymd = String(w?.createDate || '').slice(0, 10);
      if (!ymd || !/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return true;
      if (userStartDate && ymd < userStartDate) return false;
      if (userEndDate && ymd > userEndDate) return false;
      return true;
    };
    let activeOrder = order;
    let activeQueryTag =
      isDateRangeDepth && source === 'danbooru'
        ? `${primaryResolvedTag} date:${userStartDate || ''}..${userEndDate || ''}`
        : primaryResolvedTag;
    let activeAiFilter = '0';
    let activePhaseLabel = '';
    let hibiQueue = null;
    let currentHibiPhase = null;
    const exhaustedHibiPairs = new Set();
    let consecutiveRateLimits = 0;
    let consecutiveSkippedPages = 0;
    let lockedR18Engine = '';
    let hasMore = true;
    let chunkIndex = 0;
    let lastSnapshotRenderAt = 0;
    let lastRenderedCount = -1;
    let lastCheckpointSize = accumWorks.size;

    // Background-tab-proof sleep: uses an inline Web Worker timer (exempt from Chrome's 1s/60s background tab throttling!)
    let bgTimerWorker = null;
    const bgPending = new Map();
    let bgSeq = 1;
    try {
      const wBlob = new Blob(
        ['self.onmessage=function(e){var d=e.data;setTimeout(function(){self.postMessage(d.id);},d.ms);};'],
        { type: 'application/javascript' }
      );
      const wUrl = URL.createObjectURL(wBlob);
      bgTimerWorker = new Worker(wUrl);
      URL.revokeObjectURL(wUrl);
      bgTimerWorker.onmessage = (e) => {
        const fn = bgPending.get(e.data);
        if (fn) {
          bgPending.delete(e.data);
          fn();
        }
      };
    } catch (_) {
      bgTimerWorker = null;
    }

    const abortableSleep = (ms) =>
      new Promise((resolve, reject) => {
        if (abortCtrl.signal.aborted) {
          const e = new Error('Aborted');
          e.name = 'AbortError';
          return reject(e);
        }
        let fallbackTimer = null;
        let wid = 0;
        const cleanup = () => {
          if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null; }
          if (wid) { bgPending.delete(wid); wid = 0; }
          abortCtrl.signal.removeEventListener('abort', onAbort);
        };
        const onDone = () => {
          cleanup();
          resolve();
        };
        const onAbort = () => {
          cleanup();
          const e = new Error('Aborted');
          e.name = 'AbortError';
          reject(e);
        };
        abortCtrl.signal.addEventListener('abort', onAbort, { once: true });
        if (bgTimerWorker) {
          wid = bgSeq++;
          bgPending.set(wid, onDone);
          bgTimerWorker.postMessage({ id: wid, ms });
        } else {
          fallbackTimer = setTimeout(onDone, ms);
        }
      });

    const sleepWithCountdown = async (totalSec, formatMsg) => {
      const secs = Math.max(1, Math.ceil(Number(totalSec) || 1));
      for (let rem = secs; rem >= 1 && !abortCtrl.signal.aborted; rem--) {
        if (typeof formatMsg === 'function') {
          progressText.textContent = formatMsg(rem);
        }
        await abortableSleep(1000);
      }
    };

    const buildHibiPartitionQueue = (baseTag, initialOrder, ageMode, safeBaseTotal) => {
      const q = [];
      const cleanBase = baseTag.trim();
      const oppOrder = initialOrder === 'date' ? 'date_d' : 'date';
      // Phase 2: Opposite direction of base query (5,000 newest + 5,000 oldest = 10,000 100%-unbiased works!)
      if (initialOrder !== 'popular_d') {
        q.push({ tag: cleanBase, order: oppOrder, aiFilter: '0', label: oppOrder === 'date' ? '最早回溯段' : '最新补充段' });
      }
      // CRITICAL STATISTICAL ACCURACY GUARD:
      // Only split into R-18 / -R-18 / AI / Non-AI quadrants when safeBaseTotal <= 22,000 (~35,000 true total incl. R-18),
      // so ALL quadrants complete 100% without hitting the 10k per-quadrant cap (avoiding artificial 50% R-18 bias on mega-tags!).
      const allowFullQuadrants = safeBaseTotal > 0 && safeBaseTotal <= 22000;
      if (ageMode === 'r18' && allowFullQuadrants) {
        const r18Tag = /\br-?18\b/i.test(cleanBase) ? cleanBase : `${cleanBase} R-18`;
        q.push({ tag: r18Tag, order: 'date_d', aiFilter: '1', label: '手绘 R-18 最新段', pairKey: 'nonai_r18' });
        q.push({ tag: r18Tag, order: 'date', aiFilter: '1', label: '手绘 R-18 最早段', pairOf: 'nonai_r18' });
        q.push({ tag: `${r18Tag} (AIイラスト OR AI生成 OR NovelAI OR AIart)`, order: 'date_d', aiFilter: '0', label: 'AI R-18 最新段', pairKey: 'ai_r18' });
        q.push({ tag: `${r18Tag} (AIイラスト OR AI生成 OR NovelAI OR AIart)`, order: 'date', aiFilter: '0', label: 'AI R-18 最早段', pairOf: 'ai_r18' });
      } else if (ageMode === 'all' && allowFullQuadrants) {
        // 4 Disjoint Quadrants complete to ~100% -> exact unbiased counts + exact R-18% & AI%!
        q.push({ tag: `${cleanBase} R-18`, order: 'date_d', aiFilter: '1', label: '手绘 R-18 最新段', pairKey: 'nonai_r18' });
        q.push({ tag: `${cleanBase} R-18`, order: 'date', aiFilter: '1', label: '手绘 R-18 最早段', pairOf: 'nonai_r18' });
        q.push({ tag: `${cleanBase} -R-18`, order: 'date_d', aiFilter: '1', label: '手绘全年龄 最新段', pairKey: 'nonai_safe' });
        q.push({ tag: `${cleanBase} -R-18`, order: 'date', aiFilter: '1', label: '手绘全年龄 最早段', pairOf: 'nonai_safe' });
        q.push({ tag: `${cleanBase} R-18 (AIイラスト OR AI生成 OR NovelAI OR AIart)`, order: 'date_d', aiFilter: '0', label: 'AI R-18 最新段', pairKey: 'ai_r18' });
        q.push({ tag: `${cleanBase} R-18 (AIイラスト OR AI生成 OR NovelAI OR AIart)`, order: 'date', aiFilter: '0', label: 'AI R-18 最早段', pairOf: 'ai_r18' });
        q.push({ tag: `${cleanBase} -R-18 (AIイラスト OR AI生成 OR NovelAI OR AIart)`, order: 'date_d', aiFilter: '0', label: 'AI全年龄 最新段', pairKey: 'ai_safe' });
        q.push({ tag: `${cleanBase} -R-18 (AIイラスト OR AI生成 OR NovelAI OR AIart)`, order: 'date', aiFilter: '0', label: 'AI全年龄 最早段', pairOf: 'ai_safe' });
        q.push({ tag: `${cleanBase} R-18`, order: 'date_d', aiFilter: '0', label: 'R-18 全量补充(最新)', pairKey: 'all_r18' });
        q.push({ tag: `${cleanBase} R-18`, order: 'date', aiFilter: '0', label: 'R-18 全量补充(最早)', pairOf: 'all_r18' });
        q.push({ tag: `${cleanBase} -R-18`, order: 'date_d', aiFilter: '0', label: '全年龄 全量补充(最新)', pairKey: 'all_safe' });
        q.push({ tag: `${cleanBase} -R-18`, order: 'date', aiFilter: '0', label: '全年龄 全量补充(最早)', pairOf: 'all_safe' });
      }
      return q;
    };

    const computeOldestDate = () => {
      let oldest = '';
      for (const w of accumWorks.values()) {
        const d = String(w.createDate || '').slice(0, 10);
        if (d && (!oldest || d < oldest)) oldest = d;
      }
      return oldest;
    };

    const computeNewestDate = () => {
      let newest = '';
      for (const w of accumWorks.values()) {
        const d = String(w.createDate || '').slice(0, 10);
        if (d && (!newest || d > newest)) newest = d;
      }
      return newest;
    };

    const checkpointToIndexedDb = async (stillHasMore = false, newlyCovered = null) => {
      const curKey = makeCacheKey(source, primaryResolvedTag, mode);
      const prevMaster = wipeMasterCache
        ? null
        : (preExistingMasterCache && preExistingMasterCache.key === curKey
            ? preExistingMasterCache
            : await PulseCacheDB.get(curKey));
      const mergedMap = new Map();
      if (prevMaster && Array.isArray(prevMaster.artworks) && (prevMaster.sMode || 's_tag') === sMode && ((prevMaster.type || 'all') === type || (prevMaster.type || 'all') === 'all')) {
        for (const pw of prevMaster.artworks) {
          if (pw && pw.id) mergedMap.set(String(pw.id), pw);
        }
      }
      for (const [idStr, w] of accumWorks.entries()) {
        mergedMap.set(idStr, w);
      }
      const worksArr = Array.from(mergedMap.values());
      if (!worksArr.length) return;

      let mergedOldest = '';
      let mergedNewest = '';
      for (let i = 0; i < worksArr.length; i++) {
        const d = String(worksArr[i].createDate || '').slice(0, 10);
        if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) {
          if (!mergedOldest || d < mergedOldest) mergedOldest = d;
          if (!mergedNewest || d > mergedNewest) mergedNewest = d;
        }
      }
      const prevCov = prevMaster ? inferCacheCoveredIntervals(prevMaster) : [];
      const mergedCovered = normalizeDateIntervals([
        ...prevCov,
        ...(Array.isArray(newlyCovered) ? newlyCovered : [])
      ]);
      const prevWasFullComplete = Boolean(prevMaster && !prevMaster.hasMore && !prevMaster.dateRange);
      const nowCoversFull = mergedCovered.some(([cs, ce]) => cs <= '2007-09-01' && ce >= (mergedNewest || '2007-09-01'));
      const masterTotal = (!isDateRangeDepth && knownTotalPosts > 0)
        ? Math.max(knownTotalPosts, Number(prevMaster?.pixivTotal || 0))
        : (Number(prevMaster?.pixivTotal || 0) || (!isDateRangeDepth ? knownTotalPosts : 0));
      const masterBreakdown = (!isDateRangeDepth && knownBreakdown)
        ? knownBreakdown
        : (prevMaster?.totalBreakdown || null);
      const effectiveHasMore = prevWasFullComplete || nowCoversFull ? false : Boolean(stillHasMore);
      const effectiveDateRange = (prevWasFullComplete || nowCoversFull || (prevMaster && !prevMaster.dateRange && (prevMaster.artworks?.length || 0) > accumWorks.size))
        ? ''
        : (isDateRangeDepth ? `${userStartDate}~${userEndDate}` : '');

      const cacheRecord = {
        key: curKey,
        source,
        primaryTag: primaryResolvedTag,
        mode,
        sMode,
        type: (prevMaster && (prevMaster.type || 'all') === 'all' && worksArr.length > accumWorks.size) ? 'all' : type,
        order,
        dateRange: effectiveDateRange,
        coveredRanges: mergedCovered,
        pixivTotal: masterTotal,
        totalBreakdown: masterBreakdown,
        pagesScanned: Math.max(totalPagesScanned, Number(prevMaster?.pagesScanned || 0)),
        engine: lastEngine,
        hasMore: effectiveHasMore,
        oldestDate: mergedOldest,
        newestDate: mergedNewest,
        nextCursor: cursor,
        artworks: worksArr,
        translations: { ...(prevMaster?.translations || {}), ...accumTrans },
        nativeTagCategories: { ...(prevMaster?.nativeTagCategories || {}), ...accumNativeCats },
        danbooruMap: { ...(prevMaster?.danbooruMap || {}), ...accumDanbooru }
      };
      const maxBytes = state.cacheLimitMb > 0 ? state.cacheLimitMb * 1024 * 1024 : 0;
      await PulseCacheDB.putWithEviction(cacheRecord, maxBytes);
      refreshCacheBadge();
      return cacheRecord;
    };

    const flushDataset = (forceRender = false, stillHasMore = false) => {
      if (abortCtrl.signal.aborted && !accumWorks.size) return;
      const now = Date.now();
      const count = accumWorks.size;
      const renderInterval = count < 1500 ? 450 : (count < 6000 ? 1200 : (count < 15000 ? 2400 : 4000));
      const needRender = forceRender || (now - lastSnapshotRenderAt >= renderInterval && count !== lastRenderedCount);
      const needCkpt = count - lastCheckpointSize >= 3000;
      $('engineSourceIndicator').textContent = `${lastEngine} · ${totalPagesScanned}P`;
      if (!needRender && !needCkpt) return;
      const rawArr = Array.from(accumWorks.values());
      const worksArr = isDateRangeDepth ? rawArr.filter(isWorkInDateRange) : rawArr;
      // Reset once for a new result, not at every chunk boundary or same-query resume.
      if (!lastSnapshotRenderAt) {
        const previous = state.rawDataset;
        const resuming = opts.resumeFromCache && previous?.source === source &&
          previous.primaryTag === primaryResolvedTag && (!previous.mode || previous.mode === mode);
        if (!resuming) resetDatasetView();
      }
      state.rawDataset = {
        source,
        primaryTag: primaryResolvedTag,
        pixivTotal: knownTotalPosts,
        totalBreakdown: knownBreakdown,
        pagesScanned: totalPagesScanned,
        engine: lastEngine,
        hasMore: stillHasMore,
        oldestDate: computeOldestDate(),
        artworks: worksArr,
        translations: accumTrans,
        nativeTagCategories: accumNativeCats,
        danbooruMap: accumDanbooru
      };
      if (needCkpt) {
        lastCheckpointSize = rawArr.length;
        checkpointToIndexedDb(stillHasMore);
      }
      if (needRender) {
        lastSnapshotRenderAt = now;
        lastRenderedCount = count;
        recomputeAndRender();
      }
    };

    let crawlDiagSummary = '';

    try {
      // Direct Chrome Userscript v4.1+ Pixiv Web AJAX mode: uses user's REAL logged-in Chrome Pixiv session!
      // Full R-18 + True AI (ai_type=0) + self-diagnosing bi-directional date-window engine + anti-WAF mega-crawl pacing!
      // CRITICAL: ONLY run when Chrome actually has a verified Pixiv session (so Guest mode NEVER hits 0%-R18 Web AJAX!).
      if (source === 'pixiv' && state.bridgeFetchAvailable && typeof window._pixezBridgeFetch === 'function' && hasVerifiedChromePixivSession) {
        const sleepCountdownBridge = async (totalSec, formatMsg) => {
          const secs = Math.max(1, Math.ceil(Number(totalSec) || 1));
          for (let rem = secs; rem >= 1 && !abortCtrl.signal.aborted; rem--) {
            if (typeof formatMsg === 'function') progressText.textContent = formatMsg(rem);
            await abortableSleep(1000);
          }
        };
        const encodePixivPath = (t) => encodeURIComponent(t).replace(/%2F/gi, '%252F');
        const webOrd = order === 'date' ? 'date' : 'date_d';
        const shiftYmd = (d, delta) => {
          const ts = Date.parse(`${d}T00:00:00Z`) + delta * 86400000;
          return Number.isFinite(ts) ? new Date(ts).toISOString().slice(0, 10) : '';
        };
        const todayYmd = new Date().toISOString().slice(0, 10);
        const minStopBound = userStartDate || '2007-09-01';
        const maxStopBound = userEndDate || todayYmd;

        lastEngine = 'USERSCRIPT-PIXIV-DIRECT';
        let bridgeWorked = false;
        let handoffToOAuthAppApi = false;
        let seg1OldestDate = '';
        let dateFilterStrategy = 'bounded_360'; // bounded_360 | ecd_only | bounded_90 | unsupported

        // Steady 2-way 50ms pacing when healthy (120 works/RTT = ~250-350 works/sec, avoids Pixiv's 3-way 0ms logged-in soft-throttle!);
        // ONLY steps down to 1-way + quiet backoff on real HTTP 429/403 OR silent HTTP-200 empty-data soft-throttles, then smoothly recovers!
        let concurrency = 2;
        let maxSafeConcurrency = 2;
        let pageDelayMs = 50;
        let learnedSafeDelayMs = 50;
        let cleanPagesSinceThrottle = 0;
        let throttleUntilTs = 0;
        let throttleCount = 0;
        let softThrottleCount = 0;
        let lastFailStatus = 0;
        let lastExitReason = '';
        let sessionPagesFetched = 0;
        let lastHealthOkPage = -999;
        let lastHealthOkTs = 0;

        const getEffectivePacing = () => {
          if (throttleCount > 0 || softThrottleCount > 0) {
            return {
              conc: Math.max(1, Math.min(concurrency, maxSafeConcurrency)),
              delay: Math.max(pageDelayMs, learnedSafeDelayMs, 140),
              segPause: 500
            };
          }
          return { conc: 2, delay: 50, segPause: 150 };
        };

        // Density-based hollow gap detector (immune to scattered R-18 or manga works bridging an All-Age hole!):
        // Inspects monthly work counts (optionally All-Age only) to find every contiguous low-density era
        // between dense collected eras, plus any sparse tail before the first dense era!
        const detectDensityHollowGaps = (onlySafe = false) => {
          const monthCounts = new Map();
          let minMonth = '';
          let maxMonth = '';
          let totalChecked = 0;
          for (const w of accumWorks.values()) {
            if (onlySafe && w.xRestrict >= 1) continue;
            const y = String(w.createDate || '').slice(0, 10);
            if (!y || !/^\d{4}-\d{2}-\d{2}$/.test(y)) continue;
            const ym = y.slice(0, 7);
            monthCounts.set(ym, (monthCounts.get(ym) || 0) + 1);
            if (!minMonth || ym < minMonth) minMonth = ym;
            if (!maxMonth || ym > maxMonth) maxMonth = ym;
            totalChecked++;
          }
          if (totalChecked < 1200 || !minMonth || !maxMonth || minMonth === maxMonth) return [];

          const allMonths = [];
          let [cy, cm] = minMonth.split('-').map(Number);
          const [ey, em] = maxMonth.split('-').map(Number);
          while (cy < ey || (cy === ey && cm <= em)) {
            allMonths.push(`${String(cy).padStart(4, '0')}-${String(cm).padStart(2, '0')}`);
            cm++;
            if (cm > 12) { cm = 1; cy++; }
          }
          if (allMonths.length < 4) return [];

          const nonZero = allMonths.map((m) => monthCounts.get(m) || 0).filter((c) => c > 0).sort((a, b) => a - b);
          if (nonZero.length < 4) return [];
          const p75 = nonZero[Math.floor(nonZero.length * 0.75)];
          const denseMin = Math.max(25, Math.floor(p75 * 0.30));
          const sparseMax = Math.max(18, Math.floor(p75 * 0.22));

          let firstDenseIdx = -1;
          let lastDenseIdx = -1;
          for (let i = 0; i < allMonths.length; i++) {
            if ((monthCounts.get(allMonths[i]) || 0) >= denseMin) {
              if (firstDenseIdx < 0) firstDenseIdx = i;
              lastDenseIdx = i;
            }
          }
          if (firstDenseIdx < 0) return [];

          const endOfMonthYmd = (ym) => {
            const [hy, hm] = ym.split('-').map(Number);
            const lastDay = new Date(Date.UTC(hy, hm, 0)).getUTCDate();
            return `${ym}-${String(lastDay).padStart(2, '0')}`;
          };

          // Record exact oldest/newest date inside each month so gap bounds align to the EXACT day (zero wasted edge days!)
          const monthOldest = new Map();
          const monthNewest = new Map();
          for (const w of accumWorks.values()) {
            if (onlySafe && w.xRestrict >= 1) continue;
            const y = String(w.createDate || '').slice(0, 10);
            if (!y || !/^\d{4}-\d{2}-\d{2}$/.test(y)) continue;
            const ym = y.slice(0, 7);
            if (!monthOldest.has(ym) || y < monthOldest.get(ym)) monthOldest.set(ym, y);
            if (!monthNewest.has(ym) || y > monthNewest.get(ym)) monthNewest.set(ym, y);
          }

          const holes = [];
          let i = firstDenseIdx + 1;
          while (i < lastDenseIdx) {
            if ((monthCounts.get(allMonths[i]) || 0) <= sparseMax) {
              const startIdx = i;
              while (i < lastDenseIdx && (monthCounts.get(allMonths[i]) || 0) <= sparseMax) i++;
              const endIdx = i - 1;
              const lowBorderYm = allMonths[Math.max(firstDenseIdx, startIdx - 1)];
              const highBorderYm = allMonths[Math.min(lastDenseIdx, endIdx + 1)];
              const exactLow = monthNewest.get(lowBorderYm) || `${lowBorderYm}-01`;
              const exactHigh = monthOldest.get(highBorderYm) || endOfMonthYmd(highBorderYm);
              holes.push({
                gapLow: shiftYmd(exactLow, -2) || exactLow,
                gapHigh: shiftYmd(exactHigh, 1) || exactHigh,
                months: endIdx - startIdx + 1
              });
            } else {
              i++;
            }
          }
          // Also handle sparse early tail when random old works (e.g. 2011) exist well before firstDenseIdx (e.g. 2020-12)!
          if (holes.length === 0 && firstDenseIdx >= 3) {
            const highBorderYm = allMonths[firstDenseIdx];
            const exactHigh = monthOldest.get(highBorderYm) || endOfMonthYmd(highBorderYm);
            holes.push({
              gapLow: minStopBound,
              gapHigh: shiftYmd(exactHigh, 1) || exactHigh,
              months: firstDenseIdx
            });
          }
          holes.sort((a, b) => b.months - a.months || b.gapHigh.localeCompare(a.gapHigh));
          return holes;
        };

        const detectHollowDateGap = () => {
          // 1) If mode includes R-18 and we are missing a large chunk of R-18 works (e.g. after an anon-only pass!),
          //    anchor directly at the oldest collected R-18 date so Pass 1 immediately sweeps missing R-18 years!
          const expR18 = Number(knownBreakdown?.totalR18 || knownBreakdown?.r18 || 0);
          if (mode !== 'safe' && expR18 > 500) {
            let r18Count = 0;
            let r18Oldest = '';
            for (const w of accumWorks.values()) {
              if (w.xRestrict >= 1) {
                r18Count++;
                const y = String(w.createDate || '').slice(0, 10);
                if (y && /^\d{4}-\d{2}-\d{2}$/.test(y) && (!r18Oldest || y < r18Oldest)) r18Oldest = y;
              }
            }
            if (r18Count < expR18 * 0.82 && r18Oldest && r18Oldest > '2018-06-01') {
              return { gapLow: minStopBound, gapHigh: shiftYmd(r18Oldest, 1) || r18Oldest, months: 36, isR18Hole: true };
            }
          }
          // 2) Check All-Age density first when mode !== 'r18' so scattered R-18/manga works NEVER hide an All-Age hole!
          if (mode !== 'r18') {
            const safeHoles = detectDensityHollowGaps(true);
            if (safeHoles.length > 0) return safeHoles[0];
          }
          const allHoles = detectDensityHollowGaps(false);
          if (allHoles.length > 0) return allHoles[0];
          return null;
        };

        const bridgeMissingGaps =
          (typeof explicitMissingGaps !== 'undefined' && Array.isArray(explicitMissingGaps) && explicitMissingGaps.length > 0)
            ? explicitMissingGaps
            : ((resumeRec && Array.isArray(resumeRec._missingGaps) && resumeRec._missingGaps.length > 0)
                ? resumeRec._missingGaps
                : null);
        const initialHollowGap = (!userStartDate && !userEndDate && !bridgeMissingGaps) ? detectHollowDateGap() : null;
        if (initialHollowGap) {
          if (webOrd === 'date_d') activeEndDate = initialHollowGap.gapHigh;
          else activeStartDate = initialHollowGap.gapLow;
        }

        const fetchOneBridgePage = async (pageNum, segHint, ov = null) => {
          const useOrd = ov?.ord || webOrd;
          const useMode = ov?.sliceMode || mode;
          const useAi = ov?.sliceAiType !== undefined ? ov.sliceAiType : 0;
          const useType = ov?.sliceType || type;
          const useWord = ov?.sliceWord || primaryResolvedTag;
          const useAnon = Boolean(ov?.anonymous);
          const useScd = ov?.scd || '';
          const useEcd = ov?.ecd || '';
          const isHealthProbe = Boolean(ov?.isHealthProbe);
          const segExpTot = Number(ov?.segExpectedTotal || 0);
          const segSawUnder55 = Boolean(ov?.segSawUnder55);
          const dateQs = `${useScd ? `&scd=${encodeURIComponent(useScd)}` : ''}${useEcd ? `&ecd=${encodeURIComponent(useEcd)}` : ''}`;
          const targetUrl = `https://www.pixiv.net/ajax/search/artworks/${encodePixivPath(useWord)}?word=${encodeURIComponent(useWord)}&order=${useOrd}&mode=${encodeURIComponent(useMode)}&p=${pageNum}&s_mode=${encodeURIComponent(sMode)}&type=${encodeURIComponent(useType)}&ai_type=${useAi}&lang=zh${dateQs}`;
          // True sliding-window-friendly quiet cooldown (stops poking Pixiv every 2s so WAF bucket actually drains!)
          const backoffSec = isHealthProbe ? [3] : [8, 20, 45, 90, 150];
          for (let attempt = 0; attempt < backoffSec.length; attempt++) {
            if (abortCtrl.signal.aborted) return { json: null, throttled: false, status: 0 };
            const gateWait = throttleUntilTs - Date.now();
            if (!isHealthProbe && gateWait > 50) {
              await abortableSleep(gateWait);
              if (abortCtrl.signal.aborted) return { json: null, throttled: false, status: 0 };
            }
            const r = await window._pixezBridgeFetch(targetUrl, { timeout: 35000, anonymous: useAnon });
            if (r && r.ok && r.json && !r.json.error && r.json.body) {
              if (isHealthProbe) {
                return { json: r.json, throttled: false, status: r.status || 200 };
              }
              const blk = r.json.body.illustManga || r.json.body.illust || r.json.body.manga || {};
              const dList = Array.isArray(blk.data) ? blk.data : [];
              const bTot = Number(blk.total || 0);
              const expR18 = Number(knownBreakdown?.totalR18 || knownBreakdown?.r18 || 0);
              const expSafe = Number(knownBreakdown?.totalSafe || knownBreakdown?.safe || 0);
              const maxValidP = useAnon ? 10 : 85;
              const prevOffset = (pageNum - 1) * 60;
              // Exclude Pixiv's ~2-12% deleted/muted/MyPixiv ghost-index tail when a short page (<55 items) was already seen,
              // and verify ambiguous 88%-100% tail pages with 1 undated health probe instead of triggering a false 90s cooldown!
              const safeBTotCutoff = pageNum <= 2 ? bTot : Math.max(0, Math.floor(bTot * 0.88) - 60);
              const safeSegCutoff = pageNum <= 2 ? segExpTot : Math.max(0, Math.floor(segExpTot * 0.88) - 60);
              const inAmbiguousGhostTail =
                !useAnon &&
                !segSawUnder55 &&
                dList.length === 0 &&
                pageNum > 2 &&
                pageNum <= maxValidP &&
                ((bTot > 0 && prevOffset >= safeBTotCutoff && prevOffset < bTot) ||
                  (segExpTot > 0 && prevOffset >= safeSegCutoff && prevOffset < segExpTot));

              let isSilentEmptyThrottle =
                !segSawUnder55 &&
                ((bTot > 0 && dList.length === 0 && pageNum <= maxValidP && prevOffset < safeBTotCutoff) ||
                  (!useAnon && segExpTot > 0 && dList.length === 0 && pageNum <= 85 && prevOffset < safeSegCutoff) ||
                  (!useAnon && !useScd && !useEcd && bTot === 0 && useAi === 0 && useType === type && dList.length === 0 && pageNum <= 80 &&
                    ((useMode === 'r18' && Math.floor(expR18 * 0.88) - 60 > prevOffset) ||
                      (useMode !== 'r18' && Math.floor(knownTotalPosts * 0.88) - 60 > prevOffset))) ||
                  (!useAnon && useMode === 'all' && !useScd && !useEcd && expR18 > 200 && expSafe > 0 && bTot > 0 &&
                    Math.abs(bTot - expSafe) <= 60 && knownTotalPosts - bTot > 200));

              // Send 1 lightweight undated health probe when:
              // (a) Dated logged-in p=1 returns { total: 0, data: [] } while site still has hundreds of uncollected works, OR
              // (b) Segment hit the 88%-100% ghost-index tail right after a full 60-item page (`inAmbiguousGhostTail`)!
              const needDatedZeroProbe =
                !useAnon &&
                (useScd || useEcd) &&
                pageNum === 1 &&
                bTot === 0 &&
                dList.length === 0 &&
                knownTotalPosts > accumWorks.size + 250 &&
                (attempt > 0 || (sessionPagesFetched - lastHealthOkPage >= 15 && Date.now() - lastHealthOkTs >= 15000));
              if (!isSilentEmptyThrottle && (needDatedZeroProbe || (inAmbiguousGhostTail && attempt === 0))) {
                const hp = await fetchOneBridgePage(1, segHint, {
                  ord: 'date_d',
                  sliceMode: useMode,
                  sliceAiType: useAi,
                  sliceType: useType,
                  sliceWord: useWord,
                  scd: '',
                  ecd: '',
                  anonymous: false,
                  isHealthProbe: true
                });
                const hBlk = hp?.json?.body ? (hp.json.body.illustManga || hp.json.body.illust || hp.json.body.manga || {}) : null;
                const hList = Array.isArray(hBlk?.data) ? hBlk.data : [];
                const hTot = Number(hBlk?.total || 0);
                const healthDowngraded =
                  useMode === 'all' && expR18 > 200 && expSafe > 0 && hTot > 0 &&
                  Math.abs(hTot - expSafe) <= 60 && knownTotalPosts - hTot > 200;
                if (!hp?.json?.body || hList.length === 0 || healthDowngraded) {
                  isSilentEmptyThrottle = true;
                } else {
                  lastHealthOkPage = sessionPagesFetched;
                  lastHealthOkTs = Date.now();
                }
              }

              if (!isSilentEmptyThrottle) {
                return { json: r.json, throttled: attempt > 0, status: r.status || 200 };
              }
              if (attempt < backoffSec.length - 1) {
                const waitS = backoffSec[attempt];
                softThrottleCount++;
                maxSafeConcurrency = 1;
                concurrency = 1;
                learnedSafeDelayMs = Math.min(500, Math.max(learnedSafeDelayMs + 90, 240));
                pageDelayMs = learnedSafeDelayMs;
                cleanPagesSinceThrottle = 0;
                throttleUntilTs = Math.max(throttleUntilTs, Date.now() + waitS * 1000);
                await sleepCountdownBridge(waitS, (rem) => {
                  const bgTag = document.hidden ? ' [后台保活]' : '';
                  return `[油猴直连 Pixiv]${segHint}${bgTag} 检测到登录态隐性空页限流，静默冷却剩余 ${rem}s/${waitS}s 后自动重试第 ${pageNum} 页 (${attempt + 1}/${backoffSec.length - 1} · 已采 ${accumWorks.size.toLocaleString()} 作)...`;
                });
                continue;
              }
              return { json: null, throttled: true, softExhausted: true, status: r.status || 200 };
            }
            const st = Number(r?.status || 0);
            if (!isHealthProbe) lastFailStatus = st;
            const isRetryable =
              !r ||
              st === 429 ||
              st === 403 ||
              st >= 500 ||
              st === 0 ||
              Boolean(r.json?.error) ||
              (r.ok && !r.json?.body);
            if (!isHealthProbe && isRetryable && attempt < backoffSec.length - 1) {
              const waitS = backoffSec[attempt];
              throttleCount++;
              maxSafeConcurrency = 1;
              concurrency = 1;
              learnedSafeDelayMs = Math.min(500, Math.max(learnedSafeDelayMs + 90, 220));
              pageDelayMs = learnedSafeDelayMs;
              cleanPagesSinceThrottle = 0;
              throttleUntilTs = Math.max(throttleUntilTs, Date.now() + waitS * 1000);
              await sleepCountdownBridge(waitS, (rem) => {
                const bgTag = document.hidden ? ' [后台保活]' : '';
                return `[油猴直连 Pixiv]${segHint}${bgTag} 上游限流(HTTP ${st || 'ERR'})，静默冷却剩余 ${rem}s/${waitS}s 后自动续采第 ${pageNum} 页 (${attempt + 1}/${backoffSec.length - 1} · 已采 ${accumWorks.size.toLocaleString()} 作 · 无需手动操作)...`;
              });
              continue;
            }
            return { json: null, throttled: isRetryable, status: st };
          }
          return { json: null, throttled: true, status: lastFailStatus };
        };

        const ingestBridgePageJson = (json, trackSeg, updateSiteTotal = false) => {
          const b = json.body;
          const blk = b.illustManga || b.illust || b.manga || {};
          const blkTotal = Number(blk.total || 0);
          if (blkTotal > trackSeg.expectedTotal) trackSeg.expectedTotal = blkTotal;
          if (updateSiteTotal && blkTotal > knownTotalPosts) knownTotalPosts = blkTotal;
          if (b.tagTranslation) {
            for (const [k, v] of Object.entries(b.tagTranslation)) {
              const tr = v.zh || v.zh_tw || v.en || v.romaji || '';
              if (tr) accumTrans[k] = tr;
            }
          }
          const list = Array.isArray(blk.data) ? blk.data : [];
          let pageRaw = 0;
          let pageNew = 0;
          let firstYmd = '';
          let lastYmd = '';
          // Only mark naturalEnd on empty list OR 2 consecutive short (<20) pages (prevents a single sparse/deleted page from aborting seg 1 early!)
          if (list.length === 0) {
            trackSeg.naturalEnd = true;
          } else {
            trackSeg.sawUnder55 = list.length < 55;
            if (list.length < 20) {
              trackSeg.shortStreak = (trackSeg.shortStreak || 0) + 1;
              if (trackSeg.shortStreak >= 2 || (blkTotal > 0 && blkTotal < 120)) trackSeg.naturalEnd = true;
            } else {
              trackSeg.shortStreak = 0;
            }
          }
          for (const item of list) {
            if (!canAcceptMoreWorks()) break;
            if (!item || !item.id || item.isAdContainer) continue;
            pageRaw++;
            const idStr = String(item.id);
            const cDate = String(item.createDate || '');
            const ymd = cDate.slice(0, 10);
            if (ymd) {
              if (!firstYmd) firstYmd = ymd;
              lastYmd = ymd;
              if (!trackSeg.oldest || ymd < trackSeg.oldest) trackSeg.oldest = ymd;
              if (!trackSeg.newest || ymd > trackSeg.newest) trackSeg.newest = ymd;
              if (isDateRangeDepth) {
                if (userStartDate && ymd < userStartDate) {
                  if ((trackSeg.ord || webOrd) === 'date_d') trackSeg.naturalEnd = true;
                  continue;
                }
                if (userEndDate && ymd > userEndDate) {
                  if ((trackSeg.ord || webOrd) === 'date') trackSeg.naturalEnd = true;
                  continue;
                }
              }
            }
            if (accumWorks.has(idStr)) continue;
            const tags = Array.isArray(item.tags) ? item.tags.filter(Boolean) : [];
            const itemXRestrict = Number(item.xRestrict || 0);
            const itemIsR18 = itemXRestrict > 0 || tags.some((t) => /^r-?18g?$/i.test(String(t)));
            if ((trackSeg.sliceMode || mode) === 'r18' && !itemIsR18) continue;
            if ((trackSeg.sliceMode || mode) === 'safe' && itemIsR18) continue;
            accumWorks.set(idStr, {
              id: idStr,
              source: 'pixiv',
              title: item.title || '无题',
              tags,
              userId: String(item.userId || ''),
              userName: item.userName || '',
              thumbUrl: item.url || '',
              createDate: cDate,
              pageCount: Number(item.pageCount || 1),
              illustType: Number(item.illustType || 0),
              xRestrict: Number(item.xRestrict || 0),
              isAi: item.aiType === 2 || tags.some((t) => /^(AIイラスト|AI生成|AIart|NovelAI)$/i.test(t)),
              bookmarkCount: Number(item.bookmarkCount || item.totalBookmarks || 0)
            });
            pageNew++;
          }
          return { pageRaw, pageNew, firstYmd, lastYmd, blkTotal, shortList: list.length < 20 };
        };

        const peekBridgeDateBounds = (json) => {
          const b = json?.body;
          const blk = b?.illustManga || b?.illust || b?.manga || {};
          const list = Array.isArray(blk.data) ? blk.data : [];
          let firstYmd = '';
          let lastYmd = '';
          let raw = 0;
          let fresh = 0;
          const ymds = [];
          for (const item of list) {
            if (!item || !item.id || item.isAdContainer) continue;
            raw++;
            const ymd = String(item.createDate || '').slice(0, 10);
            if (ymd && /^\d{4}-\d{2}-\d{2}$/.test(ymd)) {
              if (!firstYmd) firstYmd = ymd;
              lastYmd = ymd;
              ymds.push(ymd);
            }
            if (!accumWorks.has(String(item.id))) fresh++;
          }
          ymds.sort();
          const medianYmd = ymds.length ? ymds[Math.floor(ymds.length / 2)] : firstYmd;
          return { raw, fresh, firstYmd, lastYmd, medianYmd, total: Number(blk.total || 0) };
        };

        // Reusable chronological segmented sweep (works in BOTH date_d backward and date forward directions, and optional mode override e.g. 'r18'!)
        const runChronoSweep = async (sweepOrd, boundMin, boundMax, initStart, initEnd, phasePrefix = '', sweepModeOverride = '') => {
          const effSweepMode = sweepModeOverride || mode;
          const hadPreExistingCache = accumWorks.size > 0;
          // NOTE: On Pixiv Web AJAX, `scd` WITHOUT `ecd` is ignored and defaults to [today-365d, today]!
          // Therefore `order=date` MUST ALWAYS pass BOTH `scd` and `ecd`, while `ecd_only` applies strictly to `date_d`!
          const makeWindow = (endStr, startStr, strat = dateFilterStrategy) => {
            if (strat === 'ecd_only' && sweepOrd === 'date_d') {
              return { start: '', end: endStr };
            }
            const spanDays = strat === 'bounded_90' ? 90 : 360;
            if (sweepOrd === 'date_d' && endStr && !startStr) {
              const s = shiftYmd(endStr, -spanDays);
              return { start: s && s > boundMin ? s : boundMin, end: endStr };
            }
            if (sweepOrd === 'date' && startStr && !endStr) {
              const e = shiftYmd(startStr, spanDays);
              return { start: startStr, end: e && e < boundMax ? e : boundMax };
            }
            return { start: startStr, end: endStr };
          };

          let bStartDate = initStart;
          let bEndDate = initEnd;
          ({ start: bStartDate, end: bEndDate } = makeWindow(bEndDate, bStartDate));

          const maxSegs = isAllMode || targetWorksLimit > 0 ? 600 : 30;
          let consecutiveEmptySegs = 0;
          let crowdedDaySteps = 0;
          let sweepSegsDone = 0;
          let sweepPagesDone = 0;
          let sweepOldest = '';
          let sweepNewest = '';
          let sweepAddedTotal = 0;
          let emptyProbeBudget = 2;

          for (let seg = 1; seg <= maxSegs && !abortCtrl.signal.aborted && !reachedDepthCap(); seg++) {
            sweepSegsDone = seg;
            const segTrack = {
              oldest: '',
              newest: '',
              expectedTotal: 0,
              sawUnder55: false,
              naturalEnd: false,
              ord: sweepOrd,
              sliceMode: effSweepMode
            };
            let segAdded = 0;
            let segRawTotal = 0;
            let segHitCeiling = false;
            let segFailedOut = false;
            let consecutiveBatchFails = 0;
            let consecutiveZeroNewPages = 0;
            let segPrevFirstId = '';
            let segSameFirstHits = 0;
            let dateFilterIgnoredOnSeg = false;
            let crowdedDayRetry = false;
            const segPageLimit = isAllMode || targetWorksLimit > 0 ? 1000 : Math.max(1, requestedMaxPages - totalPagesScanned);

            for (let p = 1; p <= segPageLimit && !abortCtrl.signal.aborted && !reachedDepthCap(); ) {
              const pacing = getEffectivePacing();
              const prefix = phasePrefix ? `${phasePrefix}·` : '';
              const segHint =
                bStartDate && bEndDate
                  ? ` [${prefix}分段#${seg} ${bStartDate}~${bEndDate}]`
                  : bEndDate
                  ? ` [${prefix}分段#${seg} 截止 ${bEndDate}]`
                  : bStartDate
                  ? ` [${prefix}分段#${seg} 起始 ${bStartDate}]`
                  : phasePrefix
                  ? ` [${phasePrefix}·分段#${seg}]`
                  : '';
              const curTotal = accumWorks.size;
              const targetW = targetWorksLimit > 0
                ? targetWorksLimit
                : isAllMode ? (knownTotalPosts || curTotal + 600) : requestedMaxPages * 60;
              const pct = Math.min(96, Math.max(4, Math.round((curTotal / Math.max(1, targetW)) * 96)));
              const denomLabel = targetWorksLimit > 0
                ? ` / 目标 ${targetWorksLimit.toLocaleString()}`
                : knownTotalPosts > 0 ? ` / ${knownTotalPosts.toLocaleString()}` : '';
              progressText.textContent = `[油猴直连 Pixiv]${segHint} 第 ${totalPagesScanned + 1} 页 · 已采集 ${curTotal.toLocaleString()}${denomLabel} 件作品`;
              progressPct.textContent = `${pct}%`;
              progressFill.style.width = `${pct}%`;

              // Always probe p=1 of a dated segment as a single page so we detect crowded boundaries or date-filter quirks cleanly!
              const isDatedSeg = Boolean(bStartDate || bEndDate);
              let batchLen = (p === 1 && isDatedSeg) ? 1 : pacing.conc;
              if (targetWorksLimit > 0) {
                const remPages = Math.max(1, Math.ceil((targetWorksLimit - accumWorks.size) / 60));
                batchLen = Math.min(batchLen, remPages);
              }
              if (p + batchLen - 1 > segPageLimit) batchLen = segPageLimit - p + 1;
              const pBatch = [];
              for (let k = 0; k < batchLen; k++) pBatch.push(p + k);

              const results = await Promise.all(
                pBatch.map((pageNum) =>
                  fetchOneBridgePage(pageNum, segHint, {
                    ord: sweepOrd,
                    sliceMode: effSweepMode,
                    scd: bStartDate,
                    ecd: bEndDate,
                    segExpectedTotal: segTrack.expectedTotal,
                    segSawUnder55: Boolean(segTrack.sawUnder55)
                  })
                )
              );
              let batchOk = 0;
              let batchRaw = 0;
              let batchNew = 0;
              let anyThrottled = false;
              let firstFailedPageInBatch = 0;

              // Self-diagnose date-window response on page 1 of a dated segment using median date (+3d JST/UTC tolerance)
              // so a single edited/out-of-order work NEVER falsely triggers date_filter_ignored!
              if (p === 1 && isDatedSeg && results.length === 1 && results[0].json?.body) {
                bridgeWorked = true;
                const peek = peekBridgeDateBounds(results[0].json);
                const endTol = bEndDate ? shiftYmd(bEndDate, 3) : '';
                const startTol = bStartDate ? shiftYmd(bStartDate, -3) : '';
                const refDate = peek.medianYmd || peek.firstYmd;
                const violatedBound =
                  (sweepOrd === 'date_d' && endTol && refDate && refDate > endTol) ||
                  (sweepOrd === 'date' && (
                    (startTol && refDate && refDate < startTol) ||
                    (endTol && refDate && refDate > endTol)
                  ));
                const suspiciousEmpty =
                  peek.raw === 0 && knownTotalPosts > accumWorks.size + 120 && dateFilterStrategy !== 'unsupported' && emptyProbeBudget > 0;

                if (violatedBound || suspiciousEmpty) {
                  if (suspiciousEmpty && !violatedBound) emptyProbeBudget--;
                  const probeDate = sweepOrd === 'date_d'
                    ? (bEndDate || computeOldestDate())
                    : (bStartDate || computeNewestDate());
                  let adaptedJson = null;

                  // Single-sided `ecd` probe ONLY for `date_d` (Pixiv ignores `scd` without `ecd`!)
                  if (sweepOrd === 'date_d' && probeDate && dateFilterStrategy !== 'ecd_only') {
                    const pr1 = await fetchOneBridgePage(1, `${segHint} [自动适配单边日期]`, { ord: 'date_d', sliceMode: effSweepMode, scd: '', ecd: probeDate });
                    if (pr1.json?.body) {
                      const pk1 = peekBridgeDateBounds(pr1.json);
                      const ok1 = pk1.raw > 0 && (pk1.medianYmd || pk1.firstYmd) <= shiftYmd(probeDate, 3);
                      if (ok1) {
                        dateFilterStrategy = 'ecd_only';
                        bStartDate = '';
                        bEndDate = probeDate;
                        adaptedJson = pr1.json;
                      }
                    }
                  }
                  if (!adaptedJson && probeDate && dateFilterStrategy === 'bounded_360') {
                    const w90 = makeWindow(
                      sweepOrd === 'date_d' ? probeDate : '',
                      sweepOrd === 'date' ? probeDate : '',
                      'bounded_90'
                    );
                    const pr2 = await fetchOneBridgePage(1, `${segHint} [自动适配90天窗口]`, { ord: sweepOrd, sliceMode: effSweepMode, scd: w90.start, ecd: w90.end });
                    if (pr2.json?.body) {
                      const pk2 = peekBridgeDateBounds(pr2.json);
                      const ref2 = pk2.medianYmd || pk2.firstYmd;
                      const ok2 = pk2.raw > 0 && (sweepOrd === 'date_d'
                        ? ref2 <= shiftYmd(w90.end, 3)
                        : (ref2 >= shiftYmd(w90.start, -3) && ref2 <= shiftYmd(w90.end, 3)));
                      if (ok2) {
                        dateFilterStrategy = 'bounded_90';
                        bStartDate = w90.start;
                        bEndDate = w90.end;
                        adaptedJson = pr2.json;
                      }
                    }
                  }
                  if (adaptedJson) {
                    results[0] = { json: adaptedJson, throttled: false, status: 200 };
                  } else if (violatedBound) {
                    dateFilterStrategy = 'unsupported';
                    dateFilterIgnoredOnSeg = true;
                    lastExitReason = 'date_filter_ignored';
                    break;
                  }
                } else if (peek.raw > 0 && peek.fresh === 0 && !violatedBound && crowdedDaySteps < 30 && !(initialHollowGap?.isR18Hole && effSweepMode !== 'r18')) {
                  // Boundary day(s) had >=60 works already collected -> jump straight past page 1's date span!
                  crowdedDaySteps++;
                  crowdedDayRetry = true;
                  if (peek.lastYmd && (!segTrack.oldest || peek.lastYmd < segTrack.oldest)) segTrack.oldest = peek.lastYmd;
                  if (peek.firstYmd && (!segTrack.newest || peek.firstYmd > segTrack.newest)) segTrack.newest = peek.firstYmd;
                  break;
                }
              }

              for (let idx = 0; idx < results.length; idx++) {
                const { json, throttled } = results[idx];
                if (throttled) anyThrottled = true;
                if (!json || !json.body) {
                  if (!firstFailedPageInBatch) firstFailedPageInBatch = pBatch[idx];
                  continue;
                }
                batchOk++;
                bridgeWorked = true;
                totalPagesScanned++;
                sessionPagesFetched++;
                sweepPagesDone++;
                const blkData = (json.body.illustManga || json.body.illust || json.body.manga || {}).data;
                const firstItem = Array.isArray(blkData) ? blkData.find((it) => it && it.id && !it.isAdContainer) : null;
                const curFirstId = firstItem ? String(firstItem.id) : '';
                if (curFirstId && curFirstId === segPrevFirstId) segSameFirstHits++;
                else segSameFirstHits = 0;
                if (curFirstId) segPrevFirstId = curFirstId;
                const ing = ingestBridgePageJson(json, segTrack, !phasePrefix && !sweepModeOverride && seg === 1 && !bStartDate && !bEndDate);
                batchRaw += ing.pageRaw;
                segRawTotal += ing.pageRaw;
                batchNew += ing.pageNew;
                segAdded += ing.pageNew;
                if (ing.pageRaw > 0 && ing.pageNew === 0) consecutiveZeroNewPages++;
                else if (ing.pageNew > 0) consecutiveZeroNewPages = 0;
              }

              // Handle BOTH full batch failure AND partial batch failure (NEVER skip a failed page inside a 2-way batch!)
              if (batchOk === 0 || firstFailedPageInBatch > 0) {
                if (firstFailedPageInBatch > 0 && batchOk > 0) {
                  p = firstFailedPageInBatch;
                }
                consecutiveBatchFails++;
                maxSafeConcurrency = 1;
                concurrency = 1;
                learnedSafeDelayMs = Math.min(500, Math.max(learnedSafeDelayMs + 90, 260));
                pageDelayMs = learnedSafeDelayMs;
                cleanPagesSinceThrottle = 0;
                await checkpointToIndexedDb(true);
                // Unattended persistence: quiet sliding-window cooldown up to 40 cycles, NEVER skipping page p!
                const maxWaitCycles = isAllMode || targetWorksLimit > 0 ? 40 : 6;
                if (consecutiveBatchFails <= maxWaitCycles) {
                  const waitS = Math.min(120, 25 + consecutiveBatchFails * 20);
                  await sleepCountdownBridge(waitS, (rem) =>
                    `[油猴直连 Pixiv]${segHint}${document.hidden ? ' [后台保活]' : ''} 上游限流(HTTP ${lastFailStatus || 'SOFT'})，静默冷却剩余 ${rem}s/${waitS}s 后自动重试第 ${p} 页 (${consecutiveBatchFails}/${maxWaitCycles} · 已保留 ${accumWorks.size.toLocaleString()} 作 · 无需手动操作)...`
                  );
                  continue;
                }
                segFailedOut = true;
                lastExitReason = `rate_limit_exhausted_http_${lastFailStatus || 'soft'}`;
                break;
              }

              consecutiveBatchFails = 0;
              p += pBatch.length;

              if (!anyThrottled && batchOk === pBatch.length) {
                cleanPagesSinceThrottle += batchOk;
                if ((throttleCount > 0 || softThrottleCount > 0) && cleanPagesSinceThrottle >= 50) {
                  if (learnedSafeDelayMs > 90) learnedSafeDelayMs = Math.max(90, learnedSafeDelayMs - 60);
                  pageDelayMs = learnedSafeDelayMs;
                  if (maxSafeConcurrency < 2) maxSafeConcurrency = 2;
                  if (concurrency < maxSafeConcurrency) concurrency++;
                  cleanPagesSinceThrottle = 0;
                }
              }

              flushDataset(false, true);
              if (!bridgeWorked || reachedDepthCap()) break;

              const stillHasMoreSiteWide = knownTotalPosts > 0 && accumWorks.size < knownTotalPosts - 50;
              const stillHasMoreInWindow = segTrack.expectedTotal > 0 && segRawTotal < segTrack.expectedTotal - 60;
              if (batchRaw === 0) {
                if (stillHasMoreInWindow || stillHasMoreSiteWide) segHitCeiling = true;
                else segTrack.naturalEnd = true;
                break;
              }
              // On normal crawls (and All-Age hollow-gap resumes), 2 zero-new pages means we reached an already-cached zone or page-85 ceiling;
              // ONLY when sweeping `mode=all` through an All-Age-dense cache to recover sparse R-18 works (`isR18Hole`),
              // rely on exact duplicate-page detection (`segSameFirstHits >= 1`) or `p > 85` so sparse R-18 pages never abort early!
              const isSparseR18Resume = Boolean(initialHollowGap?.isR18Hole && effSweepMode !== 'r18' && hadPreExistingCache);
              const hitZeroNewCeiling = isSparseR18Resume
                ? (segSameFirstHits >= 1 || (p > 85 && batchNew === 0))
                : (segSameFirstHits >= 1 || batchNew === 0 || consecutiveZeroNewPages >= 2);
              if (hitZeroNewCeiling) {
                segHitCeiling = true;
                break;
              }
              if (segTrack.naturalEnd) {
                if (stillHasMoreInWindow || stillHasMoreSiteWide) segHitCeiling = true;
                break;
              }
              if (p > 1000) { segHitCeiling = true; break; }
              if (pacing.delay > 0) await abortableSleep(pacing.delay);
            }

            if (segTrack.oldest && (!sweepOldest || segTrack.oldest < sweepOldest)) sweepOldest = segTrack.oldest;
            if (segTrack.newest && (!sweepNewest || segTrack.newest > sweepNewest)) sweepNewest = segTrack.newest;
            sweepAddedTotal += segAdded;

            if (dateFilterIgnoredOnSeg || segFailedOut) {
              await checkpointToIndexedDb(true);
              break;
            }
            if (crowdedDayRetry) {
              if (sweepOrd === 'date_d' && bEndDate) {
                const jumpCand = segTrack.oldest && segTrack.oldest < bEndDate ? segTrack.oldest : shiftYmd(bEndDate, -1);
                const nextEnd = jumpCand;
                if (!nextEnd || nextEnd < boundMin) { lastExitReason = 'reached_min_bound'; break; }
                ({ start: bStartDate, end: bEndDate } = makeWindow(nextEnd, ''));
              } else if (sweepOrd === 'date' && bStartDate) {
                const jumpCand = segTrack.newest && segTrack.newest > bStartDate ? segTrack.newest : shiftYmd(bStartDate, 1);
                const nextStart = jumpCand;
                if (!nextStart || nextStart > boundMax) { lastExitReason = 'reached_max_bound'; break; }
                ({ start: bStartDate, end: bEndDate } = makeWindow('', nextStart));
              }
              continue;
            }
            if (!bridgeWorked) break;
            if (!phasePrefix && seg === 1 && segTrack.oldest) seg1OldestDate = segTrack.oldest;
            await checkpointToIndexedDb(true);
            if (reachedDepthCap()) break;
            if (knownTotalPosts > 0 && accumWorks.size >= knownTotalPosts - 10) {
              lastExitReason = 'complete_total_reached';
              break;
            }

            if (segAdded > 0) {
              consecutiveEmptySegs = 0;
              crowdedDaySteps = 0;
            } else {
              consecutiveEmptySegs++;
            }

            const hasUnexploredDateSpan =
              sweepOrd === 'date_d'
                ? Boolean((bStartDate && bStartDate > boundMin) || (!bStartDate && bEndDate && bEndDate > boundMin))
                : Boolean((bEndDate && bEndDate < boundMax) || (!bEndDate && bStartDate && bStartDate < boundMax));
            const trulyExhausted =
              segTrack.naturalEnd &&
              !segHitCeiling &&
              !hasUnexploredDateSpan &&
              (segTrack.expectedTotal === 0 || segRawTotal >= segTrack.expectedTotal - 60) &&
              (knownTotalPosts === 0 || accumWorks.size >= knownTotalPosts - 50);
            if (trulyExhausted) { lastExitReason = 'truly_exhausted'; break; }
            // Fast-break if 4 consecutive yearly windows (~4 years) return 0 works while site still has large missing count
            // (e.g. logged-in Web search date cutoff around 6 years ago -> hand straight off to Pass 2 + Pass 3 gap filler!)
            const emptyLimit = (knownTotalPosts > 0 && accumWorks.size < knownTotalPosts - 300) ? 4 : 25;
            if (consecutiveEmptySegs >= emptyLimit) {
              lastExitReason = emptyLimit === 4 ? 'logged_in_date_cutoff' : 'empty_segs';
              break;
            }

            // Strictly monotonic date-window advancement (NEVER gets stuck repeating computeOldestDate()-1 in ecd_only mode!)
            if (sweepOrd === 'date_d') {
              let nextEnd = '';
              if (segAdded > 0) {
                const cand = segTrack.oldest || (!phasePrefix ? computeOldestDate() : '');
                nextEnd = cand && (!bEndDate || cand < bEndDate) ? cand : shiftYmd(bEndDate || cand, -1);
              } else if (segRawTotal > 0 && bEndDate) {
                nextEnd = shiftYmd(bEndDate, -1);
              } else if (bStartDate && bStartDate > boundMin) {
                nextEnd = shiftYmd(bStartDate, -1);
              } else if (bEndDate && bEndDate > boundMin) {
                nextEnd = shiftYmd(bEndDate, -180);
              } else {
                const cand = !phasePrefix ? computeOldestDate() : '';
                nextEnd = cand ? shiftYmd(cand, -1) : '';
              }
              if (bEndDate && nextEnd && nextEnd >= bEndDate) nextEnd = shiftYmd(bEndDate, -30);
              if (!nextEnd) { lastExitReason = 'empty_first_seg'; break; }
              if (nextEnd < boundMin) { lastExitReason = 'reached_min_bound'; break; }
              ({ start: bStartDate, end: bEndDate } = makeWindow(nextEnd, ''));
            } else {
              let nextStart = '';
              if (segAdded > 0) {
                const cand = segTrack.newest || (!phasePrefix ? computeNewestDate() : '');
                nextStart = cand && (!bStartDate || cand > bStartDate) ? cand : shiftYmd(bStartDate || cand, 1);
              } else if (segRawTotal > 0 && bStartDate) {
                nextStart = shiftYmd(bStartDate, 1);
              } else if (bEndDate && bEndDate < boundMax) {
                nextStart = shiftYmd(bEndDate, 1);
              } else if (bStartDate && bStartDate < boundMax) {
                nextStart = shiftYmd(bStartDate, 180);
              } else {
                const cand = !phasePrefix ? computeNewestDate() : '';
                nextStart = cand ? shiftYmd(cand, 1) : '';
              }
              if (bStartDate && nextStart && nextStart <= bStartDate) nextStart = shiftYmd(bStartDate, 30);
              if (!nextStart) { lastExitReason = 'empty_first_seg'; break; }
              if (nextStart > boundMax) { lastExitReason = 'reached_max_bound'; break; }
              ({ start: bStartDate, end: bEndDate } = makeWindow('', nextStart));
            }
            const segPause = getEffectivePacing().segPause;
            if (segPause > 0) await abortableSleep(segPause);
          }
          return {
            segsDone: sweepSegsDone,
            pagesDone: sweepPagesDone,
            exitReason: lastExitReason,
            oldest: sweepOldest,
            newest: sweepNewest,
            added: sweepAddedTotal
          };
        };

        // Top-up grab for brand-new uploads when resuming a cache whose Pixiv site total increased (e.g. +3 new works today!)
        if (
          resumeRec &&
          webOrd === 'date_d' &&
          !userStartDate &&
          !userEndDate &&
          knownTotalPosts > Number(resumeRec.pixivTotal || 0) &&
          !abortCtrl.signal.aborted &&
          !reachedDepthCap()
        ) {
          const topTrack = { oldest: '', newest: '', expectedTotal: 0, naturalEnd: false, ord: 'date_d' };
          for (let tp = 1; tp <= 5 && !abortCtrl.signal.aborted && !reachedDepthCap(); tp++) {
            const tr = await fetchOneBridgePage(tp, ' [顶部增量补新]', { ord: 'date_d', scd: '', ecd: '' });
            if (!tr?.json?.body) break;
            bridgeWorked = true;
            totalPagesScanned++;
            sessionPagesFetched++;
            const ing = ingestBridgePageJson(tr.json, topTrack, tp === 1);
            flushDataset(false, true);
            if (ing.pageRaw === 0 || ing.pageNew === 0 || topTrack.naturalEnd) break;
          }
        }

        // PASS 1: Primary chronological segmented crawl (or surgical complement-gap sweep when `bridgeMissingGaps` is present!)
        const p1Before = accumWorks.size;
        const p1PagesBefore = totalPagesScanned;
        const skipPass1AlreadyComplete = Boolean(
          resumeRec &&
          !bridgeMissingGaps &&
          !initialHollowGap &&
          knownTotalPosts > 0 &&
          accumWorks.size >= knownTotalPosts - Math.max(120, Math.round(knownTotalPosts * 0.05))
        );
        let pass1Res;
        let anyGapCutShort = false;
        if (skipPass1AlreadyComplete) {
          pass1Res = { segsDone: 0, pagesDone: 0, exitReason: 'complete_total_reached', oldest: computeOldestDate(), newest: computeNewestDate(), added: 0 };
        } else if (bridgeMissingGaps && bridgeMissingGaps.length > 0) {
          let totalSegs = 0;
          let totalPages = 0;
          let lastReason = 'ok';
          let gOldest = '';
          let gNewest = '';
          let gAdded = 0;
          for (let gi = 0; gi < bridgeMissingGaps.length && !abortCtrl.signal.aborted && !reachedDepthCap(); gi++) {
            const [rawGMin, rawGMax] = bridgeMissingGaps[gi];
            const padMin = shiftYmd(rawGMin, -1);
            const padMax = shiftYmd(rawGMax, 1);
            const gMin = padMin && padMin > minStopBound ? padMin : (rawGMin > minStopBound ? rawGMin : minStopBound);
            const gMax = padMax && padMax < maxStopBound ? padMax : (rawGMax < maxStopBound ? rawGMax : maxStopBound);
            if (gMin > gMax) continue;
            const gRes = await runChronoSweep(
              webOrd,
              gMin,
              gMax,
              webOrd === 'date' ? gMin : '',
              webOrd === 'date_d' ? gMax : '',
              `差集#${gi + 1}`
            );
            totalSegs += gRes.segsDone;
            totalPages += gRes.pagesDone;
            gAdded += gRes.added;
            if (gRes.exitReason) lastReason = gRes.exitReason;
            if (gRes.exitReason === 'logged_in_date_cutoff' || dateFilterStrategy === 'unsupported') {
              anyGapCutShort = true;
            }
            if (gRes.oldest && (!gOldest || gRes.oldest < gOldest)) gOldest = gRes.oldest;
            if (gRes.newest && (!gNewest || gRes.newest > gNewest)) gNewest = gRes.newest;
            if (dateFilterStrategy === 'unsupported') break;
          }
          pass1Res = { segsDone: totalSegs, pagesDone: totalPages, exitReason: lastReason, oldest: gOldest, newest: gNewest, added: gAdded };
        } else {
          pass1Res = await runChronoSweep(webOrd, minStopBound, maxStopBound, activeStartDate, activeEndDate, '');
        }
        const p1AddedDiag = accumWorks.size - p1Before;
        const p1PagesDiag = totalPagesScanned - p1PagesBefore;
        const p1ReasonDiag = pass1Res.exitReason || 'ok';
        const pass1OldestDate = webOrd === 'date_d'
          ? (pass1Res.oldest || initialHollowGap?.gapHigh || computeOldestDate() || seg1OldestDate)
          : (pass1Res.oldest || computeOldestDate());
        const pass1NewestDate = webOrd === 'date'
          ? (pass1Res.newest || initialHollowGap?.gapLow || computeNewestDate())
          : (pass1Res.newest || computeNewestDate());

        // PASS 2 (BI-DIRECTIONAL GAP-FILL GUARANTEE):
        // If Pass 1 ended short of knownTotalPosts for ANY reason (date cutoff, sparse gap, etc.),
        // automatically sweep from the OPPOSITE chronological end across ONLY the uncovered date span!
        let pass2Ran = false;
        let p2AddedDiag = 0;
        let p2ReasonDiag = '';
        let pass2NewestDate = initialHollowGap?.gapLow || '';
        let pass2OldestDate = initialHollowGap?.gapHigh || '';
        if (
          bridgeWorked &&
          dateFilterStrategy !== 'unsupported' &&
          (!bridgeMissingGaps || anyGapCutShort) &&
          !abortCtrl.signal.aborted &&
          !reachedDepthCap() &&
          (isAllMode || targetWorksLimit > 0) &&
          knownTotalPosts > 0 &&
          accumWorks.size < knownTotalPosts - 120
        ) {
          const p2Before = accumWorks.size;
          if (webOrd === 'date_d' && pass1OldestDate && pass1OldestDate > minStopBound) {
            pass2Ran = true;
            // If resuming from a cache that ALREADY filled [2011..gapLow], start Pass 2 directly at gapLow (don't re-crawl 85 duplicate pages!)
            const p2Start = initialHollowGap?.gapLow || '';
            const p2Res = await runChronoSweep('date', minStopBound, pass1OldestDate, p2Start, '', '正序补全');
            p2ReasonDiag = p2Res.exitReason || 'ok';
            if (p2Res.newest && (!pass2NewestDate || p2Res.newest > pass2NewestDate)) pass2NewestDate = p2Res.newest;
          } else if (webOrd === 'date' && pass1NewestDate && pass1NewestDate < maxStopBound) {
            pass2Ran = true;
            const p2End = initialHollowGap?.gapHigh || '';
            const p2Res = await runChronoSweep('date_d', pass1NewestDate, maxStopBound, '', p2End, '倒序补全');
            p2ReasonDiag = p2Res.exitReason || 'ok';
            if (p2Res.oldest && (!pass2OldestDate || p2Res.oldest < pass2OldestDate)) pass2OldestDate = p2Res.oldest;
          }
          p2AddedDiag = accumWorks.size - p2Before;
        }

        // PASS 3 (SURGICAL GAP-TARGETED FULL-RECOVERY — ZERO WASTED DUPLICATE PAGES!):
        // Targets STRICTLY the uncovered interior gap [gapLow, gapHigh], skipping any slice whose 85-page window is
        // already inside the collected zones and anchoring Phase B anonymous `ecd` directly at `gapHigh -> gapLow`!
        let pass3Ran = false;
        let p3R18AddedDiag = 0;
        let p3AnonAddedDiag = 0;
        if (
          bridgeWorked &&
          !abortCtrl.signal.aborted &&
          !reachedDepthCap() &&
          (isAllMode || targetWorksLimit > 0) &&
          (knownTotalPosts === 0 || accumWorks.size < knownTotalPosts - 150) &&
          (dateFilterStrategy === 'unsupported' || (knownTotalPosts > 0 && accumWorks.size < knownTotalPosts - 250))
        ) {
          pass3Ran = true;
          const canHandoffOAuth = Boolean(state.authStatus?.loggedIn && state.authStatus?.mode === 'oauth');
          if (canHandoffOAuth) {
            handoffToOAuthAppApi = true;
            activeEndDate = webOrd === 'date_d' ? (pass1OldestDate || activeEndDate) : activeEndDate;
            activeStartDate = webOrd === 'date' ? (pass1NewestDate || activeStartDate) : activeStartDate;
            startPage = 1;
            showToast(`已自动无缝接管 OAuth App API 补全余下作品（已保留 ${accumWorks.size.toLocaleString()} 作）`, 4500);
          } else {
            const detectedGap = detectHollowDateGap();
            let gapHigh = webOrd === 'date_d'
              ? (pass1OldestDate || detectedGap?.gapHigh || seg1OldestDate || '')
              : (pass2OldestDate || detectedGap?.gapHigh || '');
            let gapLow = webOrd === 'date_d'
              ? (pass2NewestDate || detectedGap?.gapLow || '')
              : (pass1NewestDate || detectedGap?.gapLow || '');

            const countMatchingInZone = (sl, minYmd, maxYmd) => {
              let c = 0;
              for (const w of accumWorks.values()) {
                const y = String(w.createDate || '').slice(0, 10);
                if (minYmd && y && y < minYmd) continue;
                if (maxYmd && y && y > maxYmd) continue;
                if (sl.sliceMode === 'r18' && !(w.xRestrict >= 1)) continue;
                if (sl.sliceMode === 'safe' && w.xRestrict >= 1) continue;
                if (sl.sliceAiType === 1 && w.isAi) continue;
                if (sl.sliceType === 'manga' && w.illustType !== 1) continue;
                c++;
              }
              return c;
            };
            const countR18Collected = () => {
              let c = 0;
              for (const w of accumWorks.values()) if (w.xRestrict >= 1) c++;
              return c;
            };
            const isR18Complete = () => {
              const expR18 = Number(knownBreakdown?.totalR18 || knownBreakdown?.r18 || 0);
              return Boolean(expR18 > 0 && countR18Collected() >= expR18 - 35);
            };

            let r18GapClosed = false;
            const exhaustedPairs = new Set();

            const runAuthSlice = async (sl) => {
              if (abortCtrl.signal.aborted || reachedDepthCap()) return;
              if (knownTotalPosts > 0 && accumWorks.size >= knownTotalPosts - 20) return;
              if (sl.pairOf && exhaustedPairs.has(sl.pairOf)) return;
              if (sl.sliceMode === 'r18' && (r18GapClosed || isR18Complete())) return;

              // Mathematically safe fast-skip / page jump using exact in-memory counts inside already-covered zones!
              // Pixiv returns <= 60 works/page, so starting at floor(already / 60) - 2 NEVER skips an uncovered work!
              let pStart = 1;
              if (sl.ord === 'date_d' && gapHigh) {
                const alreadyInHigh = countMatchingInZone(sl, gapHigh, '');
                if (alreadyInHigh >= 5040) return; // Entire 85-page window lies 100% inside [gapHigh, today]!
                pStart = Math.max(1, Math.floor(alreadyInHigh / 60) - 2);
              } else if (sl.ord === 'date' && gapLow) {
                const alreadyInLow = countMatchingInZone(sl, '', gapLow);
                if (alreadyInLow >= 5040) return; // Entire 85-page window lies 100% inside [min, gapLow]!
                pStart = Math.max(1, Math.floor(alreadyInLow / 60) - 2);
              }

              const slTrack = { oldest: '', newest: '', expectedTotal: 0, naturalEnd: false, ord: sl.ord };
              let slPages = 0;
              let slFails = 0;
              let slPrevFirstId = '';
              let slSameFirstHits = 0;
              let zeroPastBoundary = 0;
              let slZeroStreak = 0;
              let slAddedTotal = 0;

              for (let p = pStart; p <= 85 && !abortCtrl.signal.aborted && !reachedDepthCap(); ) {
                const pacing = getEffectivePacing();
                const segHint = ` [全自动分片·${sl.label}]`;
                const targetW = targetWorksLimit > 0 ? targetWorksLimit : (knownTotalPosts || accumWorks.size + 600);
                const pct = Math.min(96, Math.max(4, Math.round((accumWorks.size / Math.max(1, targetW)) * 96)));
                progressText.textContent = `[油猴直连 Pixiv]${segHint} 第 ${totalPagesScanned + 1} 页 · 已采集 ${accumWorks.size.toLocaleString()}${knownTotalPosts > 0 ? ` / ${knownTotalPosts.toLocaleString()}` : ''} 件作品`;
                progressPct.textContent = `${pct}%`;
                progressFill.style.width = `${pct}%`;

                const batchLen = Math.min(pacing.conc, 85 - p + 1);
                const pBatch = [];
                for (let k = 0; k < batchLen; k++) pBatch.push(p + k);
                const results = await Promise.all(
                  pBatch.map((pageNum) => fetchOneBridgePage(pageNum, segHint, { ...sl, scd: '', ecd: '' }))
                );
                let batchOk = 0;
                let batchRaw = 0;
                let batchNew = 0;
                let crossedCoveredZone = false;
                let slFirstFailed = 0;
                for (let idx = 0; idx < results.length; idx++) {
                  const { json } = results[idx];
                  if (!json || !json.body) {
                    if (!slFirstFailed) slFirstFailed = pBatch[idx];
                    continue;
                  }
                  batchOk++;
                  totalPagesScanned++;
                  sessionPagesFetched++;
                  slPages++;
                  const blkData = (json.body.illustManga || json.body.illust || json.body.manga || {}).data;
                  const firstItem = Array.isArray(blkData) ? blkData.find((it) => it && it.id && !it.isAdContainer) : null;
                  const curFirstId = firstItem ? String(firstItem.id) : '';
                  if (curFirstId && curFirstId === slPrevFirstId) slSameFirstHits++;
                  else slSameFirstHits = 0;
                  if (curFirstId) slPrevFirstId = curFirstId;
                  const ing = ingestBridgePageJson(json, slTrack, false);
                  batchRaw += ing.pageRaw;
                  batchNew += ing.pageNew;
                  slAddedTotal += ing.pageNew;
                  const highZoneHasR18 = sl.sliceMode !== 'r18' || !gapHigh || countMatchingInZone(sl, gapHigh, '') >= 200;
                  const lowZoneHasR18 = sl.sliceMode !== 'r18' || !gapLow || countMatchingInZone(sl, '', gapLow) >= 200;
                  if (sl.ord === 'date' && gapHigh && highZoneHasR18 && ing.firstYmd && ing.firstYmd > gapHigh) {
                    crossedCoveredZone = true;
                    if (sl.isFullR18) r18GapClosed = true;
                    if (ing.pageNew === 0) zeroPastBoundary++;
                  } else if (sl.ord === 'date_d' && gapLow && lowZoneHasR18 && ing.lastYmd && ing.lastYmd < gapLow) {
                    crossedCoveredZone = true;
                    if (sl.isFullR18) r18GapClosed = true;
                    if (ing.pageNew === 0) zeroPastBoundary++;
                  }
                }
                if (batchOk === 0 || slFirstFailed > 0) {
                  if (slFirstFailed > 0 && batchOk > 0) p = slFirstFailed;
                  slFails++;
                  if (slFails <= 20) {
                    const waitS = Math.min(120, 25 + slFails * 20);
                    await sleepCountdownBridge(waitS, (rem) =>
                      `[油猴直连 Pixiv]${segHint} 静默冷却剩余 ${rem}s/${waitS}s 后自动重试 (${slFails}/20 · 已保留 ${accumWorks.size.toLocaleString()} 作)...`
                    );
                    continue;
                  }
                  break;
                }
                slFails = 0;
                if (batchNew === 0) slZeroStreak += batchOk;
                else slZeroStreak = 0;
                p += pBatch.length;
                flushDataset(false, true);
                const stalledFallback = Boolean(sl.isFallbackSafe && slAddedTotal === 0 && slZeroStreak >= 9);
                if (batchRaw === 0 || slTrack.naturalEnd || slSameFirstHits >= 1 || (crossedCoveredZone && zeroPastBoundary >= 1) || stalledFallback) {
                  if (slTrack.naturalEnd && slPages < 80 && sl.pairKey) exhaustedPairs.add(sl.pairKey);
                  break;
                }
                if (pacing.delay > 0) await abortableSleep(pacing.delay);
              }
              if (sl.updateGapLow && slTrack.newest && (!gapLow || slTrack.newest > gapLow)) gapLow = slTrack.newest;
              if (sl.updateGapHigh && slTrack.oldest && (!gapHigh || slTrack.oldest < gapHigh)) gapHigh = slTrack.oldest;
              await checkpointToIndexedDb(true);
            };

            // Phase A-1: Opposite-end base sweep ONLY if Pass 2 did NOT already run it!
            const oppOrd = webOrd === 'date_d' ? 'date' : 'date_d';
            if (!pass2Ran && !(oppOrd === 'date' && gapLow) && !(oppOrd === 'date_d' && gapHigh)) {
              await runAuthSlice({
                label: oppOrd === 'date' ? '最早回溯段' : '最新补充段',
                ord: oppOrd,
                sliceMode: mode,
                sliceAiType: 0,
                sliceType: type,
                updateGapLow: oppOrd === 'date',
                updateGapHigh: oppOrd === 'date_d'
              });
            }

            // Phase A-2: Missing R-18 gap recovery (runs `全量 R-18 最早` FIRST so 100% of historical R-18 finishes in ~45P!)
            if (mode !== 'safe' && !isR18Complete()) {
              const r18Before = accumWorks.size;
              const r18Slices = [
                { label: '全量 R-18 最早', ord: 'date', sliceMode: 'r18', sliceAiType: 0, sliceType: type, isFullR18: true, pairKey: 'r18_a' },
                { label: '全量 R-18 最新', ord: 'date_d', sliceMode: 'r18', sliceAiType: 0, sliceType: type, isFullR18: true, pairOf: 'r18_a' },
                { label: '纯手绘 R-18 最早', ord: 'date', sliceMode: 'r18', sliceAiType: 1, sliceType: type, pairKey: 'r18_h' },
                { label: '纯手绘 R-18 最新', ord: 'date_d', sliceMode: 'r18', sliceAiType: 1, sliceType: type, pairOf: 'r18_h' }
              ];
              if (type === 'all') {
                r18Slices.push(
                  { label: 'R-18 漫画最早', ord: 'date', sliceMode: 'r18', sliceAiType: 0, sliceType: 'manga', pairKey: 'r18_m' },
                  { label: 'R-18 漫画最新', ord: 'date_d', sliceMode: 'r18', sliceAiType: 0, sliceType: 'manga', pairOf: 'r18_m' }
                );
              }
              for (const sl of r18Slices) await runAuthSlice(sl);
              // If R-18 is STILL incomplete after undated slices (e.g. >10k R-18 works with interior gap),
              // run a dedicated dated `mode=r18` segmented sweep across the remaining gap!
              if (!isR18Complete() && dateFilterStrategy !== 'unsupported' && !abortCtrl.signal.aborted && !reachedDepthCap()) {
                await runChronoSweep('date_d', minStopBound, maxStopBound, '', '', 'R-18分段补全', 'r18');
              }
              p3R18AddedDiag = accumWorks.size - r18Before;
            }

            // Phase B: Anonymous ecd-sliding historical sweep across EVERY missing All-Age density hole [gapLow, gapHigh]!
            if (
              mode !== 'r18' &&
              !abortCtrl.signal.aborted &&
              !reachedDepthCap() &&
              (knownTotalPosts === 0 || accumWorks.size < knownTotalPosts - 100)
            ) {
              const anonBefore = accumWorks.size;
              const safeHoles = detectDensityHollowGaps(true);
              const sweepRanges = safeHoles.length > 0
                ? safeHoles.map((h) => ({ high: h.gapHigh, low: h.gapLow > minStopBound ? h.gapLow : minStopBound }))
                : [{ high: gapHigh || seg1OldestDate || todayYmd, low: (gapLow && gapLow > minStopBound) ? gapLow : minStopBound }];
              // Also ensure an uncollected early tail [minStopBound, oldestSafeYmd] is appended when Pass 2 hit a date cutoff
              // AND `safeHoles` only matched an interior dip inside [oldestSafeYmd, newestSafeYmd]!
              if (safeHoles.length > 0) {
                let oldestSafeYmd = '';
                for (const w of accumWorks.values()) {
                  if (w.xRestrict >= 1) continue;
                  const y = String(w.createDate || '').slice(0, 10);
                  if (y && /^\d{4}-\d{2}-\d{2}$/.test(y) && (!oldestSafeYmd || y < oldestSafeYmd)) oldestSafeYmd = y;
                }
                const tailLow = (gapLow && gapLow > minStopBound) ? gapLow : minStopBound;
                if (oldestSafeYmd && oldestSafeYmd > tailLow && !sweepRanges.some((r) => r.low <= tailLow && r.high >= oldestSafeYmd)) {
                  sweepRanges.push({ high: oldestSafeYmd, low: tailLow });
                }
              }

              for (const rng of sweepRanges) {
                if (abortCtrl.signal.aborted || reachedDepthCap()) break;
                if (knownTotalPosts > 0 && accumWorks.size >= knownTotalPosts - 20) break;
                let anonEcd = rng.high;
                const anonMinBound = rng.low;
                let anonEmptySegs = 0;
                for (let aSeg = 1; aSeg <= 360 && anonEcd && anonEcd >= anonMinBound && !abortCtrl.signal.aborted && !reachedDepthCap(); aSeg++) {
                  if (knownTotalPosts > 0 && accumWorks.size >= knownTotalPosts - 20) break;
                  const aTrack = { oldest: '', newest: '', expectedTotal: 0, naturalEnd: false, ord: 'date_d' };
                  let aAdded = 0;
                  let aRaw = 0;
                  let aFails = 0;
                  let aPrevFirstId = '';
                  let aSameFirstHits = 0;
                  let hitRangeLow = false;
                  let skipCrowdedHigh = false;
                  // Anonymous Pixiv returns 10 distinct pages (600 works) per `ecd` window (p=11 always duplicates p=10)
                  for (let p = 1; p <= 10 && !abortCtrl.signal.aborted && !reachedDepthCap(); ) {
                    const pacing = getEffectivePacing();
                    const segHint = ` [历史日期回溯#${aSeg} 截止 ${anonEcd}]`;
                    const targetW = targetWorksLimit > 0 ? targetWorksLimit : (knownTotalPosts || accumWorks.size + 600);
                    const pct = Math.min(96, Math.max(4, Math.round((accumWorks.size / Math.max(1, targetW)) * 96)));
                    progressText.textContent = `[油猴直连 Pixiv]${segHint} 第 ${totalPagesScanned + 1} 页 · 已采集 ${accumWorks.size.toLocaleString()}${knownTotalPosts > 0 ? ` / ${knownTotalPosts.toLocaleString()}` : ''} 件作品`;
                    progressPct.textContent = `${pct}%`;
                    progressFill.style.width = `${pct}%`;

                    const batchLen = p === 1 ? 1 : Math.min(pacing.conc, 10 - p + 1);
                    const pBatch = [];
                    for (let k = 0; k < batchLen; k++) pBatch.push(p + k);
                    const results = await Promise.all(
                      pBatch.map((pageNum) =>
                        fetchOneBridgePage(pageNum, segHint, {
                          ord: 'date_d',
                          sliceMode: 'safe',
                          sliceAiType: 0,
                          sliceType: type,
                          scd: '',
                          ecd: anonEcd,
                          anonymous: true
                        })
                      )
                    );
                    let batchOk = 0;
                    let batchRaw = 0;
                    let batchNew = 0;
                    let aFirstFailed = 0;
                    for (let idx = 0; idx < results.length; idx++) {
                      const { json } = results[idx];
                      if (!json || !json.body) {
                        if (!aFirstFailed) aFirstFailed = pBatch[idx];
                        continue;
                      }
                      batchOk++;
                      totalPagesScanned++;
                      sessionPagesFetched++;
                      const blkData = (json.body.illustManga || json.body.illust || json.body.manga || {}).data;
                      const firstItem = Array.isArray(blkData) ? blkData.find((it) => it && it.id && !it.isAdContainer) : null;
                      const curFirstId = firstItem ? String(firstItem.id) : '';
                      if (curFirstId && curFirstId === aPrevFirstId) aSameFirstHits++;
                      else aSameFirstHits = 0;
                      if (curFirstId) aPrevFirstId = curFirstId;
                      const ing = ingestBridgePageJson(json, aTrack, false);
                      batchRaw += ing.pageRaw;
                      batchNew += ing.pageNew;
                      aRaw += ing.pageRaw;
                      aAdded += ing.pageNew;
                      if (p === 1 && ing.pageRaw > 0 && ing.pageNew === 0 && ing.lastYmd && ing.lastYmd >= anonEcd) {
                        skipCrowdedHigh = true;
                      }
                      if (anonMinBound > minStopBound && ing.lastYmd && ing.lastYmd < anonMinBound && ing.pageNew === 0) {
                        hitRangeLow = true;
                      }
                    }
                    if (batchOk === 0 || aFirstFailed > 0) {
                      if (aFirstFailed > 0 && batchOk > 0) p = aFirstFailed;
                      aFails++;
                      if (aFails <= 20) {
                        const waitS = Math.min(120, 25 + aFails * 20);
                        await sleepCountdownBridge(waitS, (rem) =>
                          `[油猴直连 Pixiv]${segHint} 静默冷却剩余 ${rem}s/${waitS}s 后自动重试 (${aFails}/20 · 已保留 ${accumWorks.size.toLocaleString()} 作)...`
                        );
                        continue;
                      }
                      break;
                    }
                    aFails = 0;
                    p += pBatch.length;
                    flushDataset(false, true);
                    if (batchRaw === 0 || aTrack.naturalEnd || aSameFirstHits >= 1 || skipCrowdedHigh || hitRangeLow) break;
                    if (pacing.delay > 0) await abortableSleep(pacing.delay);
                  }
                  if (aSeg % 5 === 0) await checkpointToIndexedDb(true);
                  if (hitRangeLow || (anonMinBound > minStopBound && aTrack.oldest && aTrack.oldest < anonMinBound)) break;
                  if (aAdded > 0) anonEmptySegs = 0;
                  else anonEmptySegs++;
                  if (anonEmptySegs >= 25) break;
                  if (skipCrowdedHigh) {
                    // Already-collected boundary day -> step strictly by 1 day (NEVER skip 7 days!)
                    const nextStep = aTrack.oldest && aTrack.oldest < anonEcd ? aTrack.oldest : shiftYmd(anonEcd, -1);
                    anonEcd = nextStep;
                  } else {
                    const cand = aTrack.oldest || '';
                    if (cand && cand < anonEcd) {
                      anonEcd = cand;
                    } else if (aRaw > 0) {
                      anonEcd = shiftYmd(anonEcd, -1);
                    } else {
                      anonEcd = shiftYmd(anonEcd, -180);
                    }
                  }
                  const segPause = getEffectivePacing().segPause;
                  if (segPause > 0) await abortableSleep(Math.min(segPause, 500));
                }
                await checkpointToIndexedDb(true);
              }
              p3AnonAddedDiag = accumWorks.size - anonBefore;
            }

            // Phase C: Safe fallback slices ONLY if Phase B still left a sizable gap (e.g., anonymous ecd unavailable)
            if (
              mode !== 'r18' &&
              !abortCtrl.signal.aborted &&
              !reachedDepthCap() &&
              knownTotalPosts > 0 &&
              accumWorks.size < knownTotalPosts - 250
            ) {
              const safeFallback = [
                { label: '纯手绘全年龄最早', ord: 'date', sliceMode: 'safe', sliceAiType: 1, sliceType: type, pairKey: 'safe_h', isFallbackSafe: true },
                { label: '纯手绘全年龄最新', ord: 'date_d', sliceMode: 'safe', sliceAiType: 1, sliceType: type, pairOf: 'safe_h', isFallbackSafe: true }
              ];
              if (type === 'all') {
                safeFallback.push(
                  { label: '全年龄漫画最早', ord: 'date', sliceMode: 'safe', sliceAiType: 0, sliceType: 'manga', pairKey: 'safe_m', isFallbackSafe: true },
                  { label: '全年龄漫画最新', ord: 'date_d', sliceMode: 'safe', sliceAiType: 0, sliceType: 'manga', pairOf: 'safe_m', isFallbackSafe: true }
                );
              }
              for (const sl of safeFallback) await runAuthSlice(sl);
            }
          }
        }

        crawlDiagSummary = `策略:${dateFilterStrategy} P1:+${p1AddedDiag}作/${p1PagesDiag}P(${p1ReasonDiag})${pass2Ran ? ` P2:+${p2AddedDiag}作(${p2ReasonDiag})` : ''}${pass3Ran ? ` R18:+${p3R18AddedDiag} 匿名:+${p3AnonAddedDiag}` : ''} 限流:${throttleCount}+软限:${softThrottleCount}${lastFailStatus ? ` 末HTTP:${lastFailStatus}` : ''}`;
        if (bridgeWorked && !handoffToOAuthAppApi) {
          hasMore = false;
        }
      }

      const useDirectBrowserBooru = Boolean(API_BASE && (source === 'danbooru' || source === 'sankaku'));
      while (hasMore && !abortCtrl.signal.aborted && !reachedDepthCap() && chunkIndex < 650) {
        chunkIndex++;
        if (useDirectBrowserBooru) {
          const stepChunk = targetWorksLimit > 0
            ? Math.min(6, Math.max(1, Math.ceil((targetWorksLimit - accumWorks.size) / Math.max(1, srcMeta.pageSize))))
            : isAllMode ? 6 : Math.min(6, Math.max(1, requestedMaxPages - totalPagesScanned));
          // Danbooru keyset cursor (`b<minId>` / `a<maxId>`) automatically breaks the 1000-page / 100k ceiling!
          let effectivePageArg = startPage;
          if (source === 'danbooru' && typeof startPage === 'number' && startPage > 1000) {
            if (activeOrder === 'date') {
              let maxId = 0;
              for (const w of accumWorks.values()) {
                const nid = Number(w.externalId || String(w.id).replace(/\D+/g, ''));
                if (nid > maxId) maxId = nid;
              }
              if (maxId > 0) effectivePageArg = `a${maxId}`;
            } else {
              let minId = Infinity;
              for (const w of accumWorks.values()) {
                const nid = Number(w.externalId || String(w.id).replace(/\D+/g, ''));
                if (nid > 0 && nid < minId) minId = nid;
              }
              if (Number.isFinite(minId)) effectivePageArg = `b${minId}`;
            }
          }
          const ch = await directBrowserSampleChunk({
            source,
            tag: activeQueryTag,
            startPage: effectivePageArg,
            chunkPages: stepChunk,
            cursor,
            mode,
            order: activeOrder,
            signal: abortCtrl.signal,
            onProgress: (curP, inChunk) => {
              const curTotal = targetWorksLimit > 0 ? Math.min(targetWorksLimit, accumWorks.size + inChunk) : accumWorks.size + inChunk;
              const targetWorks = targetWorksLimit > 0
                ? targetWorksLimit
                : isAllMode
                ? (knownTotalPosts > 0 ? knownTotalPosts : Math.max(curTotal + 200, 1000))
                : Math.min(knownTotalPosts > 0 ? knownTotalPosts : requestedMaxPages * srcMeta.pageSize, requestedMaxPages * srcMeta.pageSize);
              const pct = targetWorks > 0 ? Math.min(96, Math.max(4, Math.round((curTotal / targetWorks) * 96))) : 35;
              const denom = targetWorksLimit > 0 ? ` / 目标 ${targetWorksLimit.toLocaleString()}` : knownTotalPosts > 0 ? ` / ${knownTotalPosts.toLocaleString()}` : '';
              progressText.textContent = `[${srcMeta.label}] 第 ${curP} 页 · 已采集 ${curTotal.toLocaleString()}${denom} 件作品`;
              progressPct.textContent = `${pct}%`;
              progressFill.style.width = `${pct}%`;
            }
          });
          lastEngine = ch.engine;
          Object.assign(accumNativeCats, ch.nativeTagCategories || {});
          Object.assign(accumTrans, ch.translations || {});
          const beforeCount = accumWorks.size;
          let booruPassedBound = false;
          for (const w of ch.artworks || []) {
            if (!canAcceptMoreWorks()) break;
            if (!w || !w.id) continue;
            if (!isWorkInDateRange(w)) {
              const y = String(w.createDate || '').slice(0, 10);
              if (y && ((activeOrder === 'date_d' && userStartDate && y < userStartDate) || (activeOrder === 'date' && userEndDate && y > userEndDate))) {
                booruPassedBound = true;
              }
              continue;
            }
            accumWorks.set(String(w.id), w);
          }
          totalPagesScanned += ch.pagesScanned || 0;
          flushDataset(true, ch.hasMore && !reachedDepthCap() && !booruPassedBound);
          if (!ch.hasMore || booruPassedBound || (accumWorks.size === beforeCount && !isDateRangeDepth) || reachedDepthCap()) {
            hasMore = false;
          } else {
            startPage = ch.nextPage;
            cursor = ch.nextCursor || '';
          }
          continue;
        }
        const effChunkPages = targetWorksLimit > 0
          ? Math.min(chunkSize, Math.max(2, Math.ceil((targetWorksLimit - accumWorks.size) / 28)))
          : isAllMode
          ? chunkSize
          : Math.min(chunkSize, Math.max(1, requestedMaxPages - totalPagesScanned));
        const qs = new URLSearchParams({
          source,
          tag: activeQueryTag,
          pages,
          order: activeOrder,
          startPage: String(startPage),
          chunkPages: String(effChunkPages),
          cursor,
          endDate: activeEndDate,
          startDate: activeStartDate,
          aiFilter: activeAiFilter,
          mode,
          s_mode: sMode,
          type,
          includePopular: includePopular ? '1' : '0'
        });

        const resp = await apiFetch(`/api/analyze-stream?${qs.toString()}`, {
          headers: commonHeaders,
          signal: abortCtrl.signal
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

        const reader = resp.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let buffer = '';
        let chunkHasMore = false;
        let chunkHitOffsetCeiling = false;
        let chunkRateLimited = false;
        let chunkRetryAfterMs = 4500;
        let chunkNextPage = startPage;
        let chunkNextCursor = '';
        let chunkPagesDone = 0;
        const beforeChunkSize = accumWorks.size;
        const basePagesBeforeChunk = totalPagesScanned;

        let chunkPassedDateBound = false;
        let chunkSawRawWorks = 0;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const parts = buffer.split('\n\n');
          buffer = parts.pop() || '';

          for (const block of parts) {
            const lines = block.split('\n');
            let eventType = 'message';
            let dataStr = '';
            for (const line of lines) {
              if (line.startsWith('event:')) eventType = line.slice(6).trim();
              else if (line.startsWith('data:')) dataStr += line.slice(5).trim();
            }
            if (!dataStr) continue;

            try {
              const payload = JSON.parse(dataStr);
              if (eventType === 'progress') {
                if (payload.totalMatches && Number(payload.totalMatches) > knownTotalPosts) {
                  knownTotalPosts = Number(payload.totalMatches);
                }
                const targetWorks = targetWorksLimit > 0
                  ? targetWorksLimit
                  : isAllMode
                  ? (knownTotalPosts > 0 ? knownTotalPosts : Math.max(accumWorks.size + 300, 1200))
                  : Math.min(knownTotalPosts > 0 ? knownTotalPosts : requestedMaxPages * srcMeta.pageSize, requestedMaxPages * srcMeta.pageSize);
                const curWorks = targetWorksLimit > 0
                  ? Math.min(targetWorksLimit, Math.max(accumWorks.size, Number(payload.sampledArtworks || 0)))
                  : Math.max(accumWorks.size, Number(payload.sampledArtworks || 0));
                const pct = targetWorks > 0
                  ? Math.min(96, Math.max(4, Math.round((curWorks / targetWorks) * 96)))
                  : (payload.totalPages ? Math.min(95, Math.round((payload.currentPage / payload.totalPages) * 95)) : 35);
                const segHint = activeEndDate
                  ? ` [截止 ${activeEndDate}]`
                  : activeStartDate
                  ? ` [起始 ${activeStartDate}]`
                  : activePhaseLabel
                  ? ` [${activePhaseLabel}]`
                  : '';
                const denomText = targetWorksLimit > 0
                  ? ` / 目标 ${targetWorksLimit.toLocaleString()}`
                  : knownTotalPosts > 0 ? ` / ${knownTotalPosts.toLocaleString()}` : '';
                progressText.textContent =
                  denomText
                    ? `[${srcMeta.label}]${segHint} 第 ${payload.currentPage || startPage} 页 · 已采集 ${curWorks.toLocaleString()}${denomText} 件作品`
                    : (payload.message || `[${srcMeta.label}]${segHint} 正在采集第 ${payload.currentPage || startPage} 页 (已采 ${curWorks.toLocaleString()} 作)...`);
                progressPct.textContent = `${pct}%`;
                progressFill.style.width = `${pct}%`;
              } else if (eventType === 'snapshot' || eventType === 'complete') {
                const ds = payload.data || payload;
                if (ds.danbooruMap) {
                  Object.assign(state.danbooruCache, ds.danbooruMap);
                  Object.assign(accumDanbooru, ds.danbooruMap);
                }
                if (ds.nativeTagCategories) Object.assign(accumNativeCats, ds.nativeTagCategories);
                if (ds.translations || ds.tagTranslations) Object.assign(accumTrans, ds.translations || ds.tagTranslations);
                if (!activePhaseLabel && (ds.primaryTag || ds.meta?.queryTag)) primaryResolvedTag = ds.primaryTag || ds.meta?.queryTag;
                const chunkEngine = ds.engine || ds.meta?.engine || '';
                if (!lockedR18Engine && mode !== 'safe' && (chunkEngine === 'HIBI-APP-API' || chunkEngine === 'PIXIV-OAUTH-APP-API')) {
                  lockedR18Engine = chunkEngine;
                }
                const isSafeOnlyContaminant =
                  Boolean(lockedR18Engine) &&
                  (chunkEngine === 'WEB-AJAX-MIRROR' || chunkEngine === 'PIXIVIZ-RELAY');
                if (chunkEngine && !isSafeOnlyContaminant) lastEngine = chunkEngine;
                const dsTotal = Number(ds.pixivTotal ?? ds.meta?.totalMatches ?? 0);
                if (dsTotal > knownTotalPosts) knownTotalPosts = dsTotal;

                if (!isSafeOnlyContaminant) {
                  for (const w of ds.artworks || []) {
                    if (!canAcceptMoreWorks()) break;
                    if (!w || !w.id) continue;
                    chunkSawRawWorks++;
                    if (!isWorkInDateRange(w)) {
                      const y = String(w.createDate || '').slice(0, 10);
                      if (y && ((activeOrder === 'date_d' && userStartDate && y < userStartDate) || (activeOrder === 'date' && userEndDate && y > userEndDate))) {
                        chunkPassedDateBound = true;
                      }
                      continue;
                    }
                    accumWorks.set(String(w.id), w);
                  }
                }

                if (eventType === 'complete') {
                  chunkPagesDone = Number(ds.pagesScanned || ds.meta?.pagesFetched || 0);
                  chunkHasMore = Boolean(payload.hasMore ?? ds.hasMore) && !reachedDepthCap();
                  chunkHitOffsetCeiling = Boolean(payload.hitOffsetCeiling ?? ds.hitOffsetCeiling);
                  chunkRateLimited = Boolean(payload.rateLimited ?? ds.rateLimited);
                  chunkRetryAfterMs = Number(payload.retryAfterMs || ds.retryAfterMs || 4500);
                  chunkNextPage = Number(payload.nextPage || ds.nextPage || (startPage + chunkPagesDone));
                  chunkNextCursor = String(payload.nextCursor || ds.nextCursor || '');
                  totalPagesScanned = basePagesBeforeChunk + chunkPagesDone;
                  flushDataset(true, chunkHasMore);
                } else {
                  const snapPages = Number(ds.pagesScanned || ds.meta?.pagesFetched || 1);
                  totalPagesScanned = Math.max(totalPagesScanned, basePagesBeforeChunk + snapPages);
                  flushDataset(false, !reachedDepthCap());
                }
              } else if (eventType === 'error') {
                showToast(`采样提示: ${payload.message || '请求异常'}`, payload.needsAuth ? 6000 : 3000);
                if (payload.needsAuth) $('authModal')?.classList.remove('hidden');
                chunkHasMore = false;
              }
            } catch (_) {}
          }
        }

        const newlyAddedInChunk = accumWorks.size - beforeChunkSize;
        if (newlyAddedInChunk > 0) {
          consecutiveRateLimits = 0;
          consecutiveSkippedPages = 0;
        }
        // Keep knownTotalPosts >= accumWorks.size (guest Web AJAX total can undercount R-18 works!)
        if (accumWorks.size > knownTotalPosts) knownTotalPosts = accumWorks.size;

        if (reachedDepthCap() || (isDateRangeDepth && chunkPassedDateBound && lastEngine === 'HIBI-APP-API')) {
          hasMore = false;
          break;
        }

        // 1) Upstream rate-limit cooldown & cached-error page skip (HibiAPI caches 429 JSON per page!)
        if (chunkHasMore && chunkRateLimited && wantContinueBeyondSingleWindow()) {
          consecutiveRateLimits++;
          const maxRlRetries = isAllMode || targetWorksLimit > 0 ? 15 : 5;
          if (consecutiveRateLimits <= maxRlRetries) {
            const waitMs = Math.min(45000, chunkRetryAfterMs * Math.min(consecutiveRateLimits, 8));
            const waitSec = Math.max(1, Math.round(waitMs / 1000));
            await sleepWithCountdown(waitSec, (rem) =>
              `[${srcMeta.label}]${activePhaseLabel ? ` [${activePhaseLabel}]` : ''} 上游限流，冷却剩余 ${rem}s/${waitSec}s 后自动续采第 ${chunkNextPage} 页 (重试 ${consecutiveRateLimits}/${maxRlRetries} · 已采 ${accumWorks.size.toLocaleString()} 作 · 无需手动操作)...`
            );
            startPage = chunkNextPage;
            cursor = chunkNextCursor;
          } else if (lastEngine === 'HIBI-APP-API' && chunkNextPage < 167 && consecutiveSkippedPages < 4) {
            // HibiAPI often caches a single page's Rate Limit error in Redis — skip that 1 page and continue!
            consecutiveSkippedPages++;
            consecutiveRateLimits = 0;
            startPage = chunkNextPage + 1;
            cursor = chunkNextCursor;
            progressText.textContent = `[${srcMeta.label}]${activePhaseLabel ? ` [${activePhaseLabel}]` : ''} 跳过上游异常缓存页 ${chunkNextPage}，继续采集第 ${startPage} 页...`;
            await abortableSleep(1500);
          } else {
            // Fall through to next partition cleanly if upstream is genuinely rate-limiting this whole query
            chunkHasMore = false;
            consecutiveRateLimits = 0;
            consecutiveSkippedPages = 0;
          }
        }
        if (chunkHasMore && chunkRateLimited) {
          // Already handled above (retrying or skipping)
        } else if (chunkHasMore && (newlyAddedInChunk > 0 || activePhaseLabel || (isDateRangeDepth && chunkSawRawWorks > 0 && !chunkPassedDateBound)) && wantContinueBeyondSingleWindow()) {
          startPage = chunkNextPage;
          cursor = chunkNextCursor;
        } else if (
          wantContinueBeyondSingleWindow() &&
          source === 'pixiv' &&
          newlyAddedInChunk > 0 &&
          (
            chunkHitOffsetCeiling ||
            (lastEngine === 'PIXIV-OAUTH-APP-API' && chunkNextPage > 160) ||
            ((lastEngine === 'WEB-AJAX' || lastEngine === 'WEB-AJAX-MIRROR') &&
              (chunkNextPage >= 1000 || (knownTotalPosts > 0 && accumWorks.size < knownTotalPosts)))
          )
        ) {
          // Date-Window Segmentation for Web AJAX / OAuth App API
          const ascending = activeOrder === 'date';
          const shiftDay = (d, delta) => {
            const ts = Date.parse(`${d}T00:00:00Z`) + delta * 86400000;
            return Number.isFinite(ts) ? new Date(ts).toISOString().slice(0, 10) : '';
          };
          const current = ascending ? activeStartDate : activeEndDate;
          let edge = ascending ? computeNewestDate() : computeOldestDate();
          if (edge && edge === current) edge = shiftDay(edge, ascending ? 1 : -1);
          const outOfRange =
            (ascending && userEndDate && edge > userEndDate) ||
            (!ascending && userStartDate && edge < userStartDate);
          if (edge && edge !== current && !outOfRange) {
            await checkpointToIndexedDb(true);
            if (ascending) activeStartDate = edge;
            else activeEndDate = edge;
            startPage = 1;
            showToast(`已保存前段 ${accumWorks.size.toLocaleString()} 件作品至本地缓存，自动切换下一时间段 (${ascending ? '起始' : '截止'} ${edge}) 继续采集...`, 3500);
          } else {
            hasMore = false;
          }
        } else if ((isAllMode || (targetWorksLimit > 0 && accumWorks.size < targetWorksLimit)) && source === 'pixiv' && lastEngine === 'HIBI-APP-API') {
          // Multi-Partition Balanced HibiAPI Full-History Queue (up to 40,000+ works with FULL R-18 + AI!)
          if (currentHibiPhase?.pairKey && chunkNextPage <= 160 && !chunkHitOffsetCeiling) {
            // This date_d partition finished under 4,800 works -> 100% captured, skip its paired date_asc pass!
            exhaustedHibiPairs.add(currentHibiPhase.pairKey);
          }
          if (!hibiQueue) {
            // Start extra partitions whenever tag could exceed single-direction 5,000 cap
            const needMore =
              chunkNextPage > 155 ||
              accumWorks.size >= 3800 ||
              (knownTotalPosts > 0 && accumWorks.size < knownTotalPosts - 30);
            hibiQueue = needMore
              ? buildHibiPartitionQueue(primaryResolvedTag, order, mode, Number(preflightInfo?.totalPosts || 0))
              : [];
          }
          let nextPhase = null;
          while (hibiQueue.length > 0) {
            const cand = hibiQueue.shift();
            if (cand.pairOf && exhaustedHibiPairs.has(cand.pairOf)) continue;
            nextPhase = cand;
            break;
          }
          if (nextPhase) {
            await checkpointToIndexedDb(true);
            currentHibiPhase = nextPhase;
            activeQueryTag = nextPhase.tag;
            activeOrder = nextPhase.order;
            activeAiFilter = nextPhase.aiFilter;
            activePhaseLabel = nextPhase.label;
            startPage = 1;
            consecutiveRateLimits = 0;
            consecutiveSkippedPages = 0;
            showToast(`已缓存 ${accumWorks.size.toLocaleString()} 作，自动切换分段 [${nextPhase.label}] 继续全量合并...`, 3000);
            await abortableSleep(1200);
          } else {
            hasMore = false;
          }
        } else {
          hasMore = false;
        }
      }

      flushDataset(true, false);
      const finalCount = isDateRangeDepth
        ? Array.from(accumWorks.values()).filter(isWorkInDateRange).length
        : accumWorks.size;
      // Pixiv's search `total` index normally includes ~1.5%-3% deleted/privated/MyPixiv-only ghost entries
      // that never appear in search pages. Treating >=95% (or within 120 works) as complete avoids false "interrupted" banners!
      const missingAllowance = Math.max(120, Math.round(knownTotalPosts * 0.05));
      const incompleteCrawl = Boolean(
        finalCount > 0 &&
        knownTotalPosts > 0 &&
        finalCount < knownTotalPosts - missingAllowance &&
        !reachedDepthCap()
      );
      const todayJstDone = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
      const newlyCoveredIntervals = (!incompleteCrawl && finalCount > 0)
        ? (isDateRangeDepth
            ? [[userStartDate || '2007-09-01', userEndDate || todayJstDone]]
            : (isAllModeRaw && !reachedDepthCap()
                ? [['2007-01-01', computeNewestDate() || todayJstDone]]
                : []))
        : [];
      const savedRec = await checkpointToIndexedDb(incompleteCrawl, newlyCoveredIntervals);
      progressFill.style.width = '100%';
      progressPct.textContent = '100%';
      if (incompleteCrawl) {
        state.interruptedCrawl = {
          source,
          tag: primaryResolvedTag,
          mode,
          cacheKey: makeCacheKey(source, primaryResolvedTag, mode),
          count: finalCount,
          total: knownTotalPosts,
          oldestDate: computeOldestDate(),
          newestDate: computeNewestDate(),
          record: savedRec || state.rawDataset
        };
        const btn = $('preflightResumeBtn');
        if (btn) btn.textContent = `接着采集 (从 ${finalCount.toLocaleString()} 作继续)`;
        const diagTag = crawlDiagSummary ? ` [${crawlDiagSummary}]` : '';
        showPreflightBanner(
          `当前已保留 [${primaryResolvedTag}] ${finalCount.toLocaleString()} / ${knownTotalPosts.toLocaleString()} 件作品（已存缓存，最旧至 ${computeOldestDate() || '—'}）${diagTag}，可点击右侧「接着采集」继续增量续采，或「清空重采」从零开始：`,
          false,
          true
        );
      } else {
        state.interruptedCrawl = null;
        if (knownTotalPosts > 0 && isAllMode && !isDateRangeDepth) {
          const covPct = Math.min(100, (finalCount / knownTotalPosts) * 100).toFixed(1);
          const ghostNote = finalCount < knownTotalPosts
            ? `（占全站索引 ${knownTotalPosts.toLocaleString()} 件的 ${covPct}%，差额为 Pixiv 屏蔽/仅好友可见/已删索引项）`
            : `（全站 ${knownTotalPosts.toLocaleString()} 件 100% 完整）`;
          showPreflightBanner(
            `全量采集完成 [${primaryResolvedTag}]：已采集 ${finalCount.toLocaleString()} 件可见作品${ghostNote} · 跨度 ${computeOldestDate() || '—'} ~ ${computeNewestDate() || '—'}，已存入本地缓存。`,
            false,
            false
          );
        }
      }
      progressText.textContent =
        knownTotalPosts > 0
          ? `完成 [${srcMeta.label}] [${primaryResolvedTag}] 采样：已采集 ${finalCount.toLocaleString()} 件 (全站共 ${knownTotalPosts.toLocaleString()} 件 / ${totalPagesScanned} 页，已存入本地缓存)`
          : `完成 [${srcMeta.label}] [${primaryResolvedTag}] 采样：共 ${finalCount.toLocaleString()} 件作品 (${totalPagesScanned} 页，已存入本地缓存)`;

      // Auto-enrich top co-tags via Danbooru Wiki ontology & Pixiv official illust translations!
      if (['pixiv', 'safebooru', 'zerochan', 'rule34'].includes(source) && finalCount > 0) {
        enrichTopTagsViaDanbooru(Array.from(accumWorks.values()), primaryResolvedTag);
      }
    } catch (err) {
      const savedOnInterrupt = accumWorks.size > 0 ? await checkpointToIndexedDb(true) : null;
      if (accumWorks.size > 0) {
        flushDataset(true, true);
        state.interruptedCrawl = {
          source,
          tag: primaryResolvedTag,
          mode,
          cacheKey: makeCacheKey(source, primaryResolvedTag, mode),
          count: accumWorks.size,
          total: knownTotalPosts,
          oldestDate: computeOldestDate(),
          newestDate: computeNewestDate(),
          record: savedOnInterrupt || state.rawDataset
        };
        const btn = $('preflightResumeBtn');
        if (btn) btn.textContent = `接着采集 (从 ${accumWorks.size.toLocaleString()} 作继续)`;
        const reason = err.name === 'AbortError' ? '已手动暂停' : `采样中断 (${err.message})`;
        const totPart = knownTotalPosts > 0 ? ` / 全站 ${knownTotalPosts.toLocaleString()}` : '';
        showPreflightBanner(
          `${reason}：已保留 [${primaryResolvedTag}] ${accumWorks.size.toLocaleString()}${totPart} 件样本（最旧至 ${computeOldestDate() || '—'}），可直接「接着采集」断点续采，或「清空重采」：`,
          false,
          true
        );
      }
      if (err.name === 'AbortError') {
        showToast(`已停止翻页并保留 ${accumWorks.size.toLocaleString()} 件样本（可点「接着采集」续采或「清空重采」）`);
      } else {
        showToast(`采样中断: ${err.message}（已保留 ${accumWorks.size.toLocaleString()} 件样本）`);
      }
    } finally {
      if (bgTimerWorker) { try { bgTimerWorker.terminate(); } catch (_) {} }
      state.activeStreamAbort = null;
      analyzeBtn.disabled = false;
      stopBtn.classList.add('hidden');
      setTimeout(() => progressWrap.classList.add('hidden'), 1800);
    }
  }

  // =========================================================================
  // 10. TOPOLOGY GRAPH VIEW (60 FPS Cached Layout, O(K^2) Links, Character Avatars, 5~40 Slider)
  // =========================================================================
  let _graphAvatarCacheKey = '';
  const _graphAvatarUrlCache = new Map();
  let _graphRafId = 0;

  function scheduleNetworkRender() {
    if (_graphRafId) return;
    _graphRafId = requestAnimationFrame(() => {
      _graphRafId = 0;
      renderNetworkGraph(false);
    });
  }

  function findBestAvatarUrlForTag(tag, isCenter = false) {
    const works = state.filteredArtworks && state.filteredArtworks.length
      ? state.filteredArtworks
      : (state.rawDataset?.artworks || []);
    if (!works.length) return '';

    const cacheSig = `${state.rawDataset?.primaryTag || ''}|${works.length}|${works[0]?.id || ''}`;
    if (_graphAvatarCacheKey !== cacheSig) {
      _graphAvatarCacheKey = cacheSig;
      _graphAvatarUrlCache.clear();
    }
    const lookupKey = isCenter ? '__CENTER__' : tag;
    if (_graphAvatarUrlCache.has(lookupKey)) {
      return _graphAvatarUrlCache.get(lookupKey);
    }

    // O(min(N, 1200)) single-pass linear scan (ZERO O(N log N) sorting, ZERO classifyTagClient in hot loop!)
    let bestUrl = '';
    let bestScore = -1;
    let matched = 0;
    const step = works.length > 2400 ? Math.max(1, Math.floor(works.length / 2000)) : 1;
    for (let i = 0; i < works.length; i += step) {
      const w = works[i];
      if (!w || !w.thumbUrl) continue;
      if (!isCenter && (!Array.isArray(w.tags) || !w.tags.includes(tag))) continue;
      matched++;
      const safeBonus = (w.xRestrict || 0) === 0 ? 1000000 : 0;
      const humanBonus = !w.isAi ? 200000 : 0;
      const score = safeBonus + humanBonus + Number(w.bookmarkCount || 0);
      if (score > bestScore) {
        bestScore = score;
        bestUrl = w.thumbUrl;
      }
      if (matched >= 40 && bestScore >= 1200000) break;
    }

    // Fallback scan from beginning if strided scan didn't hit a rare tag
    if (!bestUrl && step > 1) {
      for (let i = 0; i < works.length; i++) {
        const w = works[i];
        if (!w || !w.thumbUrl) continue;
        if (!isCenter && (!Array.isArray(w.tags) || !w.tags.includes(tag))) continue;
        bestUrl = w.thumbUrl;
        if ((w.xRestrict || 0) === 0) break;
      }
    }

    const result = bestUrl ? proxyImg(bestUrl) : '';
    _graphAvatarUrlCache.set(lookupKey, result);
    return result;
  }

  function getCachedAvatarImage(tag, url) {
    if (!url) return null;
    const cache = state.graph.avatarImgCache;
    const existing = cache.get(tag);
    if (existing && existing.src === url) {
      return existing.status === 'ready' ? existing.img : null;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const record = { status: 'loading', img, src: url };
    cache.set(tag, record);
    img.onload = () => {
      record.status = 'ready';
      if (!$('networkView').classList.contains('hidden')) {
        scheduleNetworkRender();
      }
    };
    img.onerror = () => {
      record.status = 'error';
    };
    img.src = url;
    return null;
  }

  function renderNetworkGraph(exportMode = false) {
    const canvas = $('networkCanvas');
    const stage = $('networkCanvasFrame');
    if (!canvas || !stage || !state.rawDataset) return;

    const stageRect = stage.getBoundingClientRect();
    const W = Math.max(360, Math.round(stageRect.width || 880));
    const H = Math.max(240, Math.round(stageRect.height || 520));
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }

    const ctx = canvas.getContext('2d');
    const limit = Math.max(5, Math.min(40, parseInt($('graphNodeLimitRange').value, 10) || 20));
    $('graphNodeLimitVal').textContent = limit;

    const showAvatar = $('graphShowAvatarCheck') ? $('graphShowAvatarCheck').checked : true;
    const showJp = $('graphShowJpCheck') ? $('graphShowJpCheck').checked : true;
    const showBooru = $('graphShowBooruCheck') ? $('graphShowBooruCheck').checked : true;
    const showZh = $('graphShowZhCheck') ? $('graphShowZhCheck').checked : true;

    const topTags = state.computedCoTags.slice(0, limit);
    const cx = W / 2;
    const cy = H / 2;
    const minDim = Math.min(W, H);

    const style = getComputedStyle(document.documentElement);
    const bgCol = style.getPropertyValue('--t-bg').trim() || '#091006';
    const textCol = style.getPropertyValue('--t-text-strong').trim() || '#221b12';
    const mutedCol = style.getPropertyValue('--t-muted').trim() || '#736650';
    const accentCol = style.getPropertyValue('--t-accent').trim() || '#755f3e';
    const borderCol = style.getPropertyValue('--t-border').trim() || '#806e4b';

    const primaryLabel = state.rawDataset.primaryTag || state.rawDataset.meta?.queryTag || '';
    const primaryCat = classifyTagClient(primaryLabel);
    const centerAvatarUrl = showAvatar ? findBestAvatarUrlForTag(primaryLabel, true) : '';

    const nodes = [
      {
        id: primaryLabel,
        label: primaryLabel,
        translation: '',
        danbooruTag: '',
        category: primaryCat,
        isCenter: true,
        avatarUrl: centerAvatarUrl,
        x: cx,
        y: cy,
        r: showAvatar && centerAvatarUrl ? 26 : 18,
        color: accentCol,
        count: (state.filteredArtworks || []).length
      }
    ];

    const maxCount = maxTagCount(topTags);
    const totalN = topTags.length;
    // Smart 1/2/3-ring radial layout so 5..40 nodes stay legible without crowding
    const rings = [];
    if (totalN <= 8) {
      rings.push({ count: totalN, r: minDim * 0.34, offset: -Math.PI / 2 });
    } else if (totalN <= 24) {
      const innerC = Math.min(8, Math.ceil(totalN * 0.38));
      rings.push({ count: innerC, r: minDim * 0.23, offset: -Math.PI / 2 });
      rings.push({ count: totalN - innerC, r: minDim * 0.40, offset: -Math.PI / 2 + Math.PI / Math.max(1, totalN - innerC) });
    } else {
      const r1 = 7;
      const r2 = 13;
      const r3 = totalN - r1 - r2;
      rings.push({ count: r1, r: minDim * 0.19, offset: -Math.PI / 2 });
      rings.push({ count: r2, r: minDim * 0.32, offset: -Math.PI / 2 + Math.PI / r2 });
      rings.push({ count: r3, r: minDim * 0.44, offset: -Math.PI / 2 });
    }

    const catColorCache = {};
    let ringIdxCur = 0;
    let ringSlot = 0;
    topTags.forEach((item) => {
      while (ringIdxCur < rings.length - 1 && ringSlot >= rings[ringIdxCur].count) {
        ringSlot = 0;
        ringIdxCur++;
      }
      const ring = rings[ringIdxCur];
      const angle = ring.offset + (ringSlot / Math.max(1, ring.count)) * Math.PI * 2;
      ringSlot++;

      const catMeta = CATEGORY_META[item.category] || CATEGORY_META.all;
      const cCol =
        catColorCache[item.category] ||
        (catColorCache[item.category] = style.getPropertyValue(catMeta.colorVar).trim() || accentCol);
      const isCharNode = item.category === 'character';
      const avatarUrl = (showAvatar && isCharNode) ? findBestAvatarUrlForTag(item.tag, false) : '';
      const baseRadius = (showAvatar && isCharNode && avatarUrl)
        ? Math.max(15, Math.round(14 + (item.count / maxCount) * 9))
        : Math.max(6, Math.round(6 + (item.count / maxCount) * 9));

      nodes.push({
        id: item.tag,
        label: item.tag,
        translation: item.translation || '',
        danbooruTag: item.danbooruTag || '',
        category: item.category,
        avatarUrl,
        x: cx + Math.cos(angle) * ring.r,
        y: cy + Math.sin(angle) * ring.r,
        r: baseRadius,
        color: cCol,
        count: item.count,
        percentage: item.percentage,
        thirdTags: item.thirdTags
      });
    });

    state.graph.nodes = nodes;
    ctx.clearRect(0, 0, W, H);

    if (exportMode) {
      ctx.fillStyle = bgCol;
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.fillStyle = accentCol;
      ctx.globalAlpha = 0.14;
      ctx.font = 'italic 900 32px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('MAGIUS LINK', cx, cy + 12);
      ctx.restore();
    }

    ctx.save();
    ctx.translate(state.graph.panX, state.graph.panY);
    ctx.scale(state.graph.zoom, state.graph.zoom);

    // O(K^2) direct pairMatrix lookups (max 780 lookups for 40 nodes instead of scanning 500,000+ entries!)
    if (state.pairMatrix && nodes.length > 2) {
      ctx.save();
      ctx.globalAlpha = 0.24;
      ctx.strokeStyle = borderCol;
      for (let i = 1; i < nodes.length; i++) {
        const nA = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const nB = nodes[j];
          const pk = nA.id < nB.id ? `${nA.id}|||${nB.id}` : `${nB.id}|||${nA.id}`;
          const pairCnt = state.pairMatrix.get(pk);
          if (pairCnt && pairCnt >= 2) {
            ctx.beginPath();
            ctx.moveTo(nA.x, nA.y);
            ctx.lineTo(nB.x, nB.y);
            ctx.lineWidth = Math.max(0.6, (pairCnt / maxCount) * 1.9);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    // Draw primary radial links from center
    for (let i = 1; i < nodes.length; i++) {
      const n = nodes[i];
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(n.x, n.y);
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = Math.max(1, (n.count / maxCount) * 3.0);
      ctx.stroke();
    }

    // Draw nodes (with Circular Character Avatar Bubbles for character nodes!) and multi-lingual labels
    for (const n of nodes) {
      const avatarImg = n.avatarUrl ? getCachedAvatarImage(n.id, n.avatarUrl) : null;

      if (avatarImg) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();

        const iw = avatarImg.naturalWidth || avatarImg.width || 1;
        const ih = avatarImg.naturalHeight || avatarImg.height || 1;
        const side = Math.min(iw, ih);
        const sx = (iw - side) / 2;
        const sy = (ih - side) * 0.18; // Slight top bias for character face in portrait illustrations
        ctx.drawImage(avatarImg, sx, Math.max(0, sy), side, side, n.x - n.r, n.y - n.r, n.r * 2, n.r * 2);
        ctx.restore();

        // Outer glowing category ring around character avatar bubble
        ctx.save();
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.lineWidth = n.isCenter ? 2.8 : 2.2;
        ctx.strokeStyle = n.color;
        ctx.shadowColor = n.color;
        ctx.shadowBlur = 7;
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = textCol;
        ctx.stroke();
      }

      const labelParts = [];
      if (showJp || n.isCenter) labelParts.push(n.label);
      if (!n.isCenter && showZh && n.translation && n.translation !== n.label) {
        labelParts.push(`(${n.translation})`);
      }
      const line1 = labelParts.join(' ') || n.label;

      ctx.font = n.isCenter ? 'bold 12px sans-serif' : 'bold 11px sans-serif';
      ctx.fillStyle = textCol;
      ctx.textAlign = 'center';
      ctx.fillText(line1, n.x, n.y + n.r + 13);

      if (!n.isCenter && showBooru && n.danbooruTag) {
        ctx.font = '10px Consolas, monospace';
        ctx.fillStyle = mutedCol;
        ctx.fillText(n.danbooruTag, n.x, n.y + n.r + 24);
      }
    }

    ctx.restore();
  }

  function exportNetworkGraphPng() {
    const canvas = $('networkCanvas');
    if (!canvas || !state.rawDataset) return;
    renderNetworkGraph(true);
    const dataUrl = canvas.toDataURL('image/png');
    renderNetworkGraph(false);
    const a = document.createElement('a');
    const tag = state.rawDataset.primaryTag || state.rawDataset.meta?.queryTag || 'pixiv';
    a.href = dataUrl;
    a.download = `madeinmagius-topology-${tag}.png`;
    a.click();
    showToast('已保存共现拓扑图 PNG 图片');
  }

  // =========================================================================
  // 10B. PORTALED CUSTOM SELECT DROPDOWNS (ZERO OCCLUSION!) & QUICK JUMP RAIL
  // =========================================================================
  const customSelectRegistry = [];
  let activePortalMenu = null;

  function closeAllCustomSelects() {
    if (activePortalMenu) {
      activePortalMenu.classList.add('hidden');
      activePortalMenu = null;
    }
    document.querySelectorAll('.t-cselect__menu').forEach((m) => m.classList.add('hidden'));
  }

  function positionPortalMenu(anchorEl, menuEl, matchAnchorWidth = false) {
    const displayRoot = $('callDisplayRoot') || document.body;
    if (menuEl.parentElement !== displayRoot) {
      displayRoot.appendChild(menuEl);
    }
    const hostRect = displayRoot.getBoundingClientRect();
    const anchorRect = anchorEl.getBoundingClientRect();

    menuEl.style.visibility = 'hidden';
    menuEl.classList.remove('hidden');
    if (matchAnchorWidth) {
      menuEl.style.width = `${Math.round(anchorRect.width)}px`;
    } else {
      menuEl.style.minWidth = `${Math.max(84, Math.round(anchorRect.width))}px`;
      menuEl.style.width = 'max-content';
    }

    const menuW = menuEl.offsetWidth;
    const menuH = menuEl.offsetHeight;
    let left = anchorRect.left - hostRect.left;
    let top = anchorRect.bottom - hostRect.top + 2;

    if (left + menuW > hostRect.width - 8) {
      left = Math.max(6, hostRect.width - menuW - 8);
    }
    if (left < 6) left = 6;

    if (top + menuH > hostRect.height - 10) {
      const aboveTop = anchorRect.top - hostRect.top - menuH - 2;
      if (aboveTop >= 6) top = aboveTop;
      else top = Math.max(6, hostRect.height - menuH - 10);
    }

    menuEl.style.left = `${Math.round(left)}px`;
    menuEl.style.top = `${Math.round(top)}px`;
    menuEl.style.visibility = '';
  }

  function syncCustomSelects() {
    for (const item of customSelectRegistry) {
      item.sync();
    }
  }

  function initCustomSelects() {
    document.querySelectorAll('select.js-custom-select').forEach((sel) => {
      if (sel.dataset.cselectInit === '1') return;
      sel.dataset.cselectInit = '1';

      const inChip = sel.parentElement && sel.parentElement.classList.contains('inline-select-chip');
      const wrap = document.createElement('div');
      wrap.className = inChip ? 't-cselect' : 't-cselect t-cselect--standalone';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 't-cselect__btn';

      const labelSpan = document.createElement('span');
      labelSpan.className = 't-cselect__label';
      const arrowSpan = document.createElement('span');
      arrowSpan.className = 't-cselect__arrow';
      arrowSpan.textContent = '▾';
      btn.appendChild(labelSpan);
      btn.appendChild(arrowSpan);

      const menu = document.createElement('div');
      menu.className = 't-cselect__menu hidden';

      sel.parentNode.insertBefore(wrap, sel);
      wrap.appendChild(sel);
      sel.classList.add('t-cselect__native');
      wrap.appendChild(btn);

      function buildOptions() {
        const selectedOpt = sel.options[sel.selectedIndex] || sel.options[0];
        labelSpan.textContent = selectedOpt ? selectedOpt.textContent : '';
        menu.innerHTML = Array.from(sel.options)
          .map(
            (opt) => `
            <button type="button" class="t-cselect__opt ${opt.value === sel.value ? 'is-selected' : ''}" data-val="${escapeHtml(opt.value)}">
              <span>${escapeHtml(opt.textContent)}</span>
              ${opt.value === sel.value ? '<span>✓</span>' : ''}
            </button>
          `
          )
          .join('');

        menu.querySelectorAll('.t-cselect__opt').forEach((optBtn) => {
          optBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            sel.value = optBtn.dataset.val;
            buildOptions();
            closeAllCustomSelects();
            sel.dispatchEvent(new Event('change', { bubbles: true }));
          });
        });
      }

      buildOptions();
      customSelectRegistry.push({ sel, sync: buildOptions });

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasOpen = activePortalMenu === menu && !menu.classList.contains('hidden');
        closeAllCustomSelects();
        if (!wasOpen) {
          buildOptions();
          positionPortalMenu(inChip ? sel.parentElement.parentElement : wrap, menu, false);
          activePortalMenu = menu;
        }
      });
    });

    document.addEventListener('click', () => closeAllCustomSelects());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllCustomSelects();
        $('autocompleteDropdown')?.classList.add('hidden');
      }
    });
    $('callDisplayScroll')?.addEventListener('scroll', () => { if (activePortalMenu) closeAllCustomSelects(); }, { passive: true });
    window.addEventListener('resize', () => closeAllCustomSelects(), { passive: true });
  }

  function scrollToElementInRoot(targetEl) {
    const scrollRoot = $('callDisplayScroll');
    if (!targetEl) return;
    if (!scrollRoot) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const sr = scrollRoot.getBoundingClientRect();
    const er = targetEl.getBoundingClientRect();
    scrollRoot.scrollTo({
      top: Math.max(0, scrollRoot.scrollTop + er.top - sr.top - 8),
      behavior: 'smooth'
    });
  }

  function initQuickJumpRail() {
    const rail = $('quickJumpRail');
    const grip = $('quickRailGrip');
    const collapseBtn = $('quickRailCollapseBtn');
    const scrollRoot = $('callDisplayScroll');
    if (!rail || !grip || !collapseBtn) return;

    collapseBtn.addEventListener('click', () => {
      const collapsed = rail.classList.toggle('is-collapsed');
      collapseBtn.textContent = collapsed ? '>' : '<';
    });

    bindDraggableWidget(rail, grip, 'pixez_pos_rail_v40', () => true);

    rail.querySelectorAll('[data-rail-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.railAction;
        const switchView = (targetId) => {
          const tab = document.querySelector(`.subsystem-tabs .sub-tab[data-view-target="${targetId}"]`);
          if (tab) tab.click();
        };
        if (act === 'top') {
          (scrollRoot || window).scrollTo({ top: 0, behavior: 'smooth' });
        } else if (act === 'query') {
          scrollToElementInRoot($('queryConsolePanel'));
          $('tagSearchInput')?.focus();
        } else if (act === 'filter') {
          scrollToElementInRoot($('filterSwitchesRow'));
        } else if (act === 'table') {
          switchView('cooccurrenceView');
          scrollToElementInRoot($('rankingTablePanel'));
        } else if (act === 'search') {
          executeAnalysis();
        } else if (act === 'clear') {
          state.lockedSubTags.clear();
          recomputeAndRender();
          showToast('已清空叠加必含筛选');
        } else if (act === 'network') {
          switchView('networkView');
          scrollToElementInRoot($('networkView'));
        } else if (act === 'gallery') {
          switchView('artworksView');
          scrollToElementInRoot($('artworksView'));
        } else if (act === 'bottom') {
          if (scrollRoot) scrollRoot.scrollTo({ top: scrollRoot.scrollHeight, behavior: 'smooth' });
          else window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }
      });
    });
  }

  // =========================================================================
  // 11. TAG BASKET & DANBOORU / NOVELAI PROMPT BUILDER
  // =========================================================================
  function saveBasket() {
    $('basketBadge').textContent = state.basket.size;
    $('coTagTableBody').querySelectorAll('[data-basket]').forEach((btn) => {
      const selected = state.basket.has(btn.dataset.basket);
      if (btn.classList.contains('t-btn--primary') === selected) return;
      btn.classList.toggle('t-btn--primary', selected);
      btn.textContent = selected ? '✓已收' : '+收集';
    });
    try {
      localStorage.setItem('pixez_basket', JSON.stringify(Array.from(state.basket)));
    } catch (_) {
      showToast('浏览器未能保存收集篮，本次更改仅在当前页面生效。', 4500);
    }
  }

  function renderBasketModal() {
    const arr = Array.from(state.basket);
    const container = $('basketTagsList');
    if (arr.length === 0) {
      container.innerHTML = `<span style="color:var(--t-muted)">收集篮为空（在排行榜中点击「+收集」可添加标签）</span>`;
      $('basketSpaceOutput').value = '';
      $('basketDanbooruOutput').value = '';
      $('openBasketInPixivBtn').href = 'https://www.pixiv.net/';
      return;
    }

    container.innerHTML = arr
      .map(
        (t) => `
        <span class="subfilter-chip" data-remove-basket="${escapeHtml(t)}">
          ${escapeHtml(t)} <button type="button">×</button>
        </span>
      `
      )
      .join('');

    container.querySelectorAll('[data-remove-basket]').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.basket.delete(chip.dataset.removeBasket);
        saveBasket();
        renderBasketModal();
      });
    });

    const spaceJoined = arr.join(' ');
    $('basketSpaceOutput').value = spaceJoined;
    const srcMeta = SOURCE_META[state.source] || SOURCE_META.pixiv;
    $('openBasketInPixivBtn').href = srcMeta.searchUrl(spaceJoined);
    $('openBasketInPixivBtn').textContent = `在 ${srcMeta.label} 搜索此组合 ↗`;

    const booruPrompts = arr.map((t) => {
      const db = state.danbooruCache[t] || (state.rawDataset?.danbooruMap && state.rawDataset.danbooruMap[t]);
      if (db && db.danbooruTag) return db.danbooruTag.replace(/_/g, ' ');
      return t;
    });
    $('basketDanbooruOutput').value = booruPrompts.join(', ');
  }

  // =========================================================================
  // 12. AUTOMATED PIXIV AUTH, PERSISTENT REFRESH & CHROME SESSION BRIDGE
  // =========================================================================
  let oauthExchanging = false;

  function persistCachedAuthUser(authObj) {
    try {
      if (authObj && authObj.loggedIn && authObj.user) {
        localStorage.setItem('pixez_auth_user_v4', JSON.stringify(authObj));
      } else {
        localStorage.removeItem('pixez_auth_user_v4');
      }
    } catch (_) {}
  }

  function loadCachedAuthUser() {
    try {
      const raw = localStorage.getItem('pixez_auth_user_v4');
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.loggedIn && parsed.user ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function bindAvatarImg(imgEl, rawUrl, fallbackEl) {
    if (!imgEl) return;
    const url = String(rawUrl || '').trim();
    if (!url) {
      imgEl.classList.add('hidden');
      imgEl.removeAttribute('src');
      if (fallbackEl) fallbackEl.classList.remove('hidden');
      return;
    }
    const proxied = /^https:\/\/(i|s)\.pximg\.net\//i.test(url) ? proxyImg(url) : url;
    const mirror = /^https:\/\/i\.pximg\.net\//i.test(url)
      ? url.replace(/^https:\/\/i\.pximg\.net\//i, 'https://i.pixiv.re/')
      : '';
    imgEl.dataset.fallbackStage = '0';
    imgEl.onerror = () => {
      if (imgEl.dataset.fallbackStage === '0' && mirror) {
        imgEl.dataset.fallbackStage = '1';
        imgEl.src = mirror;
        return;
      }
      imgEl.classList.add('hidden');
      if (fallbackEl) fallbackEl.classList.remove('hidden');
    };
    imgEl.onload = () => {
      imgEl.classList.remove('hidden');
      if (fallbackEl) fallbackEl.classList.add('hidden');
    };
    imgEl.src = proxied;
  }

  async function performAuthLogout() {
    state.cookie = '';
    state.accessToken = '';
    state.refreshToken = '';
    state.bridgeAutoSyncBlocked = true;
    state.authStatus = { loggedIn: false, mode: 'guest', user: null };
    localStorage.removeItem('pixez_cookie');
    localStorage.removeItem('pixez_access_token_v4');
    localStorage.removeItem('pixez_refresh_token_v4');
    localStorage.removeItem('pixez_auth_user_v4');
    try { sessionStorage.setItem('pixez_manual_logout_v4', '1'); } catch (_) {}
    if ($('cookieInput')) $('cookieInput').value = '';
    if ($('refreshTokenInput')) $('refreshTokenInput').value = '';
    await apiFetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    updateAuthUI();
    showToast('已退出 Pixiv 账号，当前切换为免登录直连模式（可随时点击「登录」重新同步或换号）');
  }

  async function exchangeOAuthWithBridgeFallback(payload) {
    try {
      const r = await apiFetch('/api/oauth/exchange', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const d = await r.json().catch(() => null);
      if (r.ok && d && !d.error && (d.accessToken || d.user)) {
        return { ok: true, data: d };
      }
      if (!d?.edgeBlocked || !state.bridgeFetchAvailable || typeof window._pixezBridgeFetch !== 'function') {
        return { ok: false, data: d };
      }
    } catch (_) {
      if (!state.bridgeFetchAvailable || typeof window._pixezBridgeFetch !== 'function') {
        return { ok: false, data: null };
      }
    }
    // Browser-direct OAuth token exchange via Userscript v4.1+ (bypasses Cloudflare 403 cleanly!)
    const form = new URLSearchParams({
      client_id: 'MOBrBDS8blbauoSck0ZfDbtuzpyT',
      client_secret: 'lsACyCD94FhDUtGTXi3QzcFE2uU1hqtDaKeqrdwj',
      include_policy: 'true'
    });
    if (payload.refreshToken) {
      form.set('grant_type', 'refresh_token');
      form.set('refresh_token', String(payload.refreshToken).trim());
    } else if (payload.code) {
      const m = String(payload.code).match(/code=([A-Za-z0-9_-]+)/);
      form.set('grant_type', 'authorization_code');
      form.set('code', m ? m[1] : String(payload.code).trim());
      form.set('code_verifier', String(payload.codeVerifier || ''));
      form.set('redirect_uri', 'https://app-api.pixiv.net/web/v1/users/auth/pixiv/callback');
    }
    const br = await window._pixezBridgeFetch('https://oauth.secure.pixiv.net/auth/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'PixivAndroidApp/5.0.234 (Android 14; Pixel 8)'
      },
      body: form.toString(),
      anonymous: true
    });
    const td = br?.json;
    const resp = td?.response || td;
    if (!br?.ok || !resp?.access_token) {
      return { ok: false, data: { error: true, message: td?.errors?.system?.message || 'Pixiv 浏览器直连 OAuth 验证失败' } };
    }
    const u = resp.user || {};
    return {
      ok: true,
      data: {
        error: false,
        user: {
          id: String(u.id || ''),
          name: u.name || 'Pixiv User',
          account: u.account || '',
          isPremium: Boolean(u.is_premium),
          xRestrict: Number(u.x_restrict ?? 2),
          r18Verified: Number(u.x_restrict ?? 2) > 0,
          profileImageUrl:
            u.profile_image_urls?.px_170x170 ||
            u.profile_image_urls?.px_50x50 ||
            u.profile_image_urls?.medium ||
            ''
        },
        accessToken: resp.access_token || '',
        refreshToken: resp.refresh_token || ''
      }
    };
  }

  async function completeAutomatedOAuthCode(code) {
    if (!code || oauthExchanging) return;
    oauthExchanging = true;
    try {
      const ex = await exchangeOAuthWithBridgeFallback({ code, codeVerifier: state.codeVerifier || '' });
      const d = ex.data || {};
      if (!ex.ok || d.error) throw new Error(d.message || d.error || '自动授权交换失败');
      if (d.accessToken) {
        state.accessToken = d.accessToken;
        localStorage.setItem('pixez_access_token_v4', d.accessToken);
      }
      if (d.refreshToken) {
        state.refreshToken = d.refreshToken;
        localStorage.setItem('pixez_refresh_token_v4', d.refreshToken);
      }
      if (d.user) {
        state.authStatus = { loggedIn: true, mode: 'oauth', user: d.user };
        persistCachedAuthUser(state.authStatus);
        updateAuthUI();
      } else {
        await checkAuthStatus();
      }
      $('authModal')?.classList.add('hidden');
      showToast(`已自动完成 Pixiv 登录${d.user?.name ? ': ' + d.user.name : ''}（后续访问将自动保持登录）`);
    } catch (err) {
      showToast(`自动授权提示: ${err.message}`);
    } finally {
      oauthExchanging = false;
    }
  }

  async function checkAuthStatus() {
    // Instantly hydrate cached user profile while verifying with backend
    const cached = loadCachedAuthUser();
    if (cached && (state.refreshToken || state.cookie) && !state.authStatus.loggedIn) {
      state.authStatus = cached;
      updateAuthUI();
    }
    try {
      const resp = await apiFetch('/api/auth/status', {
        headers: state.cookie ? { 'X-Pixiv-Cookie': state.cookie } : {}
      });
      const data = await resp.json();
      if (data && data.loggedIn) {
        state.authStatus = data;
      }

      // Persistent Auto-Login: if server restarted or running on serverless Pages, silently restore via saved Refresh Token or Cookie!
      if (!data.loggedIn && state.refreshToken) {
        try {
          const ex = await exchangeOAuthWithBridgeFallback({ refreshToken: state.refreshToken });
          const rd = ex.data || {};
          if (ex.ok && !rd.error && rd.user) {
            if (rd.accessToken) {
              state.accessToken = rd.accessToken;
              localStorage.setItem('pixez_access_token_v4', rd.accessToken);
            }
            if (rd.refreshToken) {
              state.refreshToken = rd.refreshToken;
              localStorage.setItem('pixez_refresh_token_v4', rd.refreshToken);
            }
            state.authStatus = { loggedIn: true, mode: 'oauth', user: rd.user };
          }
        } catch (_) {}
      } else if (!data.loggedIn && state.cookie) {
        try {
          const cr = await apiFetch('/api/auth/verify-cookie', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cookie: state.cookie })
          });
          const cd = await cr.json();
          if (cr.ok && !cd.error && cd.loggedIn) {
            state.authStatus = cd;
          }
        } catch (_) {}
      } else if (!data.loggedIn && !state.refreshToken && !state.cookie) {
        if (!(state.authStatus?.mode === 'chrome_bridge' && state.authStatus?.loggedIn && !state.bridgeAutoSyncBlocked)) {
          state.authStatus = { loggedIn: false, mode: 'guest', user: null };
        }
      }

      persistCachedAuthUser(state.authStatus);
      updateAuthUI();
    } catch (_) {}
  }

  function updateAuthUI() {
    const d = state.authStatus || {};
    const isLogged = Boolean(d.loggedIn || (state.cookie && d.user));
    const user = d.user || {};
    const userName = user.name || user.account || (state.cookie ? 'Pixiv 账号' : '');
    const uid = user.id && user.id !== 'cookie' && user.id !== 'PixivUser' ? String(user.id) : '';
    const avatarUrl =
      user.profileImageUrl ||
      user.profile_image_urls?.px_170x170 ||
      user.profile_image_urls?.px_50x50 ||
      user.profile_image_urls?.medium ||
      '';
    const modeLabel =
      d.mode === 'oauth'
        ? 'PixEz OAuth'
        : d.mode === 'chrome_bridge'
        ? 'Chrome 直连'
        : d.mode === 'cookie'
        ? 'Chrome Cookie'
        : '已连接';

    const authBtn = $('openAuthModalBtn');
    const authDot = $('headerAuthDot');
    const authAvatar = $('headerAuthAvatar');
    const authInitial = $('headerAuthInitial');
    const quickSwitch = $('headerQuickSwitchBtn');
    const quickLogout = $('headerQuickLogoutBtn');
    const profileCard = $('authProfileCard');
    const statusBanner = $('authStatusBanner');

    if (isLogged) {
      const compactId = uid ? ` · ID:${uid}` : '';
      $('headerAuthLabel').textContent = `${userName || '已登录'}${compactId}`;
      if (authBtn) {
        authBtn.classList.add('is-logged-in');
        authBtn.title = `已登录 Pixiv: ${userName}${uid ? ` (UID ${uid})` : ''} · 点击查看账号信息`;
      }
      if (authDot) authDot.classList.remove('hidden');
      if (quickSwitch) quickSwitch.classList.remove('hidden');
      if (quickLogout) quickLogout.classList.remove('hidden');
      if (authInitial) {
        authInitial.textContent = (userName || 'P').slice(0, 1).toUpperCase();
        authInitial.classList.remove('hidden');
      }
      bindAvatarImg(authAvatar, avatarUrl, authInitial);

      if (profileCard) {
        profileCard.classList.remove('hidden');
        $('authProfileName').textContent = userName || 'Pixiv 用户';
        $('authProfileModeBadge').textContent = modeLabel;
        const r18Badge = $('authProfileR18Badge');
        if (r18Badge) {
          r18Badge.classList.toggle('hidden', !(user.r18Verified || Number(user.xRestrict || 0) > 0 || d.mode === 'oauth'));
        }
        const metaParts = [];
        if (uid) metaParts.push(`UID: ${uid}`);
        if (user.account && user.account !== uid) metaParts.push(`@${user.account}`);
        if (user.isPremium) metaParts.push('Pixiv Premium');
        $('authProfileMeta').textContent = metaParts.join(' · ') || '已保持持久会话，下次打开将自动登录';
        const homeLink = $('authProfileHomeLink');
        if (homeLink) {
          homeLink.href = uid ? `https://www.pixiv.net/users/${encodeURIComponent(uid)}` : 'https://www.pixiv.net/';
        }
        const fallback = $('authProfileAvatarFallback');
        if (fallback) fallback.textContent = (userName || 'P').slice(0, 1).toUpperCase();
        bindAvatarImg($('authProfileAvatar'), avatarUrl, fallback);
      }
      if (statusBanner) statusBanner.classList.add('hidden');
      $('authCurrentStatusBox').textContent = `当前状态: 已登录 Pixiv 账号 ${userName}${uid ? ` (ID: ${uid})` : ''} — 后续打开将自动保持登录。`;
    } else {
      $('headerAuthLabel').textContent = '未登录 · 登录';
      if (authBtn) {
        authBtn.classList.remove('is-logged-in');
        authBtn.title = '当前未登录 Pixiv · 点击登录或查看账号说明';
      }
      if (authDot) authDot.classList.add('hidden');
      if (authInitial) authInitial.classList.add('hidden');
      if (authAvatar) {
        authAvatar.classList.add('hidden');
        authAvatar.removeAttribute('src');
      }
      if (quickSwitch) quickSwitch.classList.add('hidden');
      if (quickLogout) quickLogout.classList.add('hidden');
      if (profileCard) profileCard.classList.add('hidden');
      if (statusBanner) statusBanner.classList.remove('hidden');
      $('authCurrentStatusBox').textContent = '当前状态: 未登录（免登录访客模式）— 可直接使用采样；登录后可解锁账号信息与全量日期分段。';
    }

    if ($('webVersionBadge')) {
      const scriptEl = document.querySelector('script[src*="app.js"]');
      const mVer = scriptEl?.getAttribute('src')?.match(/[?&]v=([0-9.]+)/);
      const effVer = mVer ? mVer[1] : WEB_APP_VERSION;
      $('webVersionBadge').textContent = `v${effVer}`;
      $('webVersionBadge').title = state.bridgeDetected
        ? `PixEz Pulse 网页端 v${effVer} · 油猴桥接 v${state.bridgeVersion || '4.1.1'}`
        : `PixEz Pulse 网页端 v${effVer}`;
    }

    if ($('bridgeStatusTitle')) {
      if (state.bridgeDetected) {
        const ver = state.bridgeVersion || '4.1.1';
        const isOutdated = /^4\.(0\b|1\.0\b)/.test(ver);
        $('bridgeStatusTitle').textContent = isOutdated
          ? `检测到旧版油猴脚本 (v${ver}) — 请点击下方更新至 v4.1.1 以自动识别头像/ID并修复授权弹窗`
          : `油猴桥接已就绪 (v${ver})`;
      } else {
        $('bridgeStatusTitle').textContent = '三种使用方式说明';
      }
    }
  }

  const _bridgePending = new Map();
  let _bridgeReqSeq = 1;
  window._pixezBridgeFetch = (url, opts = {}) =>
    new Promise((resolve) => {
      if (!state.bridgeFetchAvailable) return resolve({ ok: false, status: 0, json: null });
      const reqId = `bf_${Date.now()}_${_bridgeReqSeq++}`;
      const timer = setTimeout(() => {
        _bridgePending.delete(reqId);
        resolve({ ok: false, status: 0, json: null, error: 'timeout' });
      }, Number(opts.timeout || 16000));
      _bridgePending.set(reqId, (msg) => {
        clearTimeout(timer);
        let parsedJson = null;
        try { parsedJson = msg.text ? JSON.parse(msg.text) : null; } catch (_) {}
        resolve({ ok: Boolean(msg.ok), status: Number(msg.status || 0), text: msg.text || '', json: parsedJson });
      });
      window.postMessage({
        type: 'PIXEZ_BRIDGE_FETCH_REQ',
        reqId,
        url,
        method: opts.method || 'GET',
        headers: opts.headers || undefined,
        body: opts.body || undefined,
        anonymous: Boolean(opts.anonymous),
        timeout: Number(opts.timeout || 15000)
      }, '*');
    });

  window.addEventListener('message', async (ev) => {
    if (!ev.data || typeof ev.data !== 'object') return;
    if (ev.data.type === 'PIXEZ_BRIDGE_FETCH_RES' && ev.data.reqId) {
      const cb = _bridgePending.get(ev.data.reqId);
      if (cb) {
        _bridgePending.delete(ev.data.reqId);
        cb(ev.data);
      }
      return;
    }
    if (ev.data.type === 'PIXEZ_USERSCRIPT_ALIVE') {
      state.bridgeDetected = true;
      state.bridgeVersion = ev.data.version || '4.1.0';
      state.bridgeFetchAvailable = Boolean(ev.data.canFetch);
      updateAuthUI();
      return;
    }
    if (ev.data.type === 'PIXEZ_BRIDGE_USER_PROFILE') {
      if (ev.data.user && ev.data.user.id) {
        const u = ev.data.user;
        state.chromeBridgeProfile = u;
        if (!state.bridgeAutoSyncBlocked || ev.data.manual) {
          state.bridgeAutoSyncBlocked = false;
          try { sessionStorage.removeItem('pixez_manual_logout_v4'); } catch (_) {}
          const wasLogged = Boolean(state.authStatus?.loggedIn);
          const prevUid = String(state.authStatus?.user?.id || '');
          const keepOAuth = state.authStatus?.mode === 'oauth' && wasLogged;
          state.authStatus = {
            loggedIn: true,
            mode: keepOAuth ? 'oauth' : 'chrome_bridge',
            user: { ...(state.authStatus?.user || {}), ...u }
          };
          persistCachedAuthUser(state.authStatus);
          updateAuthUI();
          if (ev.data.manual || !wasLogged || prevUid !== String(u.id)) {
            $('authModal')?.classList.add('hidden');
            showToast(`已同步 Chrome Pixiv 账号: ${u.name} (ID: ${u.id})`);
          }
        }
      } else if (ev.data.loggedOut && ev.data.manual) {
        showToast('未检测到 Chrome 已登录 pixiv.net，请先点击「一键授权登录」或在浏览器中登录 pixiv.net', 4200);
      }
      return;
    }
    if (ev.data.type === 'PIXEZ_OAUTH_CODE' && ev.data.code) {
      state.bridgeAutoSyncBlocked = false;
      try { sessionStorage.removeItem('pixez_manual_logout_v4'); } catch (_) {}
      await completeAutomatedOAuthCode(ev.data.code);
      return;
    }
    if (ev.data.type === 'PIXEZ_USERSCRIPT_BRIDGE_READY' && ev.data.cookie) {
      if (state.bridgeAutoSyncBlocked) return;
      const changed = ev.data.cookie !== state.cookie || !state.authStatus.loggedIn;
      if (changed) {
        state.cookie = ev.data.cookie;
        localStorage.setItem('pixez_cookie', state.cookie);
        try {
          const resp = await apiFetch('/api/auth/verify-cookie', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cookie: state.cookie, userName: ev.data.userName || '' })
          });
          const d = await resp.json();
          if (resp.ok && !d.error && d.loggedIn) {
            state.authStatus = d;
            persistCachedAuthUser(d);
            updateAuthUI();
            $('authModal')?.classList.add('hidden');
            showToast(`已自动同步 Chrome Pixiv 登录态${d.user?.name ? ': ' + d.user.name : ''}`);
          }
        } catch (_) {}
      }
    }
  });

  // =========================================================================
  // 13. EVENT BINDINGS & INITIALIZATION
  // =========================================================================
  function bindDraggableWidget(widgetEl, gripEl, storageKey, canDragFn) {
    if (!widgetEl || !gripEl) return;
    const displayRoot = $('callDisplayRoot');

    // Keep the user's last drag separate from transient bounds (zoom/rotation).
    let preferred = null;
    let dragPointer = null;
    const reserve = widgetEl.id === 'quickJumpRail' ? 8 : 0; // 6px inset + 8px clears the 13px track.
    try {
      const saved = storageKey && JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) preferred = saved;
    } catch (_) {}
    const clampAxis = (value, space) => {
      const inset = Math.min(6, Math.max(0, Math.floor(space / 2)));
      return Math.max(inset, Math.min(space - inset, Math.round(value)));
    };
    const positionAt = (x, y) => {
      const w = widgetEl.offsetWidth, h = widgetEl.offsetHeight;
      if (!w || !h) return null; // Hidden settings must be measured only after opening.
      const pos = {
        x: clampAxis(x, (displayRoot ? displayRoot.clientWidth : innerWidth) - w - reserve),
        y: clampAxis(y, (displayRoot ? displayRoot.clientHeight : innerHeight) - h)
      };
      if (!widgetEl.classList.contains('is-positioned')) widgetEl.classList.add('is-positioned');
      const left = pos.x + 'px', top = pos.y + 'px';
      if (widgetEl.style.left !== left) widgetEl.style.left = left;
      if (widgetEl.style.top !== top) widgetEl.style.top = top;
      return pos;
    };
    const restoreSavedPos = () => {
      if (dragPointer === null && preferred && (!canDragFn || canDragFn())) positionAt(preferred.x, preferred.y);
    };
    restoreFloatingPosition.set(widgetEl, restoreSavedPos);
    restoreSavedPos();
    if (displayRoot && typeof ResizeObserver === 'function') {
      const bounds = new ResizeObserver(restoreSavedPos);
      bounds.observe(displayRoot);
      bounds.observe(widgetEl);
    } else {
      window.addEventListener('resize', restoreSavedPos, { passive: true });
    }

    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;
    let lastPos = null;

    gripEl.addEventListener('pointerdown', (e) => {
      if (dragPointer !== null || e.button !== 0 || (canDragFn && !canDragFn())) return;
      if (e.target && e.target.closest('button') && e.target.closest('button') !== gripEl) return;
      e.preventDefault();
      const hostRect = (displayRoot || document.body).getBoundingClientRect();
      const rect = widgetEl.getBoundingClientRect();
      dragPointer = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left - hostRect.left;
      origTop = rect.top - hostRect.top;
      lastPos = null;
      gripEl.setPointerCapture?.(e.pointerId);
    });

    gripEl.addEventListener('pointermove', (e) => {
      if (dragPointer !== e.pointerId) return;
      lastPos = positionAt(origLeft + e.clientX - startX, origTop + e.clientY - startY);
    });

    const finishDrag = (e) => {
      if (dragPointer === null || (e.type !== 'blur' && dragPointer !== e.pointerId)) return;
      dragPointer = null;
      if (lastPos) {
        preferred = lastPos;
        if (storageKey) {
          try { localStorage.setItem(storageKey, JSON.stringify(lastPos)); } catch (_) {}
        }
      }
      restoreSavedPos();
    };
    gripEl.addEventListener('pointerup', finishDrag);
    gripEl.addEventListener('pointercancel', finishDrag);
    gripEl.addEventListener('lostpointercapture', finishDrag);
    window.addEventListener('blur', finishDrag);

    gripEl.addEventListener('dblclick', () => {
      preferred = null;
      widgetEl.classList.remove('is-positioned');
      ['left', 'top', 'right', 'bottom', 'transform'].forEach((p) => widgetEl.style.removeProperty(p));
      if (storageKey) {
        try { localStorage.removeItem(storageKey); } catch (_) {}
      }
    });
  }

  // =========================================================================
  // 10C. LOCAL RECENT SEARCH HISTORY & PIXEZ AUTOCOMPLETE DROPDOWN
  // =========================================================================
  let acTimer = null;
  let acAbort = null;
  let acItems = [];
  let acActiveIndex = -1;

  function updateDepthOptionLabels() {
    const srcMeta = SOURCE_META[state.source] || SOURCE_META.pixiv;
    const ps = Number(srcMeta.pageSize || 60);
    const sel = $('pagesSelect');
    if (sel) {
      for (const opt of sel.options) {
        const n = parseInt(opt.value, 10);
        if (Number.isFinite(n) && n > 0) {
          opt.textContent = `${n}页 (~${(n * ps).toLocaleString()}作)`;
        }
      }
    }
    const lbl = $('pagesSelectLabel');
    if (lbl) {
      lbl.title = state.source === 'pixiv'
        ? `Pixiv 每页约 ${ps} 作（访客 HibiAPI 每批约 30 作；选择自定义「作」可按精确作品数停止）`
        : `${srcMeta.label} 每页约 ${ps} 件作品`;
    }
    const wrap = $('customDepthWrap');
    if (wrap && sel) {
      wrap.classList.toggle('hidden', sel.value !== 'CUSTOM');
    }
    const dateWrap = $('dateRangeDepthWrap');
    if (dateWrap && sel) {
      dateWrap.classList.toggle('hidden', sel.value !== 'DATE_RANGE');
    }
    const valInput = $('customDepthValue');
    const unitSel = $('customDepthUnit');
    const hint = $('customDepthHint');
    if (valInput && unitSel && hint) {
      const v = Math.max(1, parseInt(valInput.value, 10) || 1);
      if (unitSel.value === 'pages') {
        hint.textContent = `≈${(v * ps).toLocaleString()}作 (${ps}作/页)`;
      } else {
        hint.textContent = `≈${Math.max(1, Math.ceil(v / ps)).toLocaleString()}页 (${ps}作/页)`;
      }
    }
    syncCustomSelects();
  }

  function applySourceUI() {
    const srcMeta = SOURCE_META[state.source] || SOURCE_META.pixiv;
    const isPixiv = state.source === 'pixiv';
    if ($('tagSearchInput')) $('tagSearchInput').placeholder = srcMeta.placeholder;
    if ($('sModeSelectChip')) $('sModeSelectChip').classList.toggle('hidden', !isPixiv);
    if ($('typeSelectChip')) $('typeSelectChip').classList.toggle('hidden', !isPixiv);
    if ($('includePopularWrap')) $('includePopularWrap').classList.toggle('hidden', !isPixiv);
    if ($('sourceSelect') && $('sourceSelect').value !== state.source) {
      $('sourceSelect').value = state.source;
    }
    updateDepthOptionLabels();
  }

  function persistRecentSearches() {
    try {
      localStorage.setItem(RECENT_HISTORY_KEY, JSON.stringify(state.recentSearches));
    } catch (_) {}
  }

  function removeRecentSearch(idx) {
    if (idx < 0 || idx >= state.recentSearches.length) return;
    const removed = state.recentSearches[idx];
    state.recentSearches.splice(idx, 1);
    persistRecentSearches();
    renderRecentSearches();
    if (removed) showToast(`已删除最近搜索: ${removed.tag}`);
  }

  function renderRecentSearches() {
    const strip = $('recentHistoryStrip');
    const list = $('recentHistoryList');
    if (!strip || !list) return;
    if (!state.recentSearches.length) {
      strip.classList.add('hidden');
      list.innerHTML = '';
      return;
    }
    strip.classList.remove('hidden');
    list.innerHTML = state.recentSearches
      .map((item, idx) => {
        const tag = item.tag;
        const src = item.source || 'pixiv';
        const prefix = src !== 'pixiv' ? `[${(SOURCE_META[src] || {}).label || src}] ` : '';
        return `<span class="history-chip-wrap"><button class="tag-preset history-chip" data-history-idx="${idx}" type="button" title="搜索 ${escapeHtml(prefix + tag)}">${escapeHtml(prefix + tag)}</button><button class="history-chip__del" data-del-history-idx="${idx}" type="button" title="删除此条记录" aria-label="删除 ${escapeHtml(tag)}">×</button></span>`;
      })
      .join('');
    list.querySelectorAll('[data-history-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = state.recentSearches[parseInt(btn.dataset.historyIdx, 10)];
        if (!item) return;
        const targetSrc = SOURCE_META[item.source] ? item.source : 'pixiv';
        if (targetSrc !== state.source) {
          state.source = targetSrc;
          localStorage.setItem('pixez_source_v43', state.source);
          if ($('sourceSelect')) $('sourceSelect').value = state.source;
          applySourceUI();
        }
        $('tagSearchInput').value = item.tag;
        hideAutocomplete();
        showToast(`已填入历史标签 [${item.tag}]，请确认采集深度后点击「开始采样」`);
      });
    });
    list.querySelectorAll('[data-del-history-idx]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        removeRecentSearch(parseInt(btn.dataset.delHistoryIdx, 10));
      });
    });
  }

  function recordRecentSearch(tag, source = state.source || 'pixiv') {
    const clean = String(tag || '').trim();
    if (!clean) return;
    const src = SOURCE_META[source] ? source : 'pixiv';
    state.recentSearches = [
      { tag: clean, source: src },
      ...state.recentSearches.filter((x) => !(x.tag === clean && (x.source || 'pixiv') === src))
    ].slice(0, 12);
    persistRecentSearches();
    renderRecentSearches();
  }

  function clearRecentSearches() {
    state.recentSearches = [];
    try {
      localStorage.removeItem(RECENT_HISTORY_KEY);
    } catch (_) {}
    renderRecentSearches();
    showToast('已清空全部本地搜索历史');
  }

  function hideAutocomplete() {
    const dd = $('autocompleteDropdown');
    if (!acItems.length && acActiveIndex === -1 && (!dd || dd.classList.contains('hidden'))) return;
    if (dd) dd.classList.add('hidden');
    acItems = [];
    acActiveIndex = -1;
  }

  function formatAccessCount(val) {
    const n = Number(val || 0);
    if (!Number.isFinite(n) || n <= 0) return '';
    if (n >= 1e8) return `${(n / 1e8).toFixed(1)}亿`;
    if (n >= 1e4) return `${(n / 1e4).toFixed(1)}万`;
    return String(n);
  }

  function updateAutocompleteHighlight() {
    const dd = $('autocompleteDropdown');
    if (!dd) return;
    const rows = dd.querySelectorAll('.ac-item');
    rows.forEach((row, idx) => {
      const active = idx === acActiveIndex;
      row.classList.toggle('is-active', active);
      row.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) row.scrollIntoView({ block: 'nearest' });
    });
  }

  const acResultCache = new Map();

  function selectAutocompleteItem(tagName) {
    if (!tagName) return;
    $('tagSearchInput').value = tagName;
    hideAutocomplete();
  }

  function renderAutocomplete(candidates) {
    const dd = $('autocompleteDropdown');
    if (!dd) return;
    const list = (Array.isArray(candidates) ? candidates : [])
      .map((c) => ({
        tag_name: String(c.tag_name || c.name || '').trim(),
        tag_translation: String(c.tag_translation || c.translated_name || '').trim(),
        access_count: c.access_count || '',
        category: c.category || ''
      }))
      .filter((c) => c.tag_name)
      .slice(0, 10);

    if (!list.length) {
      hideAutocomplete();
      return;
    }

    acItems = list;
    acActiveIndex = -1;

    dd.innerHTML = list
      .map((c, idx) => {
        const transHtml =
          c.tag_translation && c.tag_translation.toLowerCase() !== c.tag_name.toLowerCase()
            ? `<span class="ac-item__trans">${escapeHtml(c.tag_translation)}</span>`
            : '';
        const catMeta = c.category && CATEGORY_META[c.category] ? CATEGORY_META[c.category] : null;
        const catHtml = catMeta ? `<span class="ac-item__cat ac-item__cat--${c.category}">${catMeta.short}</span>` : '';
        const metaStr = formatAccessCount(c.access_count);
        const metaHtml = metaStr ? `<span class="ac-item__meta">${escapeHtml(metaStr)}</span>` : '';
        return `
          <div class="ac-item" role="option" aria-selected="false" data-ac-idx="${idx}" data-ac="${escapeHtml(c.tag_name)}">
            <div class="ac-item__main">
              ${catHtml}
              <span class="ac-item__tag">${escapeHtml(c.tag_name)}</span>
              ${transHtml}
            </div>
            ${metaHtml}
          </div>
        `;
      })
      .join('');

    const inputBox = $('tagSearchInput')?.closest('.query-input-box');
    if (inputBox) positionPortalMenu(inputBox, dd, true);
    else dd.classList.remove('hidden');

    dd.querySelectorAll('.ac-item').forEach((item) => {
      item.addEventListener('mouseenter', () => {
        acActiveIndex = parseInt(item.dataset.acIdx, 10);
        updateAutocompleteHighlight();
      });
      item.addEventListener('mousedown', (e) => {
        e.preventDefault();
        selectAutocompleteItem(item.dataset.ac);
      });
    });
  }

  function triggerAutocomplete(rawVal) {
    clearTimeout(acTimer);
    if (acAbort) {
      acAbort.abort();
      acAbort = null;
    }
    const q = String(rawVal || '').trim();
    const isAscii = /^[\x00-\x7F]+$/.test(q);
    if (!q || (isAscii && q.length < 2) || /^https?:\/\//i.test(q) || q.startsWith('pixiv.net/')) {
      hideAutocomplete();
      return;
    }
    const srcNow = state.source || 'pixiv';
    const cacheKey = `${srcNow}::${q.toLowerCase()}`;
    if (acResultCache.has(cacheKey)) {
      renderAutocomplete(acResultCache.get(cacheKey));
      return;
    }
    acTimer = setTimeout(async () => {
      const ctrl = new AbortController();
      acAbort = ctrl;
      try {
        const headers = state.cookie ? { 'X-Pixiv-Cookie': state.cookie } : {};
        const src = state.source || 'pixiv';
        let list = [];
        // Prefer direct Chrome Userscript Pixiv official /rpc/cps.php (100% identical to original Pixiv Romaji/Kanji/ZH/EN autocomplete!)
        if (src === 'pixiv' && state.bridgeFetchAvailable && typeof window._pixezBridgeFetch === 'function') {
          try {
            const cps = await window._pixezBridgeFetch(
              `https://www.pixiv.net/rpc/cps.php?keyword=${encodeURIComponent(q)}&lang=zh`,
              { timeout: 5000 }
            );
            if (Array.isArray(cps?.json?.candidates) && cps.json.candidates.length > 0) {
              list = cps.json.candidates.map((c) => ({
                tag_name: c.tag_name || '',
                tag_translation: c.tag_translation || '',
                access_count: c.access_count || '',
                type: c.type || ''
              }));
            }
          } catch (_) {}
        }
        if (!list.length && API_BASE && (src === 'danbooru' || src === 'sankaku')) {
          list = await directBrowserAutocomplete(src, q).catch(() => []);
        }
        if (!list.length) {
          const r = await apiFetch(`/api/pixiv/autocomplete?source=${encodeURIComponent(src)}&q=${encodeURIComponent(q)}`, {
            headers,
            signal: ctrl.signal
          });
          if (r.ok) {
            const d = await r.json();
            list = d.candidates || d.tags || [];
          }
        }
        if ($('tagSearchInput')?.value.trim() !== q) return;
        if (list.length) {
          if (acResultCache.size > 120) acResultCache.clear();
          acResultCache.set(`${src}::${q.toLowerCase()}`, list);
        }
        renderAutocomplete(list);
      } catch (err) {
        if (err && err.name !== 'AbortError') hideAutocomplete();
      }
    }, 320);
  }

  function bindFxToggleImpl(id, key) {
    const el = $(id);
    if (!el) return;
    el.addEventListener('change', (e) => {
      const scrollRoot = $('callDisplayScroll');
      const prevScrollTop = scrollRoot ? scrollRoot.scrollTop : 0;
      const checked = Boolean(e.target.checked);
      currentFx()[key] = checked;
      if (state.theme === 'dark' && key === 'pixelFont') {
        state.nightPixelFonts[state.nightPhosphor] = checked;
      }
      persistVisualState();
      applyVisualSettings();
      if (scrollRoot && scrollRoot.scrollTop !== prevScrollTop) {
        scrollRoot.scrollTop = prevScrollTop;
      }
    });
  }

  function initEvents() {
    // Theme Switcher & Display Settings Window (call-theme-widget-v7 + call-fx-window-v7)
    document.querySelectorAll('#themeSwitcher [data-call-theme-option]').forEach((btn) => {
      btn.addEventListener('click', () => setTheme(btn.dataset.callThemeOption));
    });

    document.querySelectorAll('[data-phosphor-choice]').forEach((btn) => {
      btn.addEventListener('click', () => setPhosphor(btn.dataset.phosphorChoice));
    });

    document.querySelectorAll('[data-themebar-mode]').forEach((btn) => {
      btn.addEventListener('click', () => setThemeBarMode(btn.dataset.themebarMode));
    });

    const bindFxToggle = bindFxToggleImpl;
    bindFxToggle('toggleCurvatureCheck', 'curvature');
    bindFxToggle('toggleCrtFxCheck', 'scanlines');
    bindFxToggle('toggleNoiseFxCheck', 'noise');
    bindFxToggle('togglePixelFontCheck', 'pixelFont');
    bindFxToggle('toggleLofiFxCheck', 'registration');
    bindFxToggle('toggleGlassDamageCheck', 'glassDamage');

    if ($('resetThemeDefaultsBtn')) {
      $('resetThemeDefaultsBtn').addEventListener('click', resetCurrentThemeDefaults);
    }
    if ($('doneStyleConfigBtn')) {
      $('doneStyleConfigBtn').addEventListener('click', () => {
        $('styleConfigModal').classList.add('hidden');
        $('openStyleConfigBtn')?.setAttribute('aria-expanded', 'false');
      });
    }

    // In a narrow viewport keep the grip and settings accessible at both ends.
    const themeBar = $('themeSwitcher');
    const choices = themeBar?.querySelector('.call-theme-options-v7');
    if (choices) {
      themeBar.style.maxWidth = 'calc(100% - 12px)';
      choices.style.overflowX = 'auto';
      for (const button of choices.children) button.style.minWidth = '24px';
    }
    bindDraggableWidget(themeBar, $('themeWidgetGrip'), 'pixez_pos_theme_v40', () => state.themeBarMode === 'floating');
    bindDraggableWidget($('styleConfigModal'), $('fxWindowTitlebar'), 'pixez_pos_fx_v40', () => true);

    if ($('syncChromeBridgeNowBtn')) {
      $('syncChromeBridgeNowBtn').addEventListener('click', () => {
        state.bridgeAutoSyncBlocked = false;
        try { sessionStorage.removeItem('pixez_manual_logout_v4'); } catch (_) {}
        window.postMessage({ type: 'PIXEZ_REQUEST_CHROME_BRIDGE' }, '*');
        showToast(state.bridgeDetected ? '正在检测并同步当前浏览器 Pixiv 登录态...' : '未检测到 v4.1.1 油猴桥接脚本，请先点击左侧安装/更新');
      });
    }

    if ($('copyUserscriptSourceBtn')) {
      $('copyUserscriptSourceBtn').addEventListener('click', async () => {
        try {
          const resp = await fetch('./downloads/pixtag-companion.user.js?v=4.1.1', { cache: 'no-store' });
          const code = await resp.text();
          await navigator.clipboard.writeText(code);
          $('copyUserscriptSourceBtn').textContent = '已复制 v4.1.1 ✓';
          showToast('已一键复制油猴脚本 v4.1.1 完整代码至剪贴板');
          setTimeout(() => {
            $('copyUserscriptSourceBtn').textContent = '一键复制油猴脚本 v4.1.1';
          }, 2200);
        } catch (err) {
          showToast('复制失败，请点击右侧下载脚本');
        }
      });
    }

    // Custom Depth Selector (Pages / Exact Works Count + Live Per-Page Hint)
    try {
      const savedDepth = JSON.parse(localStorage.getItem('pixez_custom_depth_v413') || 'null');
      if (savedDepth && $('customDepthValue') && $('customDepthUnit')) {
        if (savedDepth.value > 0) $('customDepthValue').value = String(savedDepth.value);
        if (savedDepth.unit === 'pages' || savedDepth.unit === 'works') $('customDepthUnit').value = savedDepth.unit;
      }
    } catch (_) {}
    const persistCustomDepth = () => {
      try {
        localStorage.setItem('pixez_custom_depth_v413', JSON.stringify({
          value: parseInt($('customDepthValue')?.value || '2000', 10) || 2000,
          unit: $('customDepthUnit')?.value === 'pages' ? 'pages' : 'works'
        }));
      } catch (_) {}
      updateDepthOptionLabels();
    };
    $('pagesSelect')?.addEventListener('change', () => {
      updateDepthOptionLabels();
      if ($('pagesSelect').value === 'CUSTOM') $('customDepthValue')?.focus();
      if ($('pagesSelect').value === 'DATE_RANGE' && $('customStartDateInput') && !$('customStartDateInput').value && !$('customEndDateInput')?.value) {
        const now = new Date();
        const prev = new Date(now.getTime() - 90 * 86400000);
        $('customStartDateInput').value = prev.toISOString().slice(0, 10);
        if ($('customEndDateInput')) $('customEndDateInput').value = now.toISOString().slice(0, 10);
      }
    });
    $('customDepthValue')?.addEventListener('input', persistCustomDepth);
    $('customDepthUnit')?.addEventListener('change', persistCustomDepth);
    $('customDepthValue')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.target.blur();
      }
    });

    // Custom Date Range Depth Persistence & Quick Presets
    try {
      const savedRange = JSON.parse(localStorage.getItem('pixez_date_range_depth_v415') || 'null');
      if (savedRange) {
        if ($('customStartDateInput') && savedRange.start) $('customStartDateInput').value = savedRange.start;
        if ($('customEndDateInput') && savedRange.end) $('customEndDateInput').value = savedRange.end;
      }
    } catch (_) {}
    const persistDateRange = () => {
      try {
        localStorage.setItem('pixez_date_range_depth_v415', JSON.stringify({
          start: $('customStartDateInput')?.value || '',
          end: $('customEndDateInput')?.value || ''
        }));
      } catch (_) {}
    };
    const applyDatePresetDays = (days) => {
      const now = new Date();
      const from = new Date(now.getTime() - days * 86400000);
      if ($('customStartDateInput')) $('customStartDateInput').value = from.toISOString().slice(0, 10);
      if ($('customEndDateInput')) $('customEndDateInput').value = now.toISOString().slice(0, 10);
      persistDateRange();
    };
    $('customStartDateInput')?.addEventListener('change', persistDateRange);
    $('customEndDateInput')?.addEventListener('change', persistDateRange);
    $('datePreset30dBtn')?.addEventListener('click', () => applyDatePresetDays(30));
    $('datePreset1yBtn')?.addEventListener('click', () => applyDatePresetDays(365));

    // Subsystem View Tabs (Automatically suspends CRT grid/distortion ONLY in Artwork Gallery!)
    document.querySelectorAll('.subsystem-tabs .sub-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.subsystem-tabs .sub-tab').forEach((b) => b.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.viewTarget;
        ['cooccurrenceView', 'artworksView', 'networkView'].forEach((id) => {
          $(id).classList.toggle('hidden', id !== target);
        });
        document.documentElement.dataset.activeView = target === 'artworksView' ? 'gallery' : (target === 'networkView' ? 'network' : 'table');
        if (target === 'artworksView') renderGallery();
        if (target === 'networkView') renderNetworkGraph();
        if (opticalScrollUpdater) requestAnimationFrame(opticalScrollUpdater);
      });
    });

    // Category Scope Tabs
    document.querySelectorAll('#categoryScopeTabs .cat-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#categoryScopeTabs .cat-tab').forEach((b) => b.classList.remove('active'));
        tab.classList.add('active');
        state.activeCategoryScope = tab.dataset.catScope;
        recomputeAndRender();
      });
    });

    // Query Console & Multi-Site Source Switcher
    if ($('sourceSelect')) {
      $('sourceSelect').value = state.source;
      $('sourceSelect').addEventListener('change', (e) => {
        const nextSrc = e.target.value;
        state.source = SOURCE_META[nextSrc] ? nextSrc : 'pixiv';
        localStorage.setItem('pixez_source_v43', state.source);
        applySourceUI();
        hideAutocomplete();
        hidePreflightBanner();
        showToast(`已切换数据源: ${(SOURCE_META[state.source] || SOURCE_META.pixiv).label}`);
      });
    }

    // Pre-flight Confirmation Actions
    const runPendingPreflight = (overridePages = null) => {
      const p = state.pendingPreflight;
      if (!p) return;
      if (overridePages && $('pagesSelect')) {
        $('pagesSelect').value = overridePages;
        syncCustomSelects();
      }
      state.pendingPreflight = null;
      executeAnalysis(p.tag, {
        source: p.source,
        overridePages: overridePages || 'ALL',
        skipConfirm: true,
        preflightInfo: p.preflightInfo
      });
    };
    $('preflightConfirmAllBtn')?.addEventListener('click', () => runPendingPreflight('ALL'));
    $('preflightCap25Btn')?.addEventListener('click', () => runPendingPreflight('25'));
    $('preflightCap50Btn')?.addEventListener('click', () => runPendingPreflight('50'));
    $('preflightCap100Btn')?.addEventListener('click', () => runPendingPreflight('100'));
    $('preflightCancelBtn')?.addEventListener('click', hidePreflightBanner);
    $('preflightResumeBtn')?.addEventListener('click', async () => {
      const ic = state.interruptedCrawl;
      if (!ic) return;
      let rec = ic.record;
      try {
        const dbRec = await PulseCacheDB.get(ic.cacheKey);
        if (dbRec && Array.isArray(dbRec.artworks) && dbRec.artworks.length >= (rec?.artworks?.length || 0)) {
          rec = dbRec;
        }
      } catch (_) {}
      hidePreflightBanner();
      const curDepth = $('pagesSelect')?.value || 'ALL';
      const resumeDepth = (curDepth === 'ALL' || curDepth === 'CUSTOM' || curDepth === 'DATE_RANGE') ? curDepth : 'ALL';
      if (resumeDepth === 'ALL' && $('pagesSelect')) {
        $('pagesSelect').value = 'ALL';
        syncCustomSelects();
      }
      executeAnalysis(ic.tag, {
        source: ic.source,
        resumeFromCache: rec,
        overridePages: resumeDepth,
        skipConfirm: true
      });
    });
    $('preflightClearRestartBtn')?.addEventListener('click', async () => {
      const ic = state.interruptedCrawl;
      if (!ic) return;
      state.interruptedCrawl = null;
      state.rawDataset = null;
      try { await PulseCacheDB.remove(ic.cacheKey); refreshCacheBadge(); } catch (_) {}
      hidePreflightBanner();
      showToast(`已清空 [${ic.tag}] 中断样本，开始重新采集...`);
      executeAnalysis(ic.tag, {
        source: ic.source,
        freshRestart: true,
        skipConfirm: true
      });
    });

    // Smart Cache-Hit Banner Actions (direct reuse / merge resume / force refresh)
    $('preflightUseCacheBtn')?.addEventListener('click', () => {
      const hit = state.pendingCacheHit;
      if (!hit || !hit.record) return;
      const rec = hit.record;
      const loadedCount = (rec.artworks || []).length;
      const totalP = Number(hit.preflightInfo?.totalPosts || rec.pixivTotal || 0);
      const cachedTot = Number(rec.pixivTotal || 0);
      const deltaNew = totalP > 0 && cachedTot > 0 ? Math.max(0, totalP - cachedTot) : 0;
      const missingAllow = Math.max(120, Math.round(totalP * 0.05));
      const isIncomplete = Boolean(totalP > 0 && loadedCount < totalP - missingAllow);
      const missingCnt = Math.max(0, totalP - loadedCount);
      resetDatasetView();
      state.rawDataset = {
        ...rec,
        pixivTotal: totalP,
        totalBreakdown: hit.preflightInfo?.totalBreakdown || rec.totalBreakdown || null
      };
      if (rec.danbooruMap) Object.assign(state.danbooruCache, rec.danbooruMap);
      if ($('engineSourceIndicator')) {
        $('engineSourceIndicator').textContent = isIncomplete
          ? `LOCAL-CACHE · 未采全 (${loadedCount.toLocaleString()}/${totalP.toLocaleString()}作)`
          : `LOCAL-CACHE · 复用 (${loadedCount.toLocaleString()}作)`;
        $('engineSourceIndicator').classList.remove('hidden');
      }
      recomputeAndRender();
      if (isIncomplete) {
        showPreflightBanner(
          `已先载入 [${rec.primaryTag || hit.tag}] 本地缓存（${loadedCount.toLocaleString()} / ${totalP.toLocaleString()} 作，尚缺约 ${missingCnt.toLocaleString()} 作未采全）—— 点击右侧「继续补采余下 ${missingCnt.toLocaleString()} 作」即可直接续采补齐：`,
          false,
          false,
          {
            primaryAction: 'resume',
            showUse: false,
            showResume: true,
            resumeLabel: `继续补采余下 ${missingCnt.toLocaleString()} 作`,
            forceLabel: '清空从零重采'
          }
        );
        showToast(`已载入未完成缓存 (${loadedCount.toLocaleString()}/${totalP.toLocaleString()} 作)，可随时点击横幅「继续补采」`, 4000);
      } else {
        showPreflightBanner(
          deltaNew > 0
            ? `已复用 [${rec.primaryTag || hit.tag}] 本地缓存（${loadedCount.toLocaleString()} 作，全站另有 +${deltaNew.toLocaleString()} 件新作可随时增量续采）。`
            : `已直接复用 [${rec.primaryTag || hit.tag}] 本地缓存（${loadedCount.toLocaleString()} 作，0 流量秒开）。`,
          false,
          false,
          {
            primaryAction: deltaNew > 0 ? 'resume' : 'use',
            showUse: false,
            showResume: deltaNew > 0,
            resumeLabel: `增量续采 (+${deltaNew.toLocaleString()}作)`,
            forceLabel: '强制重新抓取'
          }
        );
        showToast(`已直接复用本地缓存 (${loadedCount.toLocaleString()} 作)`);
      }
    });
    $('preflightCacheResumeBtn')?.addEventListener('click', () => {
      const hit = state.pendingCacheHit;
      if (!hit || !hit.record) return;
      hidePreflightBanner();
      executeAnalysis(hit.tag, {
        source: hit.source,
        overridePages: hit.overridePages || 'ALL',
        resumeFromCache: hit.record,
        preflightInfo: hit.preflightInfo,
        skipConfirm: true
      });
    });
    $('preflightForceRefreshBtn')?.addEventListener('click', () => {
      const hit = state.pendingCacheHit;
      if (!hit) return;
      hidePreflightBanner();
      executeAnalysis(hit.tag, {
        source: hit.source,
        overridePages: hit.overridePages,
        preflightInfo: hit.preflightInfo,
        freshRestart: !hit.isSubsetSlice,
        isSubsetSliceRefresh: Boolean(hit.isSubsetSlice),
        ignoreCacheReuse: true,
        skipConfirm: true
      });
    });

    // Tag Inspector Sort, Type Filter & Load More
    $('modalArtworksSortSelect')?.addEventListener('change', () => {
      state.inspectorLimit = 36;
      renderInspectorArtworks();
    });
    $('modalArtworksTypeSelect')?.addEventListener('change', () => {
      state.inspectorLimit = 36;
      renderInspectorArtworks();
    });
    $('modalArtworksLoadMoreBtn')?.addEventListener('click', () => {
      state.inspectorLimit += 48;
      renderInspectorArtworks();
    });

    // Optional Rule34 Credentials
    if ($('r34ApiKeyInput')) $('r34ApiKeyInput').value = state.r34Key;
    if ($('r34UserIdInput')) $('r34UserIdInput').value = state.r34Uid;
    $('saveR34CredsBtn')?.addEventListener('click', () => {
      state.r34Key = ($('r34ApiKeyInput')?.value || '').trim();
      state.r34Uid = ($('r34UserIdInput')?.value || '').trim();
      localStorage.setItem('pixez_r34_key', state.r34Key);
      localStorage.setItem('pixez_r34_uid', state.r34Uid);
      showToast(state.r34Key && state.r34Uid ? '已保存 Rule34 API 凭据' : '已清空 Rule34 API 凭据');
    });

    $('analyzeBtn').addEventListener('click', () => executeAnalysis());
    $('stopStreamBtn').addEventListener('click', () => {
      if (state.activeStreamAbort) state.activeStreamAbort.abort();
    });
    $('tagSearchInput').addEventListener('keydown', (e) => {
      const dd = $('autocompleteDropdown');
      const isOpen = dd && !dd.classList.contains('hidden') && acItems.length > 0;
      if (e.key === 'ArrowDown' && isOpen) {
        e.preventDefault();
        acActiveIndex = (acActiveIndex + 1) % acItems.length;
        updateAutocompleteHighlight();
        return;
      }
      if (e.key === 'ArrowUp' && isOpen) {
        e.preventDefault();
        acActiveIndex = (acActiveIndex - 1 + acItems.length) % acItems.length;
        updateAutocompleteHighlight();
        return;
      }
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        hideAutocomplete();
        return;
      }
      if (e.key === 'Enter') {
        if (e.isComposing || e.keyCode === 229) return;
        e.preventDefault();
        e.stopPropagation();
        if (isOpen && acActiveIndex >= 0 && acItems[acActiveIndex]) {
          selectAutocompleteItem(acItems[acActiveIndex].tag_name);
        } else {
          hideAutocomplete();
          $('tagSearchInput')?.blur();
        }
      }
    });
    $('tagSearchInput').addEventListener('input', () => {
      triggerAutocomplete($('tagSearchInput').value);
    });
    $('clearInputBtn').addEventListener('click', () => {
      $('tagSearchInput').value = '';
      hideAutocomplete();
      $('tagSearchInput').focus();
    });
    if ($('clearHistoryBtn')) {
      $('clearHistoryBtn').addEventListener('click', clearRecentSearches);
    }

    document.addEventListener('click', (e) => {
      const dd = $('autocompleteDropdown');
      const inputBox = $('tagSearchInput')?.closest('.query-input-box');
      if (dd && !dd.classList.contains('hidden')) {
        if (!dd.contains(e.target) && (!inputBox || !inputBox.contains(e.target))) {
          hideAutocomplete();
        }
      }
    });
    $('callDisplayScroll')?.addEventListener('scroll', () => hideAutocomplete(), { passive: true });
    window.addEventListener('resize', () => hideAutocomplete(), { passive: true });

    // Filter Checkboxes & Controls (including R-18 Crawl / R-18 Works / R-18 Tags switches!)
    if ($('crawlOnlyR18Check') && $('modeSelect')) {
      $('crawlOnlyR18Check').checked = $('modeSelect').value === 'r18';
      $('crawlOnlyR18Check').addEventListener('change', (e) => {
        const wantR18 = Boolean(e.target.checked);
        $('modeSelect').value = wantR18 ? 'r18' : ($('modeSelect').value === 'r18' ? 'all' : $('modeSelect').value);
        if (wantR18 && $('excludeR18WorksCheck')) {
          $('excludeR18WorksCheck').checked = false;
        }
        syncCustomSelects();
        hidePreflightBanner();
        if (wantR18) {
          showToast(
            state.rawDataset
              ? '已开启「仅采R-18」：点击「开始采样」将只抓 R-18 作品（若想直接筛选当前已采样本，请勾选「仅看R-18作品」）'
              : '已开启「仅采R-18」（范围已同步设为「仅R-18」），点击「开始采样」将只采集 R-18 作品',
            3800
          );
        } else {
          showToast('已恢复「全部年龄」采样范围');
        }
      });
      $('modeSelect').addEventListener('change', () => {
        const isR18Mode = $('modeSelect').value === 'r18';
        $('crawlOnlyR18Check').checked = isR18Mode;
        if (isR18Mode && $('excludeR18WorksCheck')) {
          $('excludeR18WorksCheck').checked = false;
          if (state.rawDataset) recomputeAndRender();
        }
        hidePreflightBanner();
      });
    }
    $('toggleMoreFiltersBtn')?.addEventListener('click', () => {
      const row = $('moreFiltersRow');
      const btn = $('toggleMoreFiltersBtn');
      if (!row || !btn) return;
      const isHidden = row.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
      btn.textContent = isHidden ? '更多设置 ▼' : '收起设置 ▲';
    });
    $('onlyR18WorksCheck')?.addEventListener('change', (e) => {
      if (e.target.checked) {
        if ($('excludeR18WorksCheck')) $('excludeR18WorksCheck').checked = false;
        if ($('onlyR18GWorksCheck')) $('onlyR18GWorksCheck').checked = false;
      }
      recomputeAndRender();
    });
    $('excludeR18WorksCheck')?.addEventListener('change', (e) => {
      if (e.target.checked) {
        if ($('onlyR18WorksCheck')) $('onlyR18WorksCheck').checked = false;
        if ($('onlyR18GWorksCheck')) $('onlyR18GWorksCheck').checked = false;
      }
      recomputeAndRender();
    });
    $('splitR18GCheck')?.addEventListener('change', () => {
      recomputeAndRender();
    });
    $('excludeR18GCheck')?.addEventListener('change', (e) => {
      if (e.target.checked) {
        if ($('onlyR18GWorksCheck')) $('onlyR18GWorksCheck').checked = false;
        if ($('onlyR18GTagsCheck')) $('onlyR18GTagsCheck').checked = false;
      }
      recomputeAndRender();
    });
    $('onlyR18GWorksCheck')?.addEventListener('change', (e) => {
      if (e.target.checked) {
        if ($('excludeR18WorksCheck')) $('excludeR18WorksCheck').checked = false;
        if ($('excludeR18GCheck')) $('excludeR18GCheck').checked = false;
        if ($('onlyR18WorksCheck')) $('onlyR18WorksCheck').checked = false;
      }
      recomputeAndRender();
    });
    $('onlyR18GTagsCheck')?.addEventListener('change', (e) => {
      if (e.target.checked) {
        if ($('excludeR18GCheck')) $('excludeR18GCheck').checked = false;
        if ($('onlyR18TagsCheck')) $('onlyR18TagsCheck').checked = false;
      }
      recomputeAndRender();
    });
    $('onlyR18TagsCheck')?.addEventListener('change', (e) => {
      if (e.target.checked && $('onlyR18GTagsCheck')) {
        $('onlyR18GTagsCheck').checked = false;
      }
      recomputeAndRender();
    });
    ['hideBookmarkTagCheck', 'excludeAiWorksCheck', 'hideAiTagCheck', 'hideR18TagCheck', 'hideMetaTagCheck', 'minCountInput', 'tableSortSelect', 'viewStartDateInput', 'viewEndDateInput'].forEach((id) => {
      if ($(id)) $(id).addEventListener('change', recomputeAndRender);
    });
    $('clearViewDateBtn')?.addEventListener('click', () => {
      if ($('viewStartDateInput')) $('viewStartDateInput').value = '';
      if ($('viewEndDateInput')) $('viewEndDateInput').value = '';
      recomputeAndRender();
      showToast('已清除结果时间切片，恢复显示全部已采样本');
    });
    $('tableFilterInput').addEventListener('input', () => renderTable(state.computedCoTags));
    $('clearAllSubFiltersBtn').addEventListener('click', () => {
      state.lockedSubTags.clear();
      showToast('已清空全部必含筛选');
      recomputeAndRender();
    });

    // Gallery Controls
    $('galleryTagFilterInput').addEventListener('input', () => renderGallery(true));
    $('galleryTypeFilterSelect').addEventListener('change', () => renderGallery(true));
    $('gallerySortSelect').addEventListener('change', () => renderGallery(true));
    $('galleryPageSizeSelect')?.addEventListener('change', () => renderGallery(true));

    // Copy & Export
    $('copyTopTagsBtn').addEventListener('click', () => {
      const top15 = state.computedCoTags.slice(0, 15).map((r) => r.tag).join(' ');
      navigator.clipboard.writeText(top15);
      showToast('已复制前 15 名共现标签');
    });

    $('exportCsvBtn').addEventListener('click', () => {
      if (!state.computedCoTags.length) return;
      const lines = ['Rank,Tag,Translation,Danbooru,Category,Count,Percentage,UniqueArtists'];
      state.computedCoTags.forEach((r, i) => {
        lines.push(`${i + 1},"${r.tag.replace(/"/g, '""')}","${(r.translation || '').replace(/"/g, '""')}","${r.danbooruTag || ''}",${r.category},${r.count},${r.percentage}%,${r.uniqueArtists}`);
      });
      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `pixez_cooccurrence_${state.rawDataset?.primaryTag || 'tags'}.csv`;
      a.click();
    });

    $('exportJsonBtn').addEventListener('click', () => {
      if (!state.computedCoTags.length) return;
      const blob = new Blob([JSON.stringify(state.computedCoTags, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `pixez_cooccurrence_${state.rawDataset?.primaryTag || 'tags'}.json`;
      a.click();
    });

    // Viewer Page Controls
    $('viewerPrevPageBtn').addEventListener('click', () => {
      if (!state.viewer.illust) return;
      const total = (state.viewer.illust.pages || []).length || 1;
      state.viewer.pageIndex = (state.viewer.pageIndex - 1 + total) % total;
      updateViewerPage();
    });
    $('viewerNextPageBtn').addEventListener('click', () => {
      if (!state.viewer.illust) return;
      const total = (state.viewer.illust.pages || []).length || 1;
      state.viewer.pageIndex = (state.viewer.pageIndex + 1) % total;
      updateViewerPage();
    });
    window.addEventListener('keydown', (e) => {
      const m = $('illustViewerModal');
      if (!m || m.classList.contains('hidden')) return;
      if (e.key === 'Escape') return endViewerSession();
      if (!state.viewer.illust || $('viewerPrevPageBtn').disabled) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      const total = (state.viewer.illust.pages || []).length || 1;
      if (total > 1 && e.key === 'ArrowLeft') {
        e.preventDefault();
        state.viewer.pageIndex = (state.viewer.pageIndex - 1 + total) % total;
        updateViewerPage();
      } else if (total > 1 && e.key === 'ArrowRight') {
        e.preventDefault();
        state.viewer.pageIndex = (state.viewer.pageIndex + 1) % total;
        updateViewerPage();
      }
    });
    $('viewerQualityToggleBtn').addEventListener('click', () => {
      state.viewer.useOriginal = !state.viewer.useOriginal;
      updateViewerPage();
    });
    $('viewerDownloadCurrentBtn')?.addEventListener('click', (e) => {
      triggerSafeMediaDownload($('viewerDownloadCurrentBtn'), e);
    });
    $('viewerDownloadUgoiraZipBtn')?.addEventListener('click', (e) => {
      triggerSafeMediaDownload($('viewerDownloadUgoiraZipBtn'), e);
    });
    $('viewerDownloadUgoiraGifBtn')?.addEventListener('click', async () => {
      const btn = $('viewerDownloadUgoiraGifBtn');
      const session = viewerSession;
      const frames = state.viewer.ugoiraFrames;
      const illId = state.viewer.ugoiraIllustId || state.viewer.illust?.id || 'ugoira';
      if (!Array.isArray(frames) || !frames.length) {
        showToast('动图帧尚未解压完成，请稍候重试');
        return;
      }
      if (btn.disabled) return;
      const origText = btn.textContent;
      btn.disabled = true;
      btn.textContent = `正在合成 GIF (0/${frames.length})...`;
      try {
        const gifBlob = await synthesizeUgoiraGifBlob(frames, (done, total) => {
          if (session === viewerSession) btn.textContent = `正在合成 GIF (${done}/${total})...`;
        });
        const filename = `pixiv_ugoira_${illId}.gif`;
        const objUrl = URL.createObjectURL(gifBlob);
        const a = document.createElement('a');
        a.href = objUrl;
        a.download = filename;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(objUrl), 25000);
        showToast(`动图 GIF 合成完毕 (${(gifBlob.size / 1024 / 1024).toFixed(2)} MB): ${filename}`);
      } catch (err) {
        showToast(`GIF 合成失败: ${err.message || '未知错误'}`);
      } finally {
        if (session === viewerSession) {
          btn.disabled = false;
          btn.textContent = origText;
        }
      }
    });
    $('viewerSauceNaoBtn').addEventListener('click', () => {
      const ill = state.viewer.illust;
      if (!ill) return;
      const u = ill.regularUrl || ill.thumbUrl;
      if (u) window.open(`https://saucenao.com/search.php?url=${encodeURIComponent(u)}`, '_blank');
    });
    $('viewerMoreCommentsBtn')?.addEventListener('click', () => {
      const cm = state.viewer.comments;
      if (cm && cm.illustId && cm.hasNext && !cm.loading) {
        loadIllustComments(cm.illustId, cm.source || 'pixiv', true);
      }
    });

    // Topology Graph Events (rAF-coalesced for smooth 60 FPS interaction on 50k+ works!)
    $('graphNodeLimitRange').addEventListener('input', () => {
      $('graphNodeLimitVal').textContent = $('graphNodeLimitRange').value;
      scheduleNetworkRender();
    });
    ['graphShowAvatarCheck', 'graphShowJpCheck', 'graphShowBooruCheck', 'graphShowZhCheck'].forEach((id) => {
      if ($(id)) $(id).addEventListener('change', () => scheduleNetworkRender());
    });
    if ($('applyCanvasSizeBtn')) {
      $('applyCanvasSizeBtn').addEventListener('click', () => {
        const wVal = Math.max(30, parseInt($('canvasWidthInput').value, 10) || 100);
        const wUnit = $('canvasWidthUnitSelect').value || '%';
        const hVal = Math.max(240, parseInt($('canvasHeightInput').value, 10) || 520);
        const frame = $('networkCanvasFrame');
        frame.style.width = wUnit === '%' ? `${Math.min(100, wVal)}%` : `${wVal}px`;
        frame.style.height = `${hVal}px`;
        scheduleNetworkRender();
        showToast(`已调整拓扑画布尺寸: ${wVal}${wUnit} × ${hVal}px`);
      });
    }
    if ($('saveGraphImageBtn')) {
      $('saveGraphImageBtn').addEventListener('click', exportNetworkGraphPng);
    }
    $('resetGraphZoomBtn').addEventListener('click', () => {
      state.graph.zoom = 1;
      state.graph.panX = 0;
      state.graph.panY = 0;
      scheduleNetworkRender();
    });
    window.addEventListener('resize', () => {
      if (!$('networkView').classList.contains('hidden')) scheduleNetworkRender();
    });

    const netCanvas = $('networkCanvas');
    netCanvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.9;
      state.graph.zoom = Math.max(0.45, Math.min(2.8, state.graph.zoom * factor));
      scheduleNetworkRender();
    }, { passive: false });
    netCanvas.addEventListener('mousedown', (e) => {
      const rect = netCanvas.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) * (netCanvas.width / rect.width) - state.graph.panX) / state.graph.zoom;
      const my = ((e.clientY - rect.top) * (netCanvas.height / rect.height) - state.graph.panY) / state.graph.zoom;
      const hit = state.graph.nodes.find((n) => Math.hypot(n.x - mx, n.y - my) <= n.r + 5);
      const hud = $('nodeDetailContent');
      if (hit) {
        if (!hit.isCenter && hud) {
          hud.classList.remove('hidden');
          hud.innerHTML = `
            <strong>#${escapeHtml(hit.label)}</strong>
            ${hit.translation ? `<span>(${escapeHtml(hit.translation)})</span>` : ''}
            <span>共现: <strong>${hit.count}次 (${hit.percentage}%)</strong></span>
            <button class="t-btn t-btn--sm t-btn--primary" id="graphLockNodeBtn" type="button">+必含</button>
            <button class="t-btn t-btn--sm" id="graphInspectNodeBtn" type="button">看图</button>
          `;
          $('graphLockNodeBtn').addEventListener('click', () => {
            state.lockedSubTags.add(hit.label);
            recomputeAndRender();
          });
          $('graphInspectNodeBtn').addEventListener('click', () => openInspectorModal(hit.label));
        }
      } else {
        if (hud) hud.classList.add('hidden');
        state.graph.isPanning = true;
        state.graph.startX = e.clientX - state.graph.panX;
        state.graph.startY = e.clientY - state.graph.panY;
      }
    });
    window.addEventListener('mousemove', (e) => {
      if (!state.graph.isPanning) return;
      state.graph.panX = e.clientX - state.graph.startX;
      state.graph.panY = e.clientY - state.graph.startY;
      scheduleNetworkRender();
    });
    window.addEventListener('mouseup', () => {
      state.graph.isPanning = false;
    });

    // Modals Open/Close Bindings
    const modalPairs = [
      ['openAboutLinksBtn', 'closeAboutLinksBtn', 'aboutLinksModal'],
      ['openStyleConfigBtn', 'closeStyleConfigBtn', 'styleConfigModal'],
      ['openHelpGuideBtn', 'closeHelpGuideBtn', 'helpGuideModal'],
      ['openRulesModalBtn', 'closeRulesModalBtn', 'rulesModal'],
      ['openAuthModalBtn', 'closeAuthModalBtn', 'authModal'],
      ['openReverseModalBtn', 'closeReverseModalBtn', 'reverseModal'],
      ['openBasketBtn', 'closeBasketModalBtn', 'basketModal'],
      ['openCacheModalBtn', 'closeCacheModalBtn', 'cacheModal'],
      ['openClientDownloadBtn', 'closeClientDownloadBtn', 'clientDownloadModal'],
      [null, 'closeModalBtn', 'inspectModal'],
      [null, 'closeIllustViewerBtn', 'illustViewerModal']
    ];

    if ($('minimizeAboutLinksBtn')) {
      $('minimizeAboutLinksBtn').addEventListener('click', () => {
        const body = $('aboutLinksBody');
        const isHidden = body.classList.toggle('hidden');
        $('minimizeAboutLinksBtn').textContent = isHidden ? '□' : '−';
      });
    }

    for (const [openId, closeId, modalId] of modalPairs) {
      const m = $(modalId);
      if (openId && $(openId)) {
        $(openId).addEventListener('click', () => {
          if (modalId === 'styleConfigModal') {
            const isHidden = m.classList.toggle('hidden');
            if (!isHidden) restoreFloatingPosition.get(m)?.();
            $(openId).setAttribute('aria-expanded', isHidden ? 'false' : 'true');
            return;
          }
          if (modalId === 'basketModal') renderBasketModal();
          if (modalId === 'cacheModal') renderCacheModal();
          if (modalId === 'rulesModal') populateRulesModal();
          m.classList.remove('hidden');
        });
      }
      if (closeId && $(closeId)) {
        $(closeId).addEventListener('click', () => {
          if (modalId === 'illustViewerModal') return endViewerSession();
          if (modalId === 'styleConfigModal') $('openStyleConfigBtn')?.setAttribute('aria-expanded', 'false');
          m.classList.add('hidden');
        });
      }
      if (m) {
        m.addEventListener('click', (e) => {
          if (e.target === m) {
            if (modalId === 'illustViewerModal') return endViewerSession();
            m.classList.add('hidden');
          }
        });
      }
    }

    // Custom Category Rules Save/Reset + Local Correction History + Plan A Community Suggest / Publish
    function setCurationStatus(htmlText, isError = false) {
      const el = $('curationStatusLine');
      if (!el) return;
      el.innerHTML = htmlText;
      el.style.borderColor = isError ? 'var(--t-danger, #c43e3e)' : 'var(--t-accent)';
      el.classList.remove('hidden');
    }

    function collectLocalCorrectionItems({ onlyPending = true, forSuggestion = false } = {}) {
      const note = ($('curationNoteInput')?.value || '').trim();
      const map = new Map();
      for (const e of Object.values(state.categoryCorrectionLog || {})) {
        if (e && e.tag && e.to) {
          if (onlyPending && getCommunityOverrideCat(e.tag) === e.to) continue;
          if (forSuggestion && state.submittedSuggestions?.[e.tag] === e.to) continue;
          map.set(e.tag, {
            tag: e.tag,
            from: e.from || classifyTagClient(e.tag, '', null, true),
            to: e.to,
            note: note || e.note || ''
          });
        }
      }
      for (const cat of CATEGORY_CYCLE) {
        for (const t of state.userCategoryLists[cat] || []) {
          if (t && !map.has(t)) {
            if (onlyPending && getCommunityOverrideCat(t) === cat) continue;
            if (forSuggestion && state.submittedSuggestions?.[t] === cat) continue;
            map.set(t, {
              tag: t,
              from: classifyTagClient(t, '', null, true),
              to: cat,
              note
            });
          }
        }
      }
      return Array.from(map.values());
    }

    function populateRulesModal() {
      reconcileEffectiveCorrections();
      $('ruleCharTextarea').value = (state.userCategoryLists.character || []).join(', ');
      $('ruleAttrTextarea').value = (state.userCategoryLists.attribute_xp || []).join(', ');
      $('ruleIpTextarea').value = (state.userCategoryLists.series_ip || []).join(', ');
      $('ruleMetaTextarea').value = (state.userCategoryLists.meta_general || []).join(', ');
      renderCorrectionLogList();
      $('curationStatusLine')?.classList.add('hidden');
    }

    $('syncCommunityOverridesBtn')?.addEventListener('click', () => syncCommunityTagOverrides(true));

    $('exportCorrectionsBtn')?.addEventListener('click', () => {
      const items = collectLocalCorrectionItems({ onlyPending: true, forSuggestion: false });
      if (!items.length) {
        showToast('暂无待导出的新增纠错记录（已生效词条已归入全站词表）');
        return;
      }
      const doc = {
        schema: 'madeinmagius-tag-overrides/v1',
        exportedAt: new Date().toISOString(),
        items
      };
      const blob = new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pixez-tag-corrections-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`已导出 ${items.length} 条本地纠错记录 JSON`);
    });

    $('importCorrectionsBtn')?.addEventListener('click', () => $('importCorrectionsFile')?.click());
    $('importCorrectionsFile')?.addEventListener('change', async (ev) => {
      const file = ev.target?.files?.[0];
      ev.target.value = '';
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const list = Array.isArray(parsed?.items)
          ? parsed.items
          : (parsed?.overrides && typeof parsed.overrides === 'object'
              ? Object.entries(parsed.overrides).map(([tag, v]) => ({
                  tag,
                  from: typeof v === 'object' ? (v.from || '') : '',
                  to: typeof v === 'string' ? v : v?.to
                }))
              : []);
        let imported = 0;
        let skippedEffective = 0;
        const now = new Date().toISOString();
        for (const it of list) {
          const tag = String(it?.tag || '').trim();
          const to = String(it?.to || '').trim();
          if (!tag || !CATEGORY_META[to]) continue;
          if (getCommunityOverrideCat(tag) === to) {
            skippedEffective++;
            continue;
          }
          const from = String(it?.from || '').trim() || classifyTagClient(tag, '', null, true);
          state.userCategoryOverrides[tag] = to;
          state.categoryCorrectionLog[tag] = { tag, from, to, updatedAt: now };
          imported++;
        }
        if (imported > 0 || skippedEffective > 0) {
          persistCategoryCorrections();
          renderCorrectionLogList();
          recomputeAndRender();
          const skipNote = skippedEffective > 0 ? `（跳过全站已生效 ${skippedEffective} 条）` : '';
          showToast(`已导入 ${imported} 条新增分类纠错记录${skipNote}`);
        } else {
          showToast('未在 JSON 文件中找到有效的纠错条目');
        }
      } catch (err) {
        showToast(`导入失败: ${err.message}`);
      }
    });

    $('submitCommunitySuggestBtn')?.addEventListener('click', async () => {
      reconcileEffectiveCorrections();
      const allPending = collectLocalCorrectionItems({ onlyPending: true, forSuggestion: false });
      const items = collectLocalCorrectionItems({ onlyPending: true, forSuggestion: true });
      if (!items.length) {
        const msg = allPending.length > 0
          ? `当前 ${allPending.length} 条纠错已提交过待审建议，无需重复提交（待站长合入后自动生效）`
          : (Object.keys(state.communityTagOverrides || {}).length > 0
              ? '当前没有新的待提交项（此前纠错均已在全站公共词表中生效）'
              : '请先在排行表中点击分类徽标纠错至少 1 个标签');
        setCurationStatus(escapeHtml(msg));
        showToast(msg, 3400);
        return;
      }
      const btn = $('submitCommunitySuggestBtn');
      if (btn) btn.disabled = true;
      setCurationStatus(`正在增量提交 ${items.length} 条新增待审纠错建议...`);
      try {
        const r = await fetch(getTagOverridesEndpoint(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'suggest',
            items,
            comment: ($('curationNoteInput')?.value || '').trim()
          })
        });
        const d = await r.json().catch(() => ({ error: true, message: `HTTP ${r.status}` }));
        if (!r.ok || d.error) {
          setCurationStatus(escapeHtml(d.message || '提交失败'), true);
        } else {
          if (d.overrides && typeof d.overrides === 'object') {
            state.communityTagOverrides = d.overrides;
            try { localStorage.setItem('pixez_community_tag_overrides_v1', JSON.stringify(d.overrides)); } catch (_) {}
          }
          for (const it of items) state.submittedSuggestions[it.tag] = it.to;
          persistSubmittedSuggestions();
          reconcileEffectiveCorrections();
          renderCorrectionLogList();
          if (d.mode === 'issue_created' && d.issueUrl) {
            setCurationStatus(
              `${escapeHtml(d.message)} <a href="${escapeHtml(d.issueUrl)}" target="_blank" rel="noopener">查看待审单 #${escapeHtml(String(d.issueNumber || ''))} ↗</a>`
            );
            showToast(`已增量提交 ${d.count ?? items.length} 条新增纠错建议！`);
          } else if (d.fallbackUrl) {
            setCurationStatus(
              `${escapeHtml(d.message)} <a href="${escapeHtml(d.fallbackUrl)}" target="_blank" rel="noopener">点此打开预填提交页 ↗</a>`
            );
            window.open(d.fallbackUrl, '_blank', 'noopener');
          } else {
            setCurationStatus(escapeHtml(d.message || '已提交待审建议'));
            showToast(d.message || '已处理纠错建议');
          }
        }
      } catch (err) {
        setCurationStatus(`提交失败: ${escapeHtml(err.message)}`, true);
      } finally {
        if (btn) btn.disabled = false;
      }
    });

    $('publishCommunityOverridesBtn')?.addEventListener('click', async () => {
      reconcileEffectiveCorrections();
      const items = collectLocalCorrectionItems({ onlyPending: true, forSuggestion: false });
      if (!items.length) {
        const msg = Object.keys(state.communityTagOverrides || {}).length > 0
          ? `没有新的待发布纠错（此前词条均已在全站公共词表中生效，共 ${Object.keys(state.communityTagOverrides).length} 条）`
          : '请先纠错至少 1 个新标签再发布';
        renderCorrectionLogList();
        setCurationStatus(escapeHtml(msg));
        showToast(msg, 3400);
        return;
      }
      const passcode = ($('curationPasscodeInput')?.value || '').trim();
      if (!passcode) {
        showToast('请输入管理员口令（普通用户可点击左侧「提交待审建议 (免口令)」）', 3600);
        $('curationPasscodeInput')?.focus();
        return;
      }
      const btn = $('publishCommunityOverridesBtn');
      if (btn) btn.disabled = true;
      setCurationStatus(`正在校验口令并增量发布 ${items.length} 条新增纠错至全站公共词表...`);
      try {
        const r = await fetch(getTagOverridesEndpoint(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Curation-Passcode': passcode
          },
          body: JSON.stringify({ action: 'publish', passcode, items })
        });
        const d = await r.json().catch(() => ({ error: true, message: `HTTP ${r.status}` }));
        if (!r.ok || d.error) {
          setCurationStatus(escapeHtml(d.message || `发布失败 (HTTP ${r.status})`), true);
        } else {
          if (d.overrides && typeof d.overrides === 'object') {
            state.communityTagOverrides = d.overrides;
            state.communityOverridesMeta = {
              count: Number(d.totalCount || Object.keys(d.overrides).length),
              updatedAt: d.updatedAt || new Date().toISOString(),
              source: 'github-live',
              canPublish: true
            };
            try {
              localStorage.setItem('pixez_community_tag_overrides_v1', JSON.stringify(d.overrides));
            } catch (_) {}
          }
          reconcileEffectiveCorrections();
          renderCorrectionLogList();
          if (state.rawDataset) recomputeAndRender();
          const linkHtml = d.commitUrl
            ? ` <a href="${escapeHtml(d.commitUrl)}" target="_blank" rel="noopener">查看提交记录 ↗</a>`
            : '';
          setCurationStatus(`${escapeHtml(d.message || '发布成功')}${linkHtml}`);
          const appliedCnt = d.applied !== undefined ? Number(d.applied) : items.length;
          showToast(
            appliedCnt > 0
              ? `本次成功增量发布 ${appliedCnt} 条全站纠错（已生效记录已自动归档）！`
              : (d.message || '当前纠错已在全站词表中生效')
          );
        }
      } catch (err) {
        setCurationStatus(`发布失败: ${escapeHtml(err.message)}`, true);
      } finally {
        if (btn) btn.disabled = false;
      }
    });

    $('saveUserRulesBtn').addEventListener('click', () => {
      const splitTags = (str) =>
        String(str || '')
          .split(/[,，\n\r]+/)
          .map((s) => s.trim())
          .filter(Boolean);
      const nextLists = {
        character: splitTags($('ruleCharTextarea').value),
        attribute_xp: splitTags($('ruleAttrTextarea').value),
        series_ip: splitTags($('ruleIpTextarea').value),
        meta_general: splitTags($('ruleMetaTextarea').value)
      };
      const nowIso = new Date().toISOString();
      for (const cat of CATEGORY_CYCLE) {
        for (const t of nextLists[cat]) {
          if (!state.categoryCorrectionLog[t] || state.categoryCorrectionLog[t].to !== cat) {
            const origFrom = state.categoryCorrectionLog[t]?.from || classifyTagClient(t, '', null, true);
            state.categoryCorrectionLog[t] = { tag: t, from: origFrom, to: cat, updatedAt: nowIso };
          }
        }
      }
      state.userCategoryLists = nextLists;
      localStorage.setItem('pixez_cat_lists', JSON.stringify(state.userCategoryLists));
      persistCategoryCorrections();
      $('rulesModal').classList.add('hidden');
      showToast('已保存自定义分类词表并记录纠错历史');
      recomputeAndRender();
    });

    $('resetUserRulesBtn').addEventListener('click', () => {
      state.userCategoryLists = { character: [], attribute_xp: [], series_ip: [], meta_general: [] };
      state.userCategoryOverrides = {};
      state.categoryCorrectionLog = {};
      localStorage.removeItem('pixez_cat_lists');
      localStorage.removeItem('pixez_cat_overrides');
      localStorage.removeItem('pixez_cat_correction_log_v1');
      populateRulesModal();
      showToast('已清空本地自定义词表与纠错记录');
      recomputeAndRender();
    });

    // Auth Modal Actions
    $('saveCookieBtn').addEventListener('click', async () => {
      const raw = $('cookieInput').value.trim();
      if (!raw) {
        showToast('请输入 PHPSESSID');
        return;
      }
      const cookieVal = raw.includes('PHPSESSID=') ? raw : `PHPSESSID=${raw}`;
      state.cookie = cookieVal;
      localStorage.setItem('pixez_cookie', cookieVal);
      try {
        const resp = await apiFetch('/api/auth/verify-cookie', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cookie: cookieVal })
        });
        const d = await resp.json();
        if (resp.ok && !d.error && d.loggedIn) {
          state.authStatus = d;
          persistCachedAuthUser(d);
          updateAuthUI();
        } else {
          await checkAuthStatus();
        }
        showToast(d.user?.name ? `已登录 Pixiv: ${d.user.name}` : (d.message || 'Cookie 已保存'));
      } catch (_) {
        updateAuthUI();
        showToast('Cookie 已保存在本地');
      }
    });

    $('clearCookieBtn').addEventListener('click', performAuthLogout);

    $('startPixivOAuthBtn').addEventListener('click', async () => {
      state.bridgeAutoSyncBlocked = false;
      try { sessionStorage.removeItem('pixez_manual_logout_v4'); } catch (_) {}
      if (!state.bridgeDetected) {
        showToast('未检测到油猴 v4.1.1：纯网页无法拦截 pixiv:// 回调（跳到 post-redirect 会变白屏）。请先安装油猴脚本或使用 Android APK。', 5200);
        return;
      }
      try {
        const r = await apiFetch('/api/oauth/start');
        const d = await r.json();
        if (d.codeVerifier) state.codeVerifier = d.codeVerifier;
        if (d.loginUrl) {
          const w = 520, h = 720;
          const left = Math.max(40, Math.round((screen.width - w) / 2));
          const top = Math.max(40, Math.round((screen.height - h) / 2));
          window.open(d.loginUrl, 'pixiv_oauth_popup', `width=${w},height=${h},left=${left},top=${top},noopener=no`);
          showToast('已打开 Pixiv 授权窗口，点击「继续使用此账号」后将自动完成登录', 4200);
        }
      } catch (e) {
        showToast('无法生成 OAuth 链接');
      }
    });

    $('submitOAuthCodeBtn').addEventListener('click', async () => {
      const codeInput = $('oauthCodeInput').value.trim();
      if (!codeInput) {
        showToast('请填入 OAuth 回调 code');
        return;
      }
      await completeAutomatedOAuthCode(codeInput);
    });

    $('submitRefreshTokenBtn').addEventListener('click', async () => {
      const token = $('refreshTokenInput').value.trim();
      if (!token) return;
      try {
        const r = await apiFetch('/api/oauth/exchange', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken: token })
        });
        const d = await r.json();
        if (!r.ok || d.error) throw new Error(d.message || d.error || 'Token 验证失败');
        if (d.refreshToken) {
          state.refreshToken = d.refreshToken;
          localStorage.setItem('pixez_refresh_token_v4', d.refreshToken);
        }
        if (d.user) {
          state.authStatus = { loggedIn: true, mode: 'oauth', user: d.user };
          persistCachedAuthUser(state.authStatus);
          updateAuthUI();
        } else {
          await checkAuthStatus();
        }
        $('authModal').classList.add('hidden');
        showToast(`Refresh Token 登录成功${d.user?.name ? ': ' + d.user.name : ''}（后续将自动保持登录）`);
      } catch (err) {
        showToast(`错误: ${err.message}`);
      }
    });

    const openSwitchAccountFlow = () => {
      $('authModal')?.classList.remove('hidden');
      const adv = document.querySelector('#authModal .auth-advanced-details');
      if (adv) adv.open = true;
      showToast('请选择「一键授权登录」或在下方填入新账号凭据以更换账号', 3600);
    };
    $('oauthLogoutBtn')?.addEventListener('click', performAuthLogout);
    $('headerQuickLogoutBtn')?.addEventListener('click', performAuthLogout);
    $('headerQuickSwitchBtn')?.addEventListener('click', openSwitchAccountFlow);
    $('authSwitchAccountBtn')?.addEventListener('click', openSwitchAccountFlow);
    $('refreshAuthProfileBtn')?.addEventListener('click', async () => {
      state.bridgeAutoSyncBlocked = false;
      try { sessionStorage.removeItem('pixez_manual_logout_v4'); } catch (_) {}
      if (state.bridgeDetected) window.postMessage({ type: 'PIXEZ_REQUEST_CHROME_BRIDGE' }, '*');
      await checkAuthStatus();
      showToast('已刷新账号资料');
    });

    // Reverse Search & Direct Artwork ID
    $('openDirectIllustBtn').addEventListener('click', () => {
      const raw = $('directIllustIdInput').value.trim();
      const m = raw.match(/(\d{5,12})/);
      if (!m) {
        showToast('请输入有效的 Pixiv 作品数字 ID');
        return;
      }
      $('reverseModal').classList.add('hidden');
      openIllustViewer(m[1]);
    });
    $('jumpSauceNaoBtn').addEventListener('click', () => {
      const u = $('reverseImgUrlInput').value.trim();
      if (u) window.open(`https://saucenao.com/search.php?url=${encodeURIComponent(u)}`, '_blank');
    });
    $('jumpAscii2dBtn').addEventListener('click', () => {
      const u = $('reverseImgUrlInput').value.trim();
      if (u) window.open(`https://ascii2d.net/search/url/${encodeURIComponent(u)}`, '_blank');
    });

    // Basket Modal Copy/Clear
    $('copyBasketSpaceBtn').addEventListener('click', () => {
      navigator.clipboard.writeText($('basketSpaceOutput').value);
      showToast('已复制 Pixiv 组合搜索词');
    });
    $('copyBasketDanbooruBtn').addEventListener('click', () => {
      navigator.clipboard.writeText($('basketDanbooruOutput').value);
      showToast('已复制 Danbooru / NovelAI 英文绘图 Prompt');
    });
    $('clearBasketBtn').addEventListener('click', () => {
      state.basket.clear();
      saveBasket();
      renderBasketModal();
    });

    $('clearAllCacheBtn')?.addEventListener('click', async () => {
      await PulseCacheDB.clearAll();
      renderCacheModal();
      showToast('已清空全部本地缓存');
    });
    const applyCacheLimitMb = (rawVal) => {
      const parsed = parseInt(String(rawVal ?? '').trim(), 10);
      if (!Number.isFinite(parsed) || parsed < 0) {
        showToast('请输入有效的缓存上限 MB（0 表示不限，或 64 ~ 65536）');
        return;
      }
      const nextMb = parsed === 0 ? 0 : Math.max(64, Math.min(65536, parsed));
      state.cacheLimitMb = nextMb;
      localStorage.setItem('pixez_cache_limit_mb', String(nextMb));
      renderCacheModal();
      showToast(`本地缓存上限已设置为 ${formatCacheLimitLabel(nextMb)}`);
    };
    $('cacheLimitMbSelect')?.addEventListener('change', (e) => {
      const v = String(e.target.value || '');
      if (v === 'custom') {
        const inp = $('cacheLimitCustomInput');
        if (inp) {
          inp.focus();
          inp.select();
        }
        return;
      }
      applyCacheLimitMb(v);
    });
    $('applyCacheLimitBtn')?.addEventListener('click', () => {
      applyCacheLimitMb($('cacheLimitCustomInput')?.value);
    });
    $('cacheLimitCustomInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyCacheLimitMb($('cacheLimitCustomInput')?.value);
      }
    });
  }

  // Startup initialization
  applyVisualSettings();
  initOpticalScrollbar();
  $('basketBadge').textContent = state.basket.size;
  refreshCacheBadge();
  initCustomSelects();
  applySourceUI();
  initQuickJumpRail();
  initEvents();
  renderRecentSearches();
  reconcileEffectiveCorrections();
  refreshCorrectionBadge();
  syncCommunityTagOverrides(false);
  checkAuthStatus();

  const urlParams = new URLSearchParams(window.location.search);
  const autoCode = urlParams.get('pixiv_code');
  if (autoCode) {
    completeAutomatedOAuthCode(autoCode);
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  const initialQuery = (urlParams.get('q') || urlParams.get('tag') || '').trim();
  if (initialQuery) {
    $('tagSearchInput').value = initialQuery;
    showToast(`已填入标签 [${initialQuery}]，请确认采集深度后点击「开始采样」`);
  }
})();
