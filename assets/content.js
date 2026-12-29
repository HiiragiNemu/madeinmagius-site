import magirecoRelease from './magireco-release189.js';
import {
  makeWorksProgram,
  FEARS_RELEASE,
  STORIES_UNTOLD_RELEASE,
  WORKS_TEXT,
  SITE_UI,
  detectSiteLocale,
  normalizeSiteLocale,
} from './works.js';
export { makeWorksProgram, WORKS_TEXT, SITE_UI, detectSiteLocale, normalizeSiteLocale };

const REPORTING_RECORDS_URL = './assets/reports/reporting-records-20261116.html';

function uiLocale(locale) {
  return locale && Object.prototype.hasOwnProperty.call(SITE_UI, locale) ? locale : 'zh-Hans';
}

function L(locale, zh, ja, en) {
  const lang = uiLocale(locale);
  return lang === 'ja' ? ja : lang === 'en' ? en : zh;
}

export function getLocalizedSubMeta(programId, item, locale = 'zh-Hans') {
  const lang = uiLocale(locale);
  if (lang === 'zh-Hans' || programId === 'works') return item;
  const ui = SITE_UI[lang];
  const groupKey = EXEDRA_SUB_IDS.has(item.id) ? 'exedra' : programId;
  const override = ui.subs?.[groupKey]?.[item.id];
  if (!override) return item;
  return {
    ...item,
    label: override.label ?? item.label,
    note: item.id === 'magireco-private-server'
      ? (override.note + magirecoRelease.version)
      : (override.note ?? item.note),
    section: override.section ?? item.section,
    tag: override.tag ?? item.tag,
  };
}

// Static GitHub Pages has no Functions. Keep static files local, but route
// release metadata and files to the existing Cloudflare download service.
export function serviceUrl(path, page = typeof location === 'undefined' ? null : location) {
  if (page?.hostname === 'hiiraginemu.github.io' && /^(?:\.\/|\/)?(?:api|downloads)\//.test(path)) {
    return 'https://madeinmagius-site.pages.dev/' + path.replace(/^(?:\.\/|\/)/, '');
  }
  return path;
}

// Add future website entries here; keep the existing HOME hash routes stable.
export const HOME_WEBSITES = [
  { title: 'MAGIREADER', description: '魔法纪录剧情中日双语阅读网站', url: 'https://magireader.pages.dev/' },
  { title: '角色称呼与身高查询', description: '魔法少女称呼关系搜索与身高对比网站', url: 'https://magireco-call-search-cn.pages.dev/' },
  { title: 'MAGIUS 3D VIEWER', description: 'Magia Exedra 3D 网站', url: 'https://magius3dviewer.pages.dev/' },
  { title: 'LIVE2D / ADV', description: '魔法纪录 / Magia Exedra Live2D 和战斗小人网站，含剧情播放功能', url: 'https://magiaexedralive2dviewer.pages.dev/' },
];

export const EXEDRA_SUBS = [
  { id: 'exedra-downloads', label: 'DOWNLOADS', note: 'TW / JP / 工具', section: '下载与版本', tag: '下载' },
  { id: 'tw-client-113', label: 'TW CLIENT', note: '版本说明', section: '下载与版本', tag: '版本' },
  { id: 'tw-mumu', label: 'TW · WINDOWS / MUMU', note: '完整教程', section: '中文教程', tag: '教程' },
  { id: 'tw-phone', label: 'TW · ANDROID PHONE', note: '完整教程', section: '中文教程', tag: '教程' },
  { id: 'jp-android', label: 'JP · ANDROID / MUMU', note: '完整教程', section: '中文教程', tag: '教程' },
  { id: 'steam', label: 'STEAM WINDOWS', note: '安装与网络', section: '中文教程', tag: '教程' },
  { id: 'tw-mumu-en', label: 'TW · WINDOWS / MUMU (EN)', note: 'English guide', section: 'EN GUIDE', tag: 'EN' },
  { id: 'tw-phone-en', label: 'TW · ANDROID PHONE (EN)', note: 'English guide', section: 'EN GUIDE', tag: 'EN' },
  { id: 'integrity', label: 'INTEGRITY / HASHES', note: '校验与验证记录', section: '校验与排障', tag: '校验' },
  { id: 'troubleshoot', label: 'TROUBLESHOOT', note: '常见问题', section: '校验与排障', tag: '排障' }
];

export const PROGRAMS = {
  home: { subs: [
    { id: 'welcome', label: '魔法纪录相关网站', note: '作品导航' },
    { id: 'magireco-private-server', label: '魔法纪录中文化私服', note: '正式客户端 '+magirecoRelease.version },
    { id: 'universal-adv-reader', label: '通用 ADV 阅读网站', note: 'Narcissu / KANA' },
    {
      id: 'exedra-group',
      group: 'exedra',
      label: 'EXEDRA TW / JP',
      note: '客户端与教程',
      children: EXEDRA_SUBS
    },
    { id: 'programs', label: '资源比对与证据记录', note: '报告' },
    { id: 'reporting-records', label: '事件截图与处理记录', note: '图集 / 来源' },
    { id: 'contact', label: 'CONTACT', note: '联系' }
  ]},
  pixiv: { subs: [
    { id: 'android', label: 'ANDROID APK', note: '标签共现客户端' },
    { id: 'userscript', label: 'USERSCRIPT', note: '一键复制 / 油猴' },
    { id: 'webapp', label: 'WEB TERMINAL', note: '网页版入口' },
    { id: 'pixiv-guide', label: 'USAGE', note: '完整使用说明' }
  ]},
  works: makeWorksProgram(),
  netease: { subs: [
    { id: 'android-full', label: 'ANDROID', note: '完整版 APK' },
    { id: 'windows', label: 'WINDOWS X64', note: '免安装 ZIP' },
    { id: 'python', label: 'PYTHON', note: 'ZIP / wheel' },
    { id: 'netease-verify', label: 'VERIFY', note: '清单 / 签名' },
    { id: 'netease-guide', label: 'USAGE', note: '完整使用说明' }
  ]},
  exedra: { subs: EXEDRA_SUBS },
  about: { subs: [
    { id: 'profile', label: 'PROFILE', note: 'MadeInMagius' },
    { id: 'contact-about', label: 'CONTACT', note: '外部入口' }
  ]}
};

export const SUB_ALIASES = {
  works: {
    bilibili: 'android',
    'bilibili-group': 'android',
    'stories-untold-group': 'stories-untold',
    'fears-to-fathom-group': 'fears-to-fathom',
    'nightdesk-group': 'nightdesk',
  },
  home: {
    downloads: 'exedra-downloads',
    exedra: 'exedra-downloads',
    'exedra-group': 'exedra-downloads',
    'tw-client': 'tw-client-113',
    'tw-windows': 'tw-mumu',
    'tw-windows-en': 'tw-mumu-en',
    'tw-android': 'tw-phone',
    'tw-android-en': 'tw-phone-en',
    hashes: 'integrity'
  }
};

export function flattenSubs(programId) {
  const subs = PROGRAMS[programId]?.subs || [];
  const leaves = [];
  for (const item of subs) {
    if (Array.isArray(item.children)) {
      for (const child of item.children) leaves.push(child);
    } else {
      leaves.push(item);
    }
  }
  return leaves;
}

export function findSubItem(programId, subId) {
  const subs = PROGRAMS[programId]?.subs || [];
  for (const item of subs) {
    if (Array.isArray(item.children)) {
      const child = item.children.find(entry => entry.id === subId);
      if (child) return { item: child, parentGroup: item };
    } else if (item.id === subId) {
      return { item, parentGroup: null };
    }
  }
  return null;
}

export function resolveHashRoute(rawHash) {
  const cleaned = String(rawHash || '').replace(/^#/, '');
  if (!cleaned) return null;
  const [rawP, rawS] = cleaned.split('/');
  const programId = rawP === 'exedra' ? 'home' : rawP === 'bilibili' ? 'works' : rawP;
  if (!Object.prototype.hasOwnProperty.call(PROGRAMS, programId)) return null;

  const aliases = SUB_ALIASES[programId] || {};
  const requestedSub = rawS ? (aliases[rawS] || rawS) : (aliases[rawP] || '');
  const found = requestedSub ? findSubItem(programId, requestedSub) : null;
  if (found) {
    return {
      programId,
      subId: found.item.id,
      expandGroupId: found.parentGroup ? found.parentGroup.id : null,
      hasSub: true
    };
  }
  const fallback = PROGRAMS[programId].overview ? null : flattenSubs(programId)[0];
  return {
    programId,
    subId: fallback ? fallback.id : '',
    expandGroupId: null,
    hasSub: false
  };
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return 'SIZE UNKNOWN';
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return (value >= 10 || unit === 0 ? value.toFixed(0) : value.toFixed(1)) + ' ' + units[unit];
}

function resolveDocHref(docPath, href) {
  if (/^(https?:|mailto:|#)/i.test(href)) return href;
  const base = docPath.split('/');
  base.pop();
  href.split('/').forEach(function(part) {
    if (!part || part === '.') return;
    if (part === '..') base.pop();
    else base.push(part);
  });
  return 'https://github.com/HiiragiNemu/MagiaExedraTWTools/blob/main/' + base.map(encodeURIComponent).join('/');
}

function inlineMarkdown(text, docPath) {
  let value = escapeHtml(text);
  value = value.replace(/&lt;(https?:\/\/[^&]+)&gt;/g, function(_, href) {
    return '<a href="' + href + '" target="_blank" rel="noreferrer">' + href + '</a>';
  });
  value = value.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function(_, label, href) {
    const resolved = resolveDocHref(docPath, href.replaceAll('&amp;', '&'));
    return '<a href="' + escapeHtml(resolved) + '" target="_blank" rel="noreferrer">' + label + '</a>';
  });
  value = value.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  value = value.replace(new RegExp('\\x60([^\\x60]+)\\x60', 'g'), '<code>$1</code>');
  return value;
}

export function renderMarkdown(markdown, docPath) {
  const lines = String(markdown || '').replaceAll('\r', '').split('\n');
  const fence = String.fromCharCode(96).repeat(3);
  let html = '';
  let inCode = false;
  let code = [];
  let listType = null;

  function closeList() {
    if (listType) html += '</' + listType + '>';
    listType = null;
  }

  lines.forEach(function(line) {
    if (line.startsWith(fence)) {
      closeList();
      if (inCode) {
        html += '<pre><code>' + escapeHtml(code.join('\n')) + '</code></pre>';
        code = [];
        inCode = false;
      } else {
        inCode = true;
      }
      return;
    }
    if (inCode) {
      code.push(line);
      return;
    }
    if (!line.trim()) {
      closeList();
      return;
    }
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = Math.min(4, heading[1].length + 1);
      html += '<h' + level + '>' + inlineMarkdown(heading[2], docPath) + '</h' + level + '>';
      return;
    }
    const quote = line.match(/^>\s?(.*)$/);
    if (quote) {
      closeList();
      html += '<blockquote>' + inlineMarkdown(quote[1], docPath) + '</blockquote>';
      return;
    }
    const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
    const unordered = line.match(/^\s*[-*]\s+(.+)$/);
    if (ordered || unordered) {
      const nextType = ordered ? 'ol' : 'ul';
      if (listType !== nextType) {
        closeList();
        listType = nextType;
        html += '<' + listType + '>';
      }
      html += '<li>' + inlineMarkdown((ordered || unordered)[1], docPath) + '</li>';
      return;
    }
    if (/^---+$/.test(line.trim())) {
      closeList();
      html += '<hr>';
      return;
    }
    closeList();
    html += '<p>' + inlineMarkdown(line, docPath) + '</p>';
  });

  closeList();
  if (inCode) html += '<pre><code>' + escapeHtml(code.join('\n')) + '</code></pre>';
  return html;
}

function downloadCard(data, project, key, title, subtitle, stablePath, installPath, locale = 'zh-Hans') {
  const ui = SITE_UI[uiLocale(locale)];
  const projectData = data.releases && data.releases.projects ? data.releases.projects[project] : null;
  const item = projectData && projectData.assets ? projectData.assets[key] : null;
  const rawHref = installPath || item?.download || item?.browser_download_url || stablePath;
  const href = serviceUrl(rawHref);
  const target = (rawHref || '').startsWith('http') ? ' target="_blank" rel="noreferrer"' : '';
  return '<article class="download-card">' +
    '<h3>' + escapeHtml(title) + '</h3>' +
    '<p>' + escapeHtml(subtitle) + (item ? ' · ' + formatBytes(item.size) : '') + '</p>' +
    (href ? '<a class="download-button" href="' + escapeHtml(href) + '"' + target + '>' + escapeHtml(installPath ? ui.installUserscript : ui.download) + '</a>' : '<p role="status">' + escapeHtml(ui.downloadPending) + '</p>') +
    (installPath ? '<p><a href="' + escapeHtml(serviceUrl(stablePath)) + '">' + escapeHtml(ui.downloadScript) + '</a></p>' : '') +
    '<p class="meta-line">' + (item && item.digest ? escapeHtml(item.digest) : escapeHtml(ui.metaLoading)) + '</p>' +
    '</article>';
}

function contactHtml(locale = 'zh-Hans') {
  const ui = SITE_UI[uiLocale(locale)];
  return '<p class="content-kicker">MAGIUS LINK / CONTACT</p>' +
    '<h2>CONTACT</h2>' +
    '<div class="contact-grid">' +
    '<a href="https://space.bilibili.com/625821" target="_blank" rel="noreferrer">BILIBILI</a>' +
    '<a href="https://github.com/HiiragiNemu" target="_blank" rel="noreferrer">GITHUB</a>' +
    '<a href="https://discord.gg/WeQkBp5xn" target="_blank" rel="noopener noreferrer">' + escapeHtml(L(locale, '官方 DISCORD 社区（全球）', '公式 DISCORD コミュニティ (GLOBAL)', 'DISCORD COMMUNITY (GLOBAL)')) + '</a>' +
    '<a href="https://pd.qq.com/qqweb/qunpro/share?_wv=3&amp;_wwv=128&amp;appChannel=share&amp;inviteCode=2oaXZG3lL1g&amp;attaContentID=e5616861ea2047e3820bf63bb854aa8e&amp;businessType=9&amp;from=181074&amp;biz=ka&amp;mainSourceId=share&amp;subSourceId=others&amp;b=9" target="_blank" rel="noopener noreferrer">' + escapeHtml(ui.qqGroup) + '</a>' +
    '<a href="https://www.ifdian.net/a/madeinmagius" target="_blank" rel="noreferrer">' + escapeHtml(ui.afdian) + '</a>' +
    '<a href="https://madeinmagius.com/" target="_blank" rel="noopener noreferrer">' + escapeHtml(L(locale, 'MADEINMAGIUS.COM 官网与软件', 'MADEINMAGIUS.COM 公式サイト', 'MADEINMAGIUS.COM OFFICIAL HUB')) + '</a>' +
    '<a href="https://madeinmagius.com/support/" target="_blank" rel="noopener noreferrer">' + escapeHtml(L(locale, '全球打赏 / 授权中心 (Creem)', 'グローバル支援・チップ (Creem)', 'GLOBAL TIP & SUPPORT (CREEM)')) + '</a>' +
    '</div>';
}

function magirecoClientHtml(_magireco, locale = 'zh-Hans') {
  const release=magirecoRelease, source=release.corresponding_source;
  return '<p class="content-kicker">MAGIRECO / ANDROID</p><h2>' +
    L(locale, '魔法纪录中文化私服', 'マギアレコード中国語化私服', 'Magia Record Chinese Client') + '</h2>' +
    '<article class="download-card"><h3>' +
    L(locale, '正式客户端 ', '正式クライアント ', 'Official Client ') + release.version + '</h3>' +
    '<p>' + L(locale,
      '覆盖安装保留现有存档与资源；无需卸载。本版配套累计脚本 JS102、最终补丁 Pack68。',
      '上書きインストールで既存のセーブデータとリソースを保持できます（アンインストール不要）。累計スクリプト JS102・最終パッチ Pack68 に対応。',
      'Install over the existing app to keep your save data and assets—no uninstall needed. Includes cumulative script JS102 and final patch Pack68.'
    ) + '</p>' +
    '<p>' + L(locale,
      '1.8.9 修复部分歼灭战活动加成、装备筛选、自动编成和历史活动重进问题，修正小丘比语音出场角色并补充字幕。请直接覆盖安装后更新资源，不要卸载或清除数据。本版是阶段修复版，未开放真人镜层联机或真人天梯，无需注册邮箱；原版镜层玩法不变。',
      '1.8.9 では一部殲滅戦イベントのボーナス・装備フィルター・自動編成・過去イベント再入場を修正し、小さなキュゥべえボイスの出演キャラ修正と字幕追加を行いました。アンインストールやデータ消去をせず、そのまま上書きインストール後にリソースを更新してください。対人ミラーズ通信やランク戦は未開放・メール登録不要です。',
      '1.8.9 fixes selected Kimochi/annihilation event bonuses, memoria filters, auto-party, and past event re-entry, corrects Small Kyubey voice speakers, and adds subtitles. Install directly over the existing APK and update resources without clearing data. Live PvP Mirrors and ranked ladders are not open, and no email signup is required.'
    ) + '</p>' +
    '<p class="meta-line">' + L(locale, '版本代码：', 'バージョンコード：', 'Version code: ') + release.version_code +
    ' · APK：' + release.size + L(locale, ' 字节', ' バイト', ' bytes') + '</p>' +
    '<a class="download-button" href="'+release.download+'" target="_blank" rel="noopener noreferrer">' +
    L(locale, '下载正式 APK ↗', '正式 APK をダウンロード ↗', 'Download Official APK ↗') + '</a><p><a class="download-button" href="https://github.com/HiiragiNemu/ProgettoMagius-1/releases/tag/v1.8.9" target="_blank" rel="noopener noreferrer">' +
    L(locale, '手动下载全部资源（第 1–18 项）与导入说明 ↗', '全リソース手動ダウンロード（1〜18）と導入手順 ↗', 'Manual Full Resource Download (Parts 1–18) & Guide ↗') + '</a></p>' +
    '<p>APK SHA-256：<code>'+release.sha256+'</code></p>' +
    '<p>' + L(locale,
      '对应源码 ZIP 精确绑定此正式 APK，包含 '+release.version+' 的对应源码、构建材料和许可证。',
      '対応ソース ZIP はこの正式 APK と厳密に一致し、'+release.version+' のソースコード・ビルド資材・ライセンスを含みます。',
      'The corresponding source ZIP is tied exactly to this official APK and includes the '+release.version+' source, build materials, and licences.'
    ) + '</p>' +
    '<a class="download-button" href="'+source.url+'" target="_blank" rel="noopener noreferrer">' +
    L(locale, '下载对应源码 ZIP ↗', '対応ソース ZIP をダウンロード ↗', 'Download Corresponding Source ZIP ↗') + '</a>' +
    '<p class="meta-line">' + L(locale, '源码：', 'ソース：', 'Source: ') + source.size + L(locale, ' 字节 · 源码提交：', ' バイト · コミット：', ' bytes · Commit: ') + '<code>'+source.source_commit+'</code></p>' +
    '<p>' + L(locale, '源码 SHA-256：', 'ソース SHA-256：', 'Source SHA-256: ') + '<code>'+source.sha256+'</code></p>' +
    '<p>' + L(locale,
      '此前撤回的历史公开下载入口与资源包继续保持撤回。',
      '以前取り下げた過去の公開ダウンロード入口とリソースパックは引き続き非公開です。',
      'Previously withdrawn legacy public download links and resource packs remain withdrawn.'
    ) + '</p></article>';
}

// Feature copy follows the released APK, including fallback and loading states.
function releaseAtLeast(tag, major, minor, patch) {
  const match = String(tag || '').match(/^v?(\d+)\.(\d+)\.(\d+)$/);
  if (!match) return false;
  const actual = match.slice(1).map(Number);
  const required = [major, minor, patch];
  for (let i = 0; i < required.length; i += 1) {
    if (actual[i] !== required[i]) return actual[i] > required[i];
  }
  return true;
}

function androidUpdateGuide(tag, project, locale = 'zh-Hans') {
  const hasStartupCheck = project === 'bilibili'
    ? releaseAtLeast(tag, 0, 1, 12) : releaseAtLeast(tag, 2, 5, 3);
  const hasManualCheck = project === 'bilibili'
    ? releaseAtLeast(tag, 0, 1, 10) : releaseAtLeast(tag, 2, 5, 2);
  if (hasStartupCheck) {
    return L(locale,
      '<p>新用户直接安装本页正式 APK。同意隐私说明后，应用启动时会静默检查新版；发现兼容新版后可选“暂不更新”或“下载并校验”，失败不阻塞使用。下载后核对大小、SHA-256、包名、递增版本和原签名，再由 Android 确认安装，不会静默覆盖。</p>' +
      '<p>“应用更新与文件访问”仍保留手动检查。旧用户首次升级请安装同签名新版覆盖原应用，不要先卸载或清除数据；旧 APK 不会自动获得新版的启动检查能力。</p>',
      '<p>新規ユーザーはこのページの正式 APK をそのままインストールしてください。プライバシー案内に同意後、起動時に自動で新バージョンを確認します。互換版が見つかると「今は更新しない」または「ダウンロードして検証」を選べます。サイズ・SHA-256・パッケージ名・バージョン上昇・署名を検証したうえで Android の確認画面から上書きインストールします。</p>' +
      '<p>手動確認も引き続き利用できます。旧版から初回更新する場合はアンインストールやデータ消去をせず、同じ署名の新版を上書きインストールしてください。</p>',
      '<p>New users can install the official APK from this page directly. After accepting the privacy notice, the app checks quietly for compatible updates on launch; you can choose Not now or Download & verify, and failures never block normal use. Downloads verify size, SHA-256, package ID, newer version code, and original signature before Android prompts you to install.</p>' +
      '<p>Manual update checks remain available in App Updates & File Access. Upgrading users should install the matching-signature APK over the existing app without uninstalling or clearing data.</p>'
    );
  }
  if (hasManualCheck) {
    return L(locale,
      '<p>此版本使用“应用更新与文件访问”手动检查新版，尚无启动更新提醒。首次升级到支持启动检查的正式版，请在应用内手动检查或从本页下载同签名新版覆盖安装，不要先卸载或清除数据。</p>',
      '<p>このバージョンは手動で更新を確認します（起動時の更新通知はありません）。起動時確認に対応した新版へ更新する際は、アンインストールやデータ消去をせず同署名の新版を上書きインストールしてください。</p>',
      '<p>This version checks for updates manually in App Updates & File Access and does not include startup update alerts. Upgrade by installing a matching-signature newer APK over the existing app without uninstalling or clearing data.</p>'
    );
  }
  return L(locale,
    '<p>首次安装或从旧版升级，请从本页下载正式 APK；升级时使用同签名覆盖安装，不要先卸载或清除数据。更新能力以实际安装的版本为准。</p>',
    '<p>初回導入や旧版からの更新はこのページの正式 APK を使用し、アンインストールやデータ消去をせず同署名で上書きインストールしてください。</p>',
    '<p>Download the official APK from this page for new installs or upgrades. Upgrade in place using the same signature without uninstalling or clearing data.</p>'
  );
}

const EXEDRA_SUB_IDS = new Set(EXEDRA_SUBS.map(item => item.id));

function worksOverview({ text, subs }) {
  return '<p class="content-kicker">MAGIUS LINK / WORKS</p><h2>' + escapeHtml(text.title) + '</h2>' +
    '<div class="download-stack works-list">' + subs.map(group =>
      '<article class="download-card"><h3>' + escapeHtml(group.label) + '</h3>' +
      '<p>' + escapeHtml(group.summary) + '</p><div class="quick-links">' +
      group.children.map(child => '<a href="#works/' + child.id + '">' + escapeHtml(child.label) + '</a>').join('') +
      '</div></article>'
    ).join('') + '</div>';
}

function publicLink(url, label, pending) {
  if (!/^https:\/\//.test(url)) return '<p>' + escapeHtml(pending) + '</p>';
  return '<a class="download-button" href="' + escapeHtml(url) +
    '" target="_blank" rel="noopener noreferrer">' + escapeHtml(label) + ' ↗</a>';
}

export function storiesUntoldHtml(subId, t, release = STORIES_UNTOLD_RELEASE) {
  return patchHtml(subId, t, 'stories-untold', 'Stories Untold', release,
    'Stories Untold_Data\\.StoriesZh.restore', [ 'Windows · Steam Build ' + release.steamBuild ]);
}

export function fearsHtml(subId, t, release = FEARS_RELEASE) {
  const games = [['Home Alone', '12639265'], ['Norwood Hitchhike', '11738415']];
  const builds = games.map(([title, build], i) => 'EP' + (i + 1) + ' ' + title + ' · Windows Steam ' + build);
  const repositoryUrl = release?.repositoryUrl === FEARS_RELEASE.repositoryUrl ? release.repositoryUrl : '';
  const slug = 'fears-to-fathom';
  // Only enable the verified pair. The repository and instructions remain independent.
  const ready = repositoryUrl && release.preview === true && release.version === FEARS_RELEASE.version &&
    release.tag === 'v' + release.version && release.releaseUrl === repositoryUrl + '/releases/tag/' + release.tag &&
    Array.isArray(release.episodes) && release.episodes.length === games.length &&
    games.every(([title, build], i) => {
      const ep = release.episodes[i];
      const filename = 'Fears-to-Fathom-EP' + (i + 1) + '-' + title.replaceAll(' ', '-') + '-zh-CN-' + release.version + '.zip';
      return ep?.episode === i + 1 && ep.title === title && ep.build === build && ep.filename === filename &&
        ep.downloadUrl === repositoryUrl + '/releases/download/' + release.tag + '/' + filename &&
        Number.isSafeInteger(ep.size) && ep.size > 0 && ep.size === FEARS_RELEASE.episodes[i].size &&
        /^[a-f0-9]{64}$/i.test(ep.sha256) && ep.sha256 === FEARS_RELEASE.episodes[i].sha256;
    });
  if (subId !== slug || !ready) {
    const page = patchHtml(subId, { ...t, patchSummary: t.fearsSummary, play: t.fearsPlay, platform: t.fearsPlatform,
      folder: t.fearsFolder, apply: t.fearsApply, remove: t.fearsRemove },
      slug, 'Fears to Fathom', { repositoryUrl }, 'MagiusFTF-Backup', builds);
    return subId === slug + '-guide' && repositoryUrl
      ? page + '<p>' + publicLink(repositoryUrl + '/blob/main/docs/GUIDE.md', t.fearsDetails, t.pending) + '</p>'
      : page;
  }
  return '<p class="content-kicker">WORKS / FEARS TO FATHOM</p><h2>Fears to Fathom</h2>' +
    '<p>' + escapeHtml(t.fearsSummary) + '</p><p>' + escapeHtml(t.preview) + '</p>' +
    '<h3>' + escapeHtml(t.compatibility) + '</h3><div class="download-stack">' +
    release.episodes.map((ep, i) => '<article class="download-card"><h3>' + escapeHtml(builds[i]) + '</h3>' +
      publicLink(ep.downloadUrl, t.download + ' · EP' + ep.episode + ' · ' + formatBytes(ep.size), t.pending) +
      '<p class="works-release">' + escapeHtml(release.version) + ' · SHA-256 <code class="works-backup">' +
      escapeHtml(ep.sha256) + '</code></p></article>').join('') + '</div>' +
    '<p>' + escapeHtml(t.fearsPlatform) + '</p><div class="quick-links">' +
    '<a href="#works/fears-to-fathom-guide">' + escapeHtml(t.guide) + '</a>' +
    '<a href="#works/fears-to-fathom-github">' + escapeHtml(t.repository) + '</a></div>';
}

function patchHtml(subId, t, slug, name, release, backup, builds) {
  const title = '<p class="content-kicker">WORKS / ' + escapeHtml(name.toUpperCase()) +
    '</p><h2>' + escapeHtml(name) + '</h2>' +
    '<p>' + escapeHtml(t.patchSummary) + '</p>';
  const version = '<h3>' + escapeHtml(t.compatibility) + '</h3>' +
    builds.map(build => '<p><strong>' + escapeHtml(build) + '</strong></p>').join('');
  const repo = subId === slug + '-github';
  const guide = subId === slug + '-guide';
  const links = '<div class="quick-links">' +
    (repo || guide ? '<a href="#works/' + slug + '">' + escapeHtml(t.download) + '</a>' : '') +
    (guide ? '' : '<a href="#works/' + slug + '-guide">' + escapeHtml(t.guide) + '</a>') +
    (repo ? '' : '<a href="#works/' + slug + '-github">' + escapeHtml(t.repository) + '</a>') + '</div>';
  if (guide) {
    return title + version + '<p>' + escapeHtml(t.platform) + '</p>' +
      '<h3>' + escapeHtml(t.install) + '</h3><ol>' +
      [t.folder, t.apply, t.play].map(step => '<li>' + escapeHtml(step) + '</li>').join('') + '</ol>' +
      '<h3>' + escapeHtml(t.restore) + '</h3><p>' + escapeHtml(t.backup) +
      ' <code class="works-backup">' + escapeHtml(backup) + '</code></p><p>' + escapeHtml(t.remove) + '</p>' + links;
  }
  const action = repo
    ? publicLink(release.repositoryUrl, t.repository, t.privateRepo)
    : publicLink(release.downloadUrl, t.download, t.pending);
  return title + version + '<article class="download-card"><h3>' + escapeHtml(repo ? t.repository : t.download) +
    '</h3>' + (!repo && release.preview && release.downloadUrl ? '<p>' + escapeHtml(t.preview) + '</p>' : '') +
    action + (!repo && release.downloadUrl && release.version && release.sha256
      ? '<p class="works-release">' + escapeHtml(release.version) + ' · SHA-256 <code class="works-backup">' + escapeHtml(release.sha256) + '</code></p>'
      : '') + '</article>' + links;
}

export function nightdeskHtml(subId, t) {
  const write = subId === 'nightdesk-edit';
  const guide = subId === 'nightdesk-guide';
  const button = edit => '<a class="download-button" href="./nightdesk/' + (edit ? '#edit' : '') +
    '" target="_blank" rel="noopener noreferrer">' + escapeHtml(edit ? t.deskEdit : t.deskPlay) + ' ↗</a>';
  const links = [['nightdesk',t.deskPlay],['nightdesk-edit',t.deskEdit],['nightdesk-guide',t.deskGuide]]
    .filter(([id]) => id !== subId).map(([id,label]) => '<a href="#works/' + id + '">' + escapeHtml(label) + '</a>');
  const tips = guide ? [t.deskRoomTip, t.deskReconnectTip, t.deskAuthorTip, t.deskShareTip] : [write ? t.deskAuthorTip : t.deskRoomTip];
  return '<p class="content-kicker">MAGIUS NIGHTDESK / WEB · 0.8.20 PREVIEW</p><h2>' + escapeHtml(t.deskName) + '</h2>' +
    '<p>' + escapeHtml(t.deskSummary) + '</p><article class="download-card"><h3>' +
    escapeHtml(guide ? t.deskGuide : write ? t.deskEdit : t.deskPlay) + '</h3>' +
    tips.map(tip => '<p>' + escapeHtml(tip) + '</p>').join('') + button(write) + (guide ? button(true) : '') +
    '</article><div class="quick-links">' + links.join('') + '</div>';
}

export function renderContent(programId, subId, data, locale = 'zh-Hans') {
  const lang = uiLocale(locale);
  const ui = SITE_UI[lang];
  if (programId === 'works') {
    const worksProg = PROGRAMS.works.locale === lang ? PROGRAMS.works : makeWorksProgram(lang);
    const group = findSubItem('works', subId)?.parentGroup;
    if (!group) return worksOverview(worksProg);
    if (group.group === 'nightdesk') return nightdeskHtml(subId, worksProg.text);
    if (group.group === 'fears-to-fathom') return fearsHtml(subId, worksProg.text);
    if (group.group === 'stories-untold') return storiesUntoldHtml(subId, worksProg.text);
    programId = group.group;
  }
  if (programId === 'home' && EXEDRA_SUB_IDS.has(subId)) programId = 'exedra';
  if (programId === 'home') {
    if (subId === 'magireco-private-server') return magirecoClientHtml(data.magireco, lang);
    if (subId === 'universal-adv-reader') return '<p class="content-kicker">UNIVERSAL ADV READER</p><h2>' +
      L(lang, '通用 ADV 阅读网站', '汎用 ADV リーダー', 'Universal ADV Reader') + '</h2>' +
      '<p>' + L(lang,
        'Narcissu 系列与 KANA 的中文／日文剧情阅读、原生章节导航、语音、全文检索与汉化修订。',
        'Narcissu シリーズや KANA の中日バイリンガル閲覧、章ナビゲーション、ボイス再生、全文検索、翻訳修正に対応。',
        'CN/JP bilingual story reading for the Narcissu series and KANA with native chapter navigation, voice playback, full-text search, and text revisions.'
      ) + '</p>' +
      '<article class="download-card"><h3>UNIVERSAL ADV READER</h3><p class="meta-line">universal-adv-reader.pages.dev</p>' +
      '<a class="download-button" href="https://universal-adv-reader.pages.dev/apps/web" target="_blank" rel="noopener noreferrer">' +
      L(lang, '打开通用阅读网站 ↗', 'リーダーを開く ↗', 'Open Universal ADV Reader ↗') + '</a></article>';
    if (subId === 'reporting-records') return '<p class="content-kicker">MAGIUS LINK / RECORDS</p><h2>' +
      L(lang, '事件原图与全量记录', '経緯原画・全量アーカイブ', 'Incident Originals & Full Archive') + '</h2>' +
      '<p>' + L(lang,
        '查看《魔法纪录》中文版事件全套 21 张无删改原图、2026-12-16 B站多页面实查截图（1998《圆周率》花絮视频 BV1q4Wa67EB2 遭荒谬「权利人侵权投诉」永久锁定、累计 99 条动态下架 / 44 条侵权投诉、10 个未通过稿件、三版 Toy 下架且发布权限被撤、已反查还原 12 条被删评论正文），以及圆周率历次动态/视频与 4,433 条历史公开发言全量检索。',
        '『マギアレコード』中国語版に関する全 21 枚の原本画像、2026-12-16 Bilibili 実測スクリーンショット（動画 BV1q4Wa67EB2 のロック推移、累計 99 件の投稿削除・44 件の権利侵害通報など）、および 4,433 件の公開コメント履歴検索を収録しています（本文は中国語原本）。',
        'View all 21 unedited original incident images, 2026-12-16 Bilibili verification captures (including BV1q4Wa67EB2 takedown tracking, 99 removed posts / 44 infringement claims, and restored deleted comments), plus full-text search across 4,433 public historical comments (records are preserved in original Chinese).'
      ) + '</p>' +
      '<article class="download-card"><h3>' + L(lang,
        '21 张事件原图、44 张 B站实拍截图、掉评锁稿追踪与 4,433 条检索',
        '原本画像 21 枚・Bilibili 実測スクショ 44 枚・4,433 件全文検索',
        '21 Original Images, 44 Bilibili Captures, Takedown Timeline & 4,433-Post Search'
      ) + '</h3>' +
      '<p>' + L(lang,
        '支持各分区独立折叠、阶段筛选与手机端自适应排布，完整记录 BV1q4Wa67EB2 六阶段掉评至全片锁定归零轨迹、17 条被删评论还原对照，以及全部 4,433 条发言实时检索。',
        'セクションごとの折りたたみ・段階フィルター・モバイル対応を備え、BV1q4Wa67EB2 の推移、削除コメント 17 件の対照、4,433 件のリアルタイム検索に対応します。',
        'Supports collapsible sections, stage filtering, mobile layout, the 6-stage BV1q4Wa67EB2 timeline, 17 restored comment comparisons, and live search across all 4,433 entries.'
      ) + '</p>' +
      '<a class="download-button" href="' + REPORTING_RECORDS_URL + '" target="_blank" rel="noopener noreferrer">' +
      L(lang, '打开事件记录专页 ↗', '記録ページを開く ↗', 'Open Incident Records Page ↗') + '</a></article>';
    if (subId === 'programs') {
      return '<p class="content-kicker">MAGIUS LINK / EVIDENCE</p><h2>' +
        L(lang, '资源比对与证据记录', 'リソース比較・証拠記録', 'Resource Comparison & Evidence Records') + '</h2>' +
        '<p>' + L(lang,
          '资源、客户端修改与已发布产出的比对报告。',
          'リソース・クライアント改修・公開成果物の比較検証レポート（原文は中国語）。',
          'Comparison reports covering assets, client modifications, and published outputs (original documents in Chinese).'
        ) + '</p>' +
        '<div class="evidence-report-grid"><article class="download-card">' +
        '<p class="meta-line">' + L(lang, '2026-10-17 · 个人版 1.1.1 复核', '2026-10-17 · 個人版 1.1.1 再検証', '2026-10-17 · Personal Build 1.1.1 Verification') + '</p><h3>' +
        L(lang, '资源与客户端比对报告', 'リソース・クライアント比較レポート', 'Resource & Client Comparison Report') + '</h3>' +
        '<p>' + L(lang,
          '本报告记录：17 个分发包中有 10 个与参考包的全部分块匹配；196 个反编译补丁类文件一致；72 条资源命中对应 70 个受检文件。',
          '17 個の配布パックのうち 10 個が参照パックと全チャンク一致、196 個の逆コンパイルパッチクラスが一致、72 件のリソース一致（対象 70 ファイル）を記録しています。',
          'Records that 10 of 17 distribution packs match all chunks of the reference pack, 196 decompiled patch classes match, and 72 asset hits correspond to 70 inspected files.'
        ) + '</p>' +
        '<p>' + L(lang,
          '客户端参考：MadeInMagius 个人版 1.1.1。历史 APK 为比对基准，其下载已暂停。',
          '参照クライアント：MadeInMagius 個人版 1.1.1。過去 APK は比較基準でありダウンロードは停止中です。',
          'Reference client: MadeInMagius Personal 1.1.1. Legacy APK downloads remain paused.'
        ) + '</p>' +
        '<a class="evidence-thumbnail" href="./assets/reports/resource-client-comparison-20261017-image.html" target="_blank" rel="noopener noreferrer" aria-label="' +
        L(lang, '查看资源与客户端比对报告完整长图', '比較レポート全体画像を開く', 'Open full comparison report image') + '">' +
        '<img src="./assets/reports/resource-client-comparison-20261017-thumbnail.webp" loading="lazy" decoding="async" alt="' +
        L(lang, '第一份报告长图缩略图，个人版 1.1.1 复核', '比較レポートのサムネイル（個人版 1.1.1 再検証）', 'Comparison report thumbnail, Personal 1.1.1 verification') + '"></a>' +
        '<a class="download-button" href="./assets/reports/resource-comparison-20261014.html" target="_blank" rel="noopener noreferrer">' +
        L(lang, '阅读完整报告 ↗', '全文レポートを読む ↗', 'Read Full Report ↗') + '</a>' +
        '<div class="quick-links"><a href="./assets/reports/resource-client-comparison-20261017.png" download="resource-client-comparison-20261017.png">' +
        L(lang, '下载报告长图', '画像をダウンロード', 'Download Report PNG') + '</a>' +
        '<a href="./assets/reports/resource-client-comparison-20261017.pdf" download="resource-client-comparison-20261017.pdf">' +
        L(lang, '下载 PDF', 'PDF をダウンロード', 'Download PDF') + '</a>' +
        '<span>' + L(lang, '历史 APK 下载已暂停。', '過去 APK の配布は停止中です。', 'Legacy APK download paused.') + '</span>' +
        '<span>' + L(lang, '公开源码下载已暂停。', '公開ソース配布は停止中です。', 'Public source download paused.') + '</span>' +
        '<a href="./assets/reports/client-111-reproduce.html" target="_blank" rel="noopener noreferrer">' +
        L(lang, '复现方法与工具 ↗', '再現手順とツール ↗', 'Reproduction Guide & Tools ↗') + '</a></div>' +
        '</article><article class="download-card">' +
        '<p class="meta-line">' + L(lang, '2026-10-17 · 个人版 1.1.1 复核', '2026-10-17 · 個人版 1.1.1 再検証', '2026-10-17 · Personal Build 1.1.1 Verification') + '</p><h3>' +
        L(lang, '原报告长图（匿名版）', '原レポート全体画像（匿名版）', 'Original Report Image (Anonymized)') + '</h3>' +
        '<a class="evidence-thumbnail" href="./assets/reports/forensic-report-20261017-image.html" target="_blank" rel="noopener noreferrer" aria-label="' +
        L(lang, '打开完整报告长图，可滚动阅读和下载', '完全版レポート画像を開く', 'Open full anonymized report image') + '">' +
        '<img src="./assets/reports/forensic-report-20261017-thumbnail.webp" width="600" height="600" loading="lazy" decoding="async" alt="' +
        L(lang, '原报告长图（匿名版）缩略图，点击展开完整正文', '原レポート（匿名版）サムネイル', 'Anonymized original report thumbnail') + '"></a>' +
        '<div class="quick-links"><a href="./assets/reports/forensic-report-20261017-image.html" target="_blank" rel="noopener noreferrer">' +
        L(lang, '展开长图 ↗', '画像を開く ↗', 'View Image ↗') + '</a>' +
        '<a href="./assets/reports/forensic-report-20261017.html" target="_blank" rel="noopener noreferrer">' +
        L(lang, '阅读文字报告 ↗', 'テキスト版を読む ↗', 'Read Text Report ↗') + '</a>' +
        '<a href="./assets/reports/forensic-report-20261017.png" download="forensic-report-20261017.png">' +
        L(lang, '下载完整报告长图', '全体 PNG を保存', 'Download Full PNG') + '</a>' +
        '<a href="./assets/reports/forensic-report-20261017.pdf" download="forensic-report-20261017.pdf">' +
        L(lang, '下载 PDF', 'PDF をダウンロード', 'Download PDF') + '</a>' +
        '<a href="./assets/reports/forensic-report-20261017.txt" download="forensic-report-20261017.txt">' +
        L(lang, '下载文字版', 'テキスト版を保存', 'Download TXT') + '</a></div>' +
        '</article></div><article class="download-card evidence-response-card">' +
        '<p class="meta-line">' + L(lang, '2026-10-14 · 回应长图', '2026-10-14 · 公式回答画像', '2026-10-14 · Response Image') + '</p><h3>' +
        L(lang, '项目回应长图', 'プロジェクト回答画像', 'Project Response Image') + '</h3>' +
        '<a class="evidence-thumbnail" href="./assets/reports/project-response-20261017-image.html" target="_blank" rel="noopener noreferrer" aria-label="' +
        L(lang, '打开项目回应完整长图', 'プロジェクト回答画像を開く', 'Open full project response image') + '" style="max-width:360px;margin:1rem auto">' +
        '<img src="./assets/reports/project-response-20261017-thumbnail.webp" loading="lazy" decoding="async" alt="' +
        L(lang, '项目回应长图缩略图，点击展开全文', 'プロジェクト回答サムネイル', 'Project response thumbnail') + '"></a>' +
        '<div class="quick-links"><a href="./assets/reports/project-response-20261017-image.html" target="_blank" rel="noopener noreferrer">' +
        L(lang, '展开长图 ↗', '画像を開く ↗', 'View Image ↗') + '</a>' +
        '<a href="./assets/reports/project-response-20261017.html" target="_blank" rel="noopener noreferrer">' +
        L(lang, '阅读文字版 ↗', 'テキスト版を読む ↗', 'Read Text ↗') + '</a>' +
        '<a href="./assets/reports/project-response-20261017.png" download="project-response-20261017.png">' +
        L(lang, '保存图片', '画像を保存', 'Save PNG') + '</a>' +
        '<a href="./assets/reports/project-response-20261017.pdf" download="project-response-20261017.pdf">' +
        L(lang, '下载 PDF', 'PDF をダウンロード', 'Download PDF') + '</a>' +
        '<a href="./assets/reports/project-response-20261017.txt" download="project-response-20261017.txt">' +
        L(lang, '下载文字版', 'テキスト版を保存', 'Download TXT') + '</a></div>' +
        '</article>';
    }
    if (subId === 'contact') return contactHtml(lang);
    return '<p class="content-kicker">MAGIUS LINK / WEBSITES</p><h2>' + escapeHtml(ui.websitesTitle) + '</h2>' +
      '<div class="download-stack">' + HOME_WEBSITES.map(function(site, index) {
        const localized = ui.websites?.[index] || site;
        return '<article class="download-card">' +
          '<h3>' + escapeHtml(localized.title) + '</h3>' +
          '<p>' + escapeHtml(localized.description) + '</p>' +
          '<p class="meta-line">' + escapeHtml(new URL(site.url).hostname) + '</p>' +
          '<a class="download-button" href="' + escapeHtml(site.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(ui.openSite) + ' ↗</a>' +
          '</article>';
      }).join('') +
      '<article class="download-card">' +
      '<h3>MADE IN MAGIUS // OFFICIAL HUB</h3>' +
      '<p>' + escapeHtml(L(lang, '原生 Windows / Android 实用工具（DroidDrive 等）、授权中心、爱发电与全站导航总枢', 'ネイティブ Windows / Android ツール（DroidDrive 等）・ライセンス窓口・総合ポータル', 'Native Windows & Android utilities (DroidDrive & more), licensing hub, and full portal gateway')) + '</p>' +
      '<p class="meta-line">madeinmagius.com</p>' +
      '<a class="download-button" href="https://madeinmagius.com/" target="_blank" rel="noopener noreferrer">' + escapeHtml(ui.openSite) + ' ↗</a>' +
      '</article></div>';
  }

  if (programId === 'bilibili') {
    const project = data.releases?.projects?.bilibili;
    const scriptTag = /^bilibili-follower-snapshot-(v\d+\.\d+\.\d+)\.user\.js$/.exec(project?.assets?.userscript?.name)?.[1];
    const quickApp = releaseAtLeast(project?.tag, 0, 2, 0);
    const quickScript = releaseAtLeast(scriptTag, 0, 3, 0);
    const quickCopy = L(lang,
      '<p>首次读取就能查看“近 7 天关注”，再次读取后可查看“本轮新增”和“取关候选”。还可一键导出黑名单，查看新增拉黑和移出记录。</p>',
      '<p>初回読込から「直近 7 日間のフォロー」を確認でき、2 回目以降は「今回の新規」と「フォロー解除候補」を表示します。ブラックリストの一括出力や追加・解除履歴の確認にも対応します。</p>',
      '<p>View "Last 7 Days Follows" on the first scan, and see "New This Scan" and "Unfollow Candidates" on subsequent scans. You can also export your blocklist in one click and review newly blocked or removed entries.</p>'
    );
    const returnCopy = L(lang,
      '<p>点黑名单里的昵称打开个人空间。切回来时，核对为同一账号后，列表会回到刚才的昵称，方便继续查看下一位。</p>',
      '<p>ブラックリスト内のニックネームからプロフィールを開き、戻って同じアカウントが確認されると元の位置に自動復元され、次の項目を続けて確認できます。</p>',
      '<p>Tap a nickname in the blocklist to open their profile. When you return on the same account, the list restores your exact scroll position so you can continue to the next entry.</p>'
    );
    const accountCopy = L(lang,
      '<p>切换账号后，旧粉丝名单和比较明细会隐藏。重新读取即可查看当前账号。扫描中途换号或核对失败时保留原来的快照。</p>',
      '<p>アカウントを切り替えると旧フォロワー一覧と比較明細は非表示になり、再読込で現在のアカウントを表示します。スキャン途中で切替や検証失敗が起きた場合は元のスナップショットを保持します。</p>',
      '<p>Switching accounts hides the previous follower list and diff details until you rescan the current account. If an account switch or verification fails mid-scan, the previous snapshot is preserved.</p>'
    );
    const pageCopy = L(lang,
      '<p>大名单每组每页 50 条，可按昵称或 UID 跨页搜索、直接跳页。筛选不影响完整导出。</p>',
      '<p>大規模リストは各グループ 1 ページ 50 件で表示され、ニックネーム・UID の横断検索やページ指定移動に対応します。絞り込みは完全エクスポートに影響しません。</p>',
      '<p>Large lists paginate at 50 items per page per group, with cross-page search by nickname or UID and direct page jumps. Active filters do not affect full exports.</p>'
    );
    const loginWaitCopy = L(lang,
      '<p>从本机 B站打开的确认页即使写着「扫码登录」，也无需另扫。核对并确认后如未自动返回，请切回伴侣。要换登录方式，可点左上角「登录」→「停止并选择登录方式」。</p>',
      '<p>端末内の Bilibili アプリから開いた確認画面に「QR ログイン」と書かれていても再スキャンは不要です。承認後に自動で戻らない場合はコンパニオンへ手動で戻ってください。ログイン方式を変えるには左上の「ログイン」→「停止して方式を選択」を使います。</p>',
      '<p>Even if the confirmation screen opened from your local Bilibili app says "QR Login", no second scan is needed. After confirming, switch back to the companion app if it does not return automatically. To change login method, tap Login → Stop & choose login method.</p>'
    );
    const offlineCopy = L(lang,
      '<p>点 Android 伴侣顶部的“离线名单”，选取已保存的粉丝快照、比较结果或黑名单历史 JSON（最多 16 MiB）。按昵称或 UID 筛选，点一行打开主页。查看文件不会替换比较基准。</p>',
      '<p>Android コンパニオン上部の「オフライン一覧」から保存済みのフォロワースナップショット・比較結果・ブラックリスト履歴 JSON（最大 16 MiB）を開けます。ニックネームや UID で検索でき、閲覧しても比較基準は上書きされません。</p>',
      '<p>Tap "Offline List" at the top of the Android companion to open saved follower snapshots, diff results, or blocklist history JSON files (up to 16 MiB). Filter by nickname or UID and tap a row to open the profile without replacing your comparison baseline.</p>'
    );
    if (subId === 'android') {
      const releaseTag = project?.tag || 'LATEST';
      const knownVersion = /^v?\d+\.\d+\.\d+$/.test(releaseTag);
      const androidBehavior = releaseAtLeast(releaseTag, 0, 1, 11)
        ? L(lang,
            '<p>默认 Download 始终优先使用 Android MediaStore；Android 11+ 的所有文件访问仅在 MediaStore 失败时作为兼容回退，系统选择位置保存 JSON 不依赖该权限。</p>' +
            '<p>完整扫描会把本轮快照推进为下一轮比较基线；历史待处理变化单独保留，不再覆盖最新一轮 N-1 → N 比较。退出或换号不会删除历史快照和导出文件。</p>',
            '<p>既定の Download 保存は常に Android MediaStore を優先し、Android 11+ の全ファイルアクセス権は MediaStore 失敗時のフォールバックのみに使用します。システムピッカー保存はこの権限不要です。</p>' +
            '<p>完全スキャン完了時に今回のスナップショットが次回比較の基準へ進み、過去の未確定変化は分離保持されるため最新の N-1 → N 比較を上書きしません。終了やアカウント切替で履歴は削除されません。</p>',
            '<p>Default Download saves always prefer Android MediaStore first; Android 11+ All Files Access is only a compatibility fallback if MediaStore fails, and system picker saves do not need it.</p>' +
            '<p>A complete scan advances the current snapshot to become the next baseline while keeping historical pending changes separate so they never overwrite the latest N-1 → N diff. Logging out or switching accounts never deletes past snapshots or exports.</p>'
          )
        : knownVersion
          ? L(lang,
              '<p>当前公开正式 APK 为 ' + escapeHtml(releaseTag) + '。该版本仍保持原有 Download 存储分流和比较状态行为；0.1.11 的 MediaStore-first、原生保存超时恢复与 N-1 → N 滚动比较修复，需要安装同签名的 0.1.11 或更高正式 APK 后才生效。</p>',
              '<p>現在公開中の正式 APK は ' + escapeHtml(releaseTag) + ' です。0.1.11 の MediaStore 優先保存・タイムアウト復帰・N-1 → N ローリング比較の修正は、同署名の 0.1.11 以降へ更新後に有効になります。</p>',
              '<p>The currently published official APK is ' + escapeHtml(releaseTag) + '. The MediaStore-first save, timeout recovery, and N-1 → N rolling diff fixes from 0.1.11 take effect after upgrading to 0.1.11 or newer with the matching signature.</p>'
            )
          : L(lang,
              '<p>正在读取当前正式 APK 版本。版本信息就绪前，不提前宣称特定版本的修复已经生效。</p>',
              '<p>最新の正式 APK バージョンを読み込み中です。バージョン情報が確定するまで特定版の修正適用は表示しません。</p>',
              '<p>Loading the current official APK version. Version-specific fixes are not advertised until release metadata is ready.</p>'
            );
      return '<p class="content-kicker">BILIBILI / ANDROID / ' + escapeHtml(releaseTag) + '</p><h2>' +
        L(lang, '粉丝快照伴侣', 'フォロワースナップショット・コンパニオン', 'Follower Snapshot Companion') + '</h2>' +
        '<p>' + L(lang,
          'Android 10+ 独立伴侣。无需 root、ADB、Frida 或 Tampermonkey；在伴侣内登录后读取粉丝页并使用同一套快照逻辑。',
          'Android 10+ 向け単体コンパニオン。root・ADB・Frida・Tampermonkey 不要で、アプリ内ログイン後に同一のスナップショット比較ロジックを実行します。',
          'Standalone Android 10+ companion app. No root, ADB, Frida, or Tampermonkey required—sign in inside the companion and run the same snapshot and diff engine.'
        ) + '</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'bilibili', 'android', 'ANDROID APK', L(lang, '签名 Android 伴侣', '署名済み Android コンパニオン', 'Signed Android companion'), './downloads/bilibili/android', null, lang) +
        '</div>' +
        (releaseAtLeast(releaseTag, 0, 2, 3)
          ? L(lang,
              '<p><strong>在这台手机上登录：</strong>点「打开 B站 APP 登录」，在客户端确认后返回伴侣。已登录会直接进入粉丝页。</p>' +
              '<p>用另一台手机扫码？点左上角「登录」→「扫码 / 网页登录」。按 B站页面提示完成确认；如未自动返回，点「检查登录」，无需刷新二维码。</p>',
              '<p><strong>この端末でログイン：</strong>「Bilibili アプリでログイン」を押し、公式アプリで承認後にコンパニオンへ戻ります。ログイン済みならそのままフォロワー画面へ進みます。</p>' +
              '<p>別端末で QR スキャンする場合は左上の「ログイン」→「QR / Web ログイン」を選び、承認後に自動で戻らない場合は QR を更新せず「ログイン確認」を押してください。</p>',
              '<p><strong>Sign in on this phone:</strong> tap "Open Bilibili App Login", confirm in the official client, and return to the companion. If already signed in, you go straight to the follower list.</p>' +
              '<p>Scanning from another device? Tap Login → QR / Web Login. Follow the Bilibili prompts; if it does not return automatically, tap "Check Login" without refreshing the QR code.</p>'
            )
          : '') +
        (quickApp ? quickCopy + offlineCopy : '') +
        (releaseAtLeast(releaseTag, 0, 2, 4) ? returnCopy : '') +
        (releaseAtLeast(releaseTag, 0, 2, 5) ? accountCopy : '') +
        (releaseAtLeast(releaseTag, 0, 2, 6) ? pageCopy : '') +
        (releaseAtLeast(releaseTag, 0, 2, 7) ? loginWaitCopy : '') +
        androidBehavior + androidUpdateGuide(releaseTag, 'bilibili', lang);
    }
    if (subId === 'userscript') {
      return '<p class="content-kicker">BILIBILI / USERSCRIPT' + (scriptTag ? ' / ' + scriptTag : '') + '</p><h2>USERSCRIPT</h2>' +
        '<p>' + L(lang,
          '适用于 Chrome、Edge、Firefox 以及支持用户脚本扩展的手机浏览器。',
          'Chrome・Edge・Firefox およびユーザースクリプト拡張機能対応のモバイルブラウザで利用できます。',
          'Works on Chrome, Edge, Firefox, and mobile browsers that support userscript extensions.'
        ) + '</p><div class="download-stack">' +
        downloadCard(data, 'bilibili', 'userscript', 'BILIBILI USERSCRIPT', L(lang, 'Tampermonkey 用户脚本', 'Tampermonkey ユーザースクリプト', 'Tampermonkey userscript'), './downloads/bilibili/userscript', './downloads/bilibili-follower-snapshot.user.js', lang) +
        '</div>' +
        '<p>' + L(lang,
          '已安装并启用 Tampermonkey？点击“安装到油猴”，在插件打开的确认页点击“安装”。安装完成后打开自己的 B站空间，进入“粉丝快照”，读取并保存 JSON / CSV；以后可以导入旧快照比较。',
          'Tampermonkey を導入・有効化済みなら「Tampermonkey に導入」をクリックし、確認画面でインストールします。導入後に自分の Bilibili スペースを開き、「フォロワースナップショット」から JSON / CSV を保存・比較できます。',
          'Have Tampermonkey installed and enabled? Click "Install in Tampermonkey" and confirm installation. Then open your own Bilibili profile space, open the Follower Snapshot panel, save JSON / CSV snapshots, and import older ones later to compare.'
        ) + '</p>' +
        (quickScript ? quickCopy : '') +
        (releaseAtLeast(scriptTag, 0, 3, 3) ? returnCopy : '') +
        (releaseAtLeast(scriptTag, 0, 3, 4) ? accountCopy : '') +
        (releaseAtLeast(scriptTag, 0, 3, 5) ? pageCopy : '') +
        '<p>' + L(lang,
          '若只显示代码或下载文件，请检查油猴已启用并获准访问本站；Chrome / Edge 用户还需在扩展设置中允许用户脚本运行。也可用“下载脚本文件”，在油猴管理面板中导入。',
          'コード表示やダウンロードのみになる場合は Tampermonkey の有効化と本サイトへの権限を確認してください（Chrome / Edge では拡張設定でユーザースクリプト許可が必要です）。「スクリプトをダウンロード」から手動インポートも可能です。',
          'If clicking only opens raw code or downloads a file, verify Tampermonkey is enabled for this site and allow userscripts in Chrome/Edge extension settings. You can also download the script file and import it manually in Tampermonkey.'
        ) + '</p>';
    }
    if (subId === 'console') {
      const assets = project?.assets || {};
      const scriptUrl = assets.consoleScript
        ? (assets.consoleScript.download || assets.consoleScript.browser_download_url)
        : './downloads/bilibili-follower-snapshot-console.js';
      const textUrl = assets.consoleText
        ? (assets.consoleText.download || assets.consoleText.browser_download_url)
        : './downloads/bilibili-follower-snapshot-console.txt';
      return '<p class="content-kicker">BILIBILI / F12 CONSOLE</p><h2>F12 CONSOLE</h2>' +
        '<p>' + L(lang,
          '桌面浏览器临时运行入口，不安装扩展。先登录 B站并打开自己的个人空间，再打开开发者工具的 Console。',
          '拡張機能不要のデスクトップブラウザ向け一時実行方式です。Bilibili にログインして自分のスペースを開き、開発者ツールの Console を開いて実行します。',
          'No-extension desktop browser runner. Sign in to Bilibili, open your own profile space, and open DevTools Console.'
        ) + '</p>' +
        '<div class="quick-links">' +
        '<button class="terminal-copy-button" type="button" data-copy-url="' + escapeHtml(serviceUrl(scriptUrl)) + '" data-copy-fallback="' + escapeHtml(serviceUrl(textUrl)) + '">COPY FULL SCRIPT</button>' +
        '<a href="' + escapeHtml(serviceUrl(textUrl)) + '" target="_blank" rel="noreferrer">OPEN PLAIN TEXT ↗</a>' +
        '</div>' +
        L(lang,
          '<ol><li>按 F12，切换到 Console。</li><li>复制完整脚本并粘贴后回车运行。</li><li>读取并保存快照；需要比较时导入旧记录。</li></ol>',
          '<ol><li>F12 を押して Console タブを開きます。</li><li>スクリプト全文をコピーして貼り付け、Enter で実行します。</li><li>スナップショットを読み込んで保存し、比較時は過去ファイルを読み込みます。</li></ol>',
          '<ol><li>Press F12 and switch to the Console tab.</li><li>Copy the full script, paste it in, and press Enter.</li><li>Scan and save your snapshot; import an older file whenever you want to compare.</li></ol>'
        );
    }
    const quickPlatforms = [
      quickApp && L(lang, 'Android 伴侣', 'Android コンパニオン', 'Android Companion'),
      quickScript && L(lang, '油猴脚本', 'ユーザースクリプト', 'Userscript')
    ].filter(Boolean).join(' / ');
    return '<p class="content-kicker">BILIBILI / USAGE</p><h2>' + L(lang, '使用说明', '使い方ガイド', 'Usage Guide') + '</h2>' +
      (quickPlatforms ? '<h3>' + quickPlatforms + L(lang, '：关注和黑名单变化', '：フォロー・ブラックリスト変動', ': Follows & Blocklist Changes') + '</h3>' + L(lang,
        '<ol><li>首次读取后点“近 7 天关注”，按关注时间查看新粉丝和重新关注的人。没有时间的记录不在此列。再次读取后，可查看“本轮新增”和“取关候选”。</li>' +
        '<li>点“读取黑名单”建立基准。再次完整读取后，打开“黑名单记录”查看新增和移出。只比较同一账号的两次完整名单，不记录中间发生又撤销的变化。</li>' +
        '<li>点“一键导出黑名单”，核对完整后保存含 UID、昵称和主页的 CSV。需要保留变化历史时，选“存名单与历史 JSON”。这些操作不会改变拉黑关系。</li></ol>',
        '<ol><li>初回読込後に「直近 7 日間のフォロー」で新規・再フォローを確認でき、2 回目以降は「今回の新規」と「フォロー解除候補」を表示します。</li>' +
        '<li>「ブラックリスト読込」で基準を作成し、再度の完全読込後に「履歴」から追加・解除を確認できます（同一アカウントの完全読込同士を比較）。</li>' +
        '<li>「一括エクスポート」で UID・ニックネーム・URL を含む CSV を保存でき、変化履歴を残す場合は JSON 保存を選択します。ブロック状態自体は変更しません。</li></ol>',
        '<ol><li>After your first scan, open "Last 7 Days Follows" to review recent new and returning followers; after a second scan, check "New This Scan" and "Unfollow Candidates".</li>' +
        '<li>Scan your blocklist once to set a baseline, then open "Blocklist History" after another complete scan to see additions and removals on the same account.</li>' +
        '<li>Export a verified CSV containing UID, nickname, and profile URL, or save the full list + history JSON. None of these actions alter your block relationships.</li></ol>'
      ) : '') +
      (quickApp ? offlineCopy : '') +
      L(lang,
        '<h3>读取和保存快照</h3>' +
        '<ol>' +
        '<li><strong>底部固定面板。</strong>右下角“粉丝快照 ↑”随时展开，“向下收起 ↓”随时折叠；名单单独滚动，读取、保存、导入按钮固定可见。</li>' +
        '<li><strong>名单直接操作。</strong>点击昵称打开对方主页；每条记录均可复制 UID 或主页链接。Android 优先打开官方 B站 APP，未接收时打开网页。</li>' +
        '<li><strong>默认启动备份。</strong>每次启动读取一次，并依次把快照、账本及已有比较/待处理 JSON 保存到 Download。设置中可关闭，或选择仅手动、每日一次。手动保存仍遵循原选定目录。</li>' +
        '<li><strong>保留完整性判断。</strong>部分读取照常保存，但不把未返回的账号判为消失；只有已确认候选标记为关系消失。</li>' +
        '</ol>' +
        '<h3>Android 伴侣</h3><ol><li>安装并打开，首次进入可先选择保存目录。</li><li>使用应用提供的登录入口登录账号。</li><li>在快照面板读取，查看覆盖与完整性状态，保存本次结果或导入旧记录比较。</li></ol>' +
        '<h3>油猴脚本</h3><ol><li>启用 Tampermonkey 并安装脚本。</li><li>保持登录并打开自己的 B站空间。</li><li>读取后保存 JSON / CSV；以后导入旧快照比较。</li></ol>' +
        '<h3>F12 Console</h3><ol><li>桌面浏览器登录 B站并打开自己的个人空间。</li><li>按 F12 切换到 Console。</li><li>粘贴完整脚本并回车运行。</li></ol>' +
        '<p><strong>比较结果：</strong>只在两份快照都完整时给出精确差集。人数波动或读取不全时，证据不足的 UID 留待确认，未读到不等于已取关。</p>',
        '<h3>スナップショットの読込と保存</h3>' +
        '<ol>' +
        '<li><strong>下部固定パネル：</strong>右下のボタンで開閉でき、リストを独立スクロールしながら読込・保存・インポートボタンを常時操作できます。</li>' +
        '<li><strong>一覧から直接操作：</strong>ニックネームからプロフィールを開き、各行の UID や URL をコピーできます（Android は公式 Bilibili アプリを優先）。</li>' +
        '<li><strong>起動時自動バックアップ：</strong>起動時にスキャンして Download へ自動保存します（設定でオフ・手動のみ・1 日 1 回に変更可能）。</li>' +
        '<li><strong>完全性チェック：</strong>不完全な取得でも保存できますが、未取得の UID を誤って解除扱いせず、確認済み候補のみマークします。</li>' +
        '</ol>' +
        '<h3>Android コンパニオン</h3><ol><li>インストールして起動し、初回に保存先フォルダを選択します。</li><li>アプリ内のログイン入口からログインします。</li><li>スナップショットパネルで読み込み、結果を保存または過去データと比較します。</li></ol>' +
        '<h3>ユーザースクリプト</h3><ol><li>Tampermonkey を有効化してスクリプトをインストールします。</li><li>ログイン状態で自分の Bilibili スペースを開きます。</li><li>スキャン後に JSON / CSV を保存し、後から比較できます。</li></ol>' +
        '<h3>F12 Console</h3><ol><li>デスクトップブラウザで Bilibili にログインし自分のスペースを開きます。</li><li>F12 で Console タブへ切り替えます。</li><li>スクリプト全文を貼り付けて Enter で実行します。</li></ol>' +
        '<p><strong>比較結果について：</strong>双方のスナップショットが完全な場合のみ厳密な差分を算出します。未取得の UID は解除と断定せず確認待ちとして保持します。</p>',
        '<h3>Scanning & Saving Snapshots</h3>' +
        '<ol>' +
        '<li><strong>Docked bottom panel:</strong> expand or collapse anytime from the bottom-right toggle while keeping scan, save, and import controls pinned.</li>' +
        '<li><strong>Direct list actions:</strong> tap any nickname to open their profile or copy their UID/URL (Android prefers the official Bilibili app, falling back to web).</li>' +
        '<li><strong>Startup backup:</strong> automatically scans on launch and saves snapshots, ledger, and diff JSONs to Download (configurable to Off, Manual, or Daily).</li>' +
        '<li><strong>Integrity safeguards:</strong> partial scans still save safely without falsely marking unfetched accounts as unfollowed; only confirmed candidates are flagged.</li>' +
        '</ol>' +
        '<h3>Android Companion</h3><ol><li>Install and launch the app; optionally pick a save folder on first run.</li><li>Sign in using the built-in login flow.</li><li>Run a scan, verify completeness status, and save or compare against an earlier snapshot.</li></ol>' +
        '<h3>Userscript</h3><ol><li>Enable Tampermonkey and install the script.</li><li>Stay logged in and open your own Bilibili profile space.</li><li>Scan and save JSON / CSV snapshots, then import older snapshots anytime to diff.</li></ol>' +
        '<h3>F12 Console</h3><ol><li>Sign in to Bilibili on desktop and open your own profile space.</li><li>Press F12 and switch to Console.</li><li>Paste the full script and press Enter.</li></ol>' +
        '<p><strong>Diff accuracy:</strong> exact diffs are computed only when both snapshots are complete. When counts fluctuate or pages are incomplete, uncertain UIDs remain pending confirmation rather than being falsely marked as unfollowed.</p>'
      ) +
      '<div class="quick-links"><a href="#bilibili/android">ANDROID</a><a href="#bilibili/userscript">USERSCRIPT</a></div>';
  }

  if (programId === 'netease') {
    const releaseTag = data.releases?.projects?.netease?.tag || 'LATEST';
    const hasReadingList = releaseAtLeast(releaseTag, 2, 6, 0);
    if (subId === 'android-full') {
      return '<p class="content-kicker">NETEASE / ANDROID / ' + escapeHtml(releaseTag) + '</p><h2>ANDROID</h2>' +
        '<p>' + L(lang,
          'Android 8.0+ 完整版。日常登录、选择、比较和导出不需要电脑、Root 或 ADB。',
          'Android 8.0+ フル版。日常のログイン・選択・比較・エクスポートに PC・Root・ADB は不要です。',
          'Full Android 8.0+ build. Everyday login, playlist selection, diffing, and export require no PC, root, or ADB.'
        ) + '</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'netease', 'androidFull', L(lang, '完整版 APK', 'フル版 APK', 'Full APK'), L(lang, 'Android 8.0+ · 推荐', 'Android 8.0+ · 推奨', 'Android 8.0+ · Recommended'), './downloads/netease/android-full', null, lang) +
        '</div>' +
        (hasReadingList ? '<p>' + L(lang,
          '已有导出文件？无需重新登录，点“导入旧清单”打开找回清单。逐首点“网易云搜同名”，核对歌手和版本后手动加回歌单。下次点“继续找回”接着处理。',
          '既存のエクスポートがあれば再ログイン不要で「旧リスト読込」から復旧チェックリストを開けます。1 曲ずつ NetEase で同名検索し、歌手やバージョンを確認して手動で追加し、次回は「続きから再開」できます。',
          'Already have an export? Open the recovery checklist via "Import Previous List" without signing in again. Search matching titles on NetEase Cloud Music, confirm the artist/version before re-adding, and resume later with "Continue Recovery".'
        ) + '</p>' : '') +
        (releaseAtLeast(releaseTag, 2, 6, 3) ? '<p>' + L(lang,
          '长清单可点页码直接跳页，不会改动标记。若上次清单暂时读不到，点“重新读取”；若提示来源读取失败，请重新导入原 HTML。',
          '長いリストはページ番号クリックでマークを保ったまま移動できます。前回リストが読み込めない場合は「再読込」、ソース読込失敗時は元の HTML を再インポートしてください。',
          'Jump straight to any page in long lists without losing checkmarks. Tap Reload if the last list cannot be read temporarily, or re-import the original HTML if source loading fails.'
        ) + '</p>' : '') +
        (releaseAtLeast(releaseTag, 2, 6, 4) ? '<p>' + L(lang,
          '同一首歌要加回多张歌单？切到「按歌单」，选好来源再逐首标记。「按歌曲」保留原来的进度，两种模式独立保存。旧清单缺少歌单 ID 时请核对同名来源。',
          '同じ曲を複数プレイリストへ戻す場合は「プレイリスト別」へ切替えてソースごとにマークできます。「曲別」モードの進捗とは独立保存されます。',
          'Need to re-add the same track to multiple playlists? Switch to "By Playlist" to check off per source while keeping "By Track" progress saved independently.'
        ) + '</p>' : '') +
        androidUpdateGuide(releaseTag, 'netease', lang) +
        '<p>' + L(lang,
          'Android 11+ 可手动开启所有文件访问，也可继续用系统选择位置保存文件。',
          'Android 11+ では全ファイルアクセスを手動有効化するか、システムの保存先ピッカーをそのまま利用できます。',
          'On Android 11+, you may optionally grant All Files Access or keep saving through the system file picker.'
        ) + '</p>' +
        '<p>' + L(lang,
          '完整版可由用户主动启用刷新助手处理长久未打开的歌单。',
          'フル版では長く開いていないプレイリスト向けにリフレッシュ補助機能を手動で有効化できます。',
          'The full build includes an optional refresh helper for playlists that have not been opened recently.'
        ) + '</p>';
    }
    if (subId === 'windows') {
      return '<p class="content-kicker">NETEASE / WINDOWS / v2.5.1</p><h2>WINDOWS X64</h2>' +
        '<p>' + L(lang,
          '免安装 ZIP。解压后双击“一键导出.cmd”，或直接运行 bin/NeteaseDelistedExporter.exe；运行程序不依赖本机 Python。',
          'ポータブル ZIP。解凍後に「一键导出.cmd」または bin/NeteaseDelistedExporter.exe を実行するだけで、ローカル Python は不要です。',
          'Portable ZIP. Extract and double-click the launcher script or run bin/NeteaseDelistedExporter.exe directly—no local Python installation required.'
        ) + '</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'netease', 'windows', 'WINDOWS X64 ZIP', L(lang, 'Windows x64 · 免安装', 'Windows x64 · ポータブル', 'Windows x64 · Portable'), './downloads/netease/windows', null, lang) +
        '</div>';
    }
    if (subId === 'python') {
      return '<p class="content-kicker">NETEASE / PYTHON / v2.5.1</p><h2>PYTHON</h2>' +
        '<p>' + L(lang,
          'Windows、macOS、Linux 均可使用。便携 ZIP 解压后安装 requirements.txt；wheel 可直接由 pip 安装。',
          'Windows・macOS・Linux 対応。ZIP は解凍後に requirements.txt を導入、wheel は pip で直接インストールできます。',
          'Works on Windows, macOS, and Linux. Extract the portable ZIP and install requirements.txt, or install the wheel directly with pip.'
        ) + '</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'netease', 'python', 'PYTHON ZIP', L(lang, 'Python 3 · 跨平台', 'Python 3 · クロスプラットフォーム', 'Python 3 · Cross-platform'), './downloads/netease/python', null, lang) +
        downloadCard(data, 'netease', 'wheel', 'PYTHON WHEEL', 'py3-none-any', './downloads/netease/wheel', null, lang) +
        '</div>';
    }
    if (subId === 'netease-verify') {
      const project = data.releases && data.releases.projects ? data.releases.projects.netease : null;
      const assets = project && project.assets ? project.assets : {};
      function verificationLink(key, label) {
        const item = assets[key];
        if (!item) return '';
        const href = serviceUrl(item.download || item.browser_download_url);
        if (!href) return '';
        return '<a href="' + escapeHtml(href) + '" target="_blank" rel="noreferrer">' + escapeHtml(label) + ' ↗</a>';
      }
      return '<p class="content-kicker">NETEASE / VERIFY / ANDROID ' + escapeHtml(data.releases?.projects?.netease?.tag || 'LATEST') + '</p><h2>' +
        L(lang, '清单与签名', 'マニフェスト・署名', 'Manifest & Signatures') + '</h2>' +
        '<p>' + L(lang,
          '公开资料只包含发布清单、SHA-256 与公钥/验证记录，不包含签名私钥或密码。',
          '公開資料にはリリースマニフェスト・SHA-256・公開証明書と検証記録のみが含まれ、秘密鍵やパスワードは含まれません。',
          'Public verification assets contain only the release manifest, SHA-256 sums, public certificate, and verification record—never private signing keys or passwords.'
        ) + '</p>' +
        '<div class="quick-links">' +
        verificationLink('manifest','RELEASE_MANIFEST.json') +
        verificationLink('sums','SHA256SUMS.txt') +
        verificationLink('cert', L(lang, '公开上传证书', '公開アップロード証明書', 'Public Upload Certificate')) +
        verificationLink('signature', L(lang, '签名验证记录', '署名検証記録', 'Signature Verification Record')) +
        '</div>';
    }
    return '<p class="content-kicker">NETEASE / USAGE</p><h2>' + L(lang, '使用说明', '使い方ガイド', 'Usage Guide') + '</h2>' +
      (hasReadingList ? L(lang,
        '<h3>Android：下架曲目找回清单</h3><ol>' +
        '<li>已有导出文件时，点“导入旧清单”，优先选曲目 CSV 或本次快照.json。也支持找回清单 HTML 和阅读版 TXT；TXT 仅供按曲名查找。ZIP 请先解压。</li>' +
        '<li>新导出后点“查看下架曲目”。若选择只导出新增下架，清单也只列本次新增。勾选 HTML 可另存一份离线清单。</li>' +
        '<li>按歌单、歌名或歌手筛选，点“网易云搜同名”。搜索不会改动歌单。同名歌曲可能有多个版本，核对歌手和专辑后再手动添加。</li>' +
        '<li>回到清单，点“已添加”看下一首，暂时找不到的点“稍后”。下次从首页点“继续找回”，即可接着处理本机最近一份非空清单。</li>' +
        '</ol>',
        '<h3>Android：配信停止曲の復旧チェックリスト</h3><ol>' +
        '<li>既存エクスポートがある場合は「旧リスト読込」から CSV またはスナップショット JSON（ほか HTML / TXT）を読み込めます（ZIP は先に解凍）。</li>' +
        '<li>新規エクスポート後に「配信停止曲を見る」を開きます。HTML をチェックするとオフライン用チェックリストも保存されます。</li>' +
        '<li>プレイリスト・曲名・歌手で絞り込み、「NetEase で同名検索」から歌手やアルバムを確認して手動で再追加します。</li>' +
        '<li>リストへ戻って「追加済み」または「後で」を選び、次回はホームの「続きから再開」で途中から続行できます。</li>' +
        '</ol>',
        '<h3>Android: Delisted Track Recovery Checklist</h3><ol>' +
        '<li>If you already have an export, tap "Import Previous List" and select the track CSV or snapshot JSON (HTML checklist and TXT are also supported; extract ZIP files first).</li>' +
        '<li>After a fresh export, tap "View Delisted Tracks". Checking HTML also saves an offline checklist copy.</li>' +
        '<li>Filter by playlist, track, or artist and tap "Search on NetEase". Searching never modifies playlists; verify artist and album before re-adding manually.</li>' +
        '<li>Mark tracks as Added or Later, and tap "Continue Recovery" on the home screen next time to resume your latest list.</li>' +
        '</ol>'
      ) : '') +
      L(lang,
        '<p>TXT 按来源歌单分组：歌单名称只写一次，下面只列完整曲名；CSV / JSON 保留完整字段。支持 Android、Windows、Python、固定基准和仅新增下架。</p>' +
        '<h3>Android：日常无需 Root / ADB</h3><ol>' +
        '<li>普通用户安装完整版 APK；日常登录、选择、比较和导出不需要电脑、Root 或 ADB。</li>' +
        '<li>打开“网易云登录页”，完成登录后返回工具并点“检查登录”。</li>' +
        '<li>选择歌单范围、曲目范围与重复策略；默认精确去重并保留全部来源歌单。</li>' +
        '<li>勾选 TXT、CSV、JSON，选择普通文件、ZIP 或两者，并确认保存位置。</li>' +
        '</ol>' +
        '<h3>Windows x64</h3><ol>' +
        '<li>解压 ZIP 并保留目录结构。</li><li>双击“一键导出.cmd”，或运行 bin/NeteaseDelistedExporter.exe。</li>' +
        '<li>按菜单选择歌单、曲目、重复策略和 baseline 模式；直接回车采用默认去重。</li>' +
        '<li>完整刷新已下架侧栏时需要连接 Android 并启用 ADB；仅读取当前曲目或缓存时可不连接。</li>' +
        '</ol>' +
        '<h3>Python ZIP / wheel</h3><ol>' +
        '<li>ZIP：python -m pip install -r requirements.txt，然后 python run.py。</li>' +
        '<li>wheel：python -m pip install 下载的 .whl，然后使用 netease-playlist-exporter。</li>' +
        '</ol>' +
        '<h3>v2.5.1 基准版本</h3><ol>' +
        '<li>“对比设置”列出每一次完整结果，并标注“上次完整”和“默认固定”。</li>' +
        '<li>可选择任意完整版本作为本次比较基准，也可导出所选基准 JSON。</li>' +
        '<li>设为默认固定后，日常完整运行不会覆盖它，直到再次明确设置。</li>' +
        '<li>可只导出相对所选或默认固定基准的新下架曲目。</li>' +
        '</ol>' +
        '<p><strong>完整性保护：</strong>不完整采集不会新增完整版本，也不会替换“上次完整”或默认固定基准。</p>',
        '<p>TXT はプレイリスト別に曲名のみを整理し、CSV / JSON は全フィールドを保持します。Android・Windows・Python・固定基準・新規配信停止のみの出力に対応します。</p>' +
        '<h3>Android：日常利用は Root / ADB 不要</h3><ol>' +
        '<li>フル版 APK をインストールすれば、ログイン・選択・比較・出力を端末単体で完結できます。</li>' +
        '<li>「NetEase ログイン」完了後に戻って「ログイン確認」を押します。</li>' +
        '<li>プレイリスト範囲・対象曲・重複ルールを選択します（既定は厳密重複排除＋全ソース保持）。</li>' +
        '<li>TXT / CSV / JSON と保存形式（通常ファイル・ZIP）を選んで出力します。</li>' +
        '</ol>' +
        '<h3>Windows x64</h3><ol>' +
        '<li>フォルダ構成を保ったまま ZIP を解凍します。</li><li>「一键导出.cmd」または bin/NeteaseDelistedExporter.exe を実行します。</li>' +
        '<li>メニューで対象と基準モードを選びます（Enter で既定の重複排除）。</li>' +
        '<li>配信停止サイドバーの完全更新時のみ ADB 接続が必要で、通常取得・キャッシュ読込は接続不要です。</li>' +
        '</ol>' +
        '<h3>Python ZIP / wheel</h3><ol>' +
        '<li>ZIP：<code>python -m pip install -r requirements.txt</code> 実行後に <code>python run.py</code>。</li>' +
        '<li>wheel：<code>python -m pip install &lt;file&gt;.whl</code> 実行後に <code>netease-playlist-exporter</code>。</li>' +
        '</ol>' +
        '<h3>v2.5.1 比較基準（Baseline）</h3><ol>' +
        '<li>「比較設定」に過去の完全スナップショット一覧と「前回完全」「既定固定」を表示します。</li>' +
        '<li>任意の完全版を基準に選択でき、基準 JSON のエクスポートも可能です。</li>' +
        '<li>既定固定に設定すると、明示的に変更するまで日常の完全実行で上書きされません。</li>' +
        '<li>選択基準からの新規配信停止曲だけを出力できます。</li>' +
        '</ol>' +
        '<p><strong>完全性保護：</strong>不完全な取得結果は完全版として登録されず、比較基準も上書きされません。</p>',
        '<p>TXT groups track titles cleanly under each source playlist, while CSV and JSON preserve every field. Supports Android, Windows, Python, pinned baselines, and newly-delisted-only exports.</p>' +
        '<h3>Android: No Root or ADB Needed</h3><ol>' +
        '<li>Install the full APK; daily sign-in, selection, comparison, and export run entirely on-device.</li>' +
        '<li>Sign in on the NetEase login page, return to the app, and tap "Check Login".</li>' +
        '<li>Choose playlist scope, track scope, and deduplication policy (exact dedup keeping all source playlists by default).</li>' +
        '<li>Select TXT, CSV, JSON, plain files or ZIP, and pick your save location.</li>' +
        '</ol>' +
        '<h3>Windows x64</h3><ol>' +
        '<li>Extract the ZIP keeping its directory structure intact.</li><li>Double-click the launcher script or run bin/NeteaseDelistedExporter.exe.</li>' +
        '<li>Follow the prompts for playlist scope, dedup, and baseline mode (press Enter for defaults).</li>' +
        '<li>Android ADB is only needed for a full delisted-sidebar refresh; reading current tracks or cache works offline from ADB.</li>' +
        '</ol>' +
        '<h3>Python ZIP / wheel</h3><ol>' +
        '<li>ZIP: run <code>python -m pip install -r requirements.txt</code>, then <code>python run.py</code>.</li>' +
        '<li>wheel: run <code>python -m pip install &lt;file&gt;.whl</code>, then run <code>netease-playlist-exporter</code>.</li>' +
        '</ol>' +
        '<h3>v2.5.1 Baselines</h3><ol>' +
        '<li>Comparison Settings lists every complete snapshot, marking "Last Complete" and "Pinned Default".</li>' +
        '<li>Pick any complete snapshot as your diff baseline or export it as JSON.</li>' +
        '<li>Once pinned as default, routine complete runs will not overwrite it until you change it explicitly.</li>' +
        '<li>Export only tracks newly delisted relative to your chosen or pinned baseline.</li>' +
        '</ol>' +
        '<p><strong>Integrity guard:</strong> incomplete captures never create a complete baseline and never overwrite Last Complete or Pinned Default.</p>'
      );
  }

  function renderIntegrityBlock(label, manifest, verification, sums) {
    if (!manifest || !manifest.releases || !manifest.releases.length) return '';
    const latest = manifest.releases.find(function(item) {
      return item.versionName === manifest.latestVersion;
    }) || manifest.releases[0];
    const signer = latest.signingCertificateSha256 || latest.signerCertificateSha256;
    const splitRows = Object.entries(latest.splits || {}).map(function(entry) {
      const name = entry[0];
      const item = entry[1];
      return '<tr><td>' + escapeHtml(name) + '</td><td>' + escapeHtml(String(item.length || '')) + '</td><td><code>' + escapeHtml(item.sha256 || '') + '</code></td></tr>';
    }).join('');
    return '<section class="integrity-block">' +
      '<h3>' + escapeHtml(label) + '</h3>' +
      '<p><strong>PACKAGE</strong> ' + escapeHtml(manifest.packageName || '') + '</p>' +
      '<p><strong>VERSION</strong> ' + escapeHtml(latest.versionName || '') + ' / ' + escapeHtml(String(latest.versionCode || '')) + '</p>' +
      '<p><strong>XAPK</strong> ' + escapeHtml(String(latest.length || '')) + ' bytes</p>' +
      '<p class="integrity-hash"><strong>SHA-256</strong> <code>' + escapeHtml(latest.sha256 || '') + '</code></p>' +
      (signer ? '<p class="integrity-hash"><strong>SIGNING CERT</strong> <code>' + escapeHtml(signer) + '</code></p>' : '') +
      '<div class="integrity-table-wrap"><table class="integrity-table"><thead><tr><th>SPLIT</th><th>BYTES</th><th>SHA-256</th></tr></thead><tbody>' + splitRows + '</tbody></table></div>' +
      (verification ? '<details class="terminal-details"><summary>VERIFICATION RECORD</summary><pre><code>' + escapeHtml(JSON.stringify(verification, null, 2)) + '</code></pre></details>' : '') +
      (sums ? '<details class="terminal-details"><summary>SHA256SUMS</summary><pre><code>' + escapeHtml(sums) + '</code></pre></details>' : '') +
      '</section>';
  }

  if (programId === 'pixiv') {
    const project = data.releases?.projects?.pixiv;
    // The rolling GitHub release keeps the original tag, not the APK version.
    const releaseTag = /\bPixEz Pulse (v\d+\.\d+\.\d+)\b/.exec(project?.name)?.[1] || project?.tag || 'v1.0.0';
    const scriptInstallUrl = serviceUrl('./downloads/pixtag-companion.user.js');
    const scriptRawUrl = serviceUrl('./downloads/pixiv/userscript');
    if (subId === 'android') {
      return '<p class="content-kicker">PIXIV / PIXEZ PULSE / ' + escapeHtml(releaseTag) + ' · GNU GPL v3.0</p><h2>' +
        L(lang, 'PixEz Pulse — 基于开源 PixEz 的全量标签共现客户端', 'PixEz Pulse — オープンソース PixEz ベースの全量タグ共起クライアント', 'PixEz Pulse — Full Tag Co-occurrence Client Based on Open-Source PixEz') + '</h2>' +
        '<p>' + L(lang,
          '基于开源项目 <a href="https://github.com/Notsfsssf/pixez-flutter" target="_blank" rel="noopener noreferrer">Notsfsssf/pixez-flutter</a>（GNU GPL v3.0）修改，完整保留原生 Pixiv 登录（Chrome Custom Tab / 兼容代理 / Token）、ECH 网络直连、高清看图器与搜索联想，并集成全量标签共现排行、角色头像拓扑图、词表、搜源、收集篮与 CSV/JSON 导出。',
          'オープンソースの <a href="https://github.com/Notsfsssf/pixez-flutter" target="_blank" rel="noopener noreferrer">Notsfsssf/pixez-flutter</a>（GNU GPL v3.0）をベースに改修。ネイティブ Pixiv ログイン・ECH 直結・高画質ビューアー・検索サジェストを保持しつつ、全量タグ共起ランキング・キャラアイコン共起グラフ・辞書・出典検索・バスケット・CSV/JSON エクスポートを統合しています。',
          'Modified from open-source <a href="https://github.com/Notsfsssf/pixez-flutter" target="_blank" rel="noopener noreferrer">Notsfsssf/pixez-flutter</a> (GNU GPL v3.0). Keeps native Pixiv login, ECH direct connect, HD viewer, and search autocomplete while adding full tag co-occurrence rankings, character avatar graphs, tag glossary, source lookup, collection basket, and CSV/JSON export.'
        ) + '</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'pixiv', 'android', 'PIXEZ PULSE ANDROID APK', L(lang, 'Android Universal APK · PixEz Pulse (GPL-3.0) · 默认纸张主题', 'Android 汎用 APK · PixEz Pulse (GPL-3.0) · 既定ペーパーテーマ', 'Android Universal APK · PixEz Pulse (GPL-3.0) · Paper theme default'), './downloads/pixiv/android', null, lang) +
        downloadCard(data, 'pixiv', 'source', L(lang, 'GPL-3.0 对应开源源码包 (.tar.gz)', 'GPL-3.0 対応オープンソースアーカイブ (.tar.gz)', 'GPL-3.0 Corresponding Source (.tar.gz)'), L(lang, '依 GNU GPL v3.0 第 5/6 条随安装包同渠道提供完整客户端对应源码、LICENSE 与 CHANGES.md 修改说明', 'GNU GPL v3.0 第 5/6 条に基づき APK と同経路で対応ソース・LICENSE・CHANGES.md を配布', 'Corresponding client source, LICENSE, and CHANGES.md provided alongside the binary under GNU GPL v3.0 §§5–6'), './downloads/pixiv/source', null, lang) +
        '<article class="download-card"><h3>' + L(lang, 'TAMPERMONKEY 油猴脚本', 'TAMPERMONKEY ユーザースクリプト', 'TAMPERMONKEY USERSCRIPT') + '</h3><p>' + L(lang,
          '在 Pixiv (/tags/ 与 /search?q= 全格式链接) 右侧内嵌档案风全量共现抽屉，并自动将已登录 Chrome 会话同步给网页版终端。',
          'Pixiv（/tags/ および /search?q= 全形式 URL）の右側に共起ドロワーを埋め込み、ログイン済み Chrome セッションを Web 端末へ自動連携します。',
          'Embeds a full co-occurrence drawer on Pixiv (/tags/ and /search?q= pages) and automatically bridges your signed-in Chrome session to the Web Terminal.'
        ) + '</p>' +
        '<div class="quick-links">' +
        '<button class="terminal-copy-button" type="button" data-copy-url="' + escapeHtml(scriptInstallUrl) + '" data-copy-fallback="' + escapeHtml(scriptRawUrl) + '">' + L(lang, '一键复制油猴脚本', 'スクリプトをコピー', 'Copy Userscript') + '</button>' +
        '<a class="download-button" href="' + escapeHtml(scriptInstallUrl) + '">' + escapeHtml(ui.installUserscript) + '</a>' +
        '<a href="' + escapeHtml(scriptRawUrl) + '">' + escapeHtml(ui.downloadScript) + '</a>' +
        '</div></article>' +
        '<article class="download-card"><h3>' + L(lang, 'PIXEZ PULSE 网页版在线入口', 'PIXEZ PULSE Web オンライン端末', 'PIXEZ PULSE WEB TERMINAL') + '</h3><p>' + L(lang,
          '无需安装客户端，直接在浏览器使用全量历史页面采样、Danbooru 角色/属性/作品分类排行、角色头像气泡拓扑图与保存图片。',
          'アプリ不要でブラウザから全ページサンプリング、Danbooru キャラ・属性・作品別集計、キャラアイコンバブル図と PNG 保存を利用できます。',
          'Use full history page sampling, Danbooru character/attribute/work categorization, avatar bubble topology graphs, and PNG export directly in your browser.'
        ) + '</p>' +
        '<p class="meta-line">madeinmagius-site.pages.dev/pixez/</p>' +
        '<a class="download-button" href="./pixez/" target="_blank" rel="noopener noreferrer">' + L(lang, '打开网页版入口 ↗', 'Web 端末を開く ↗', 'Open Web Terminal ↗') + '</a></article>' +
        '</div>' +
        '<p class="meta-line">' + L(lang,
          '开源协议声明：Android 客户端及其对应源码整体依据 GNU GPL v3.0 授权（上游版权归 perol_notsf 及 PixEz 贡献者，修改部分版权归 MadeInMagius / HiiragiNemu）。二次分发须保留全部版权声明与 GPL-3.0 协议并提供对应源码。',
          'ライセンス表記：Android クライアントおよび対応ソースは GNU GPL v3.0 に基づき配布されます（上流著作権：perol_notsf および PixEz 貢献者、改変部：MadeInMagius / HiiragiNemu）。再配布時は著作権表示・GPL-3.0 および対応ソースの提供が必要です。',
          'Licence notice: the Android client and corresponding source are licensed under GNU GPL v3.0 (upstream copyright perol_notsf & PixEz contributors; modifications copyright MadeInMagius / HiiragiNemu). Redistributions must retain all notices, GPL-3.0 terms, and corresponding source.'
        ) + '</p>';
    }
    if (subId === 'userscript') {
      return '<p class="content-kicker">PIXIV / USERSCRIPT</p><h2>' + L(lang, '油猴脚本一键复制与安装', 'ユーザースクリプトのコピー・導入', 'Userscript Copy & Install') + '</h2>' +
        '<p>' + L(lang,
          '适用于 Chrome、Edge、Firefox 及支持 Tampermonkey / Violentmonkey 的移动端浏览器。安装后可在 Pixiv 搜索页直接展开共现排行，并自动桥接 Chrome 登录态。',
          'Chrome・Edge・Firefox および Tampermonkey / Violentmonkey 対応モバイルブラウザで利用可能。Pixiv 検索ページで共起ランキングを開き、Chrome ログイン状態を自動連携します。',
          'Works in Chrome, Edge, Firefox, and mobile browsers with Tampermonkey or Violentmonkey. Opens co-occurrence rankings directly on Pixiv search pages and bridges your Chrome session.'
        ) + '</p>' +
        '<div class="quick-links">' +
        '<button class="terminal-copy-button" type="button" data-copy-url="' + escapeHtml(scriptInstallUrl) + '" data-copy-fallback="' + escapeHtml(scriptRawUrl) + '">' + L(lang, '一键复制完整油猴脚本', 'スクリプト全文をコピー', 'Copy Full Userscript') + '</button>' +
        '<a href="' + escapeHtml(scriptInstallUrl) + '" target="_blank" rel="noreferrer">' + L(lang, '打开脚本源码 ↗', 'スクリプトソースを開く ↗', 'Open Script Source ↗') + '</a>' +
        '</div>' +
        '<div class="download-stack">' +
        downloadCard(data, 'pixiv', 'userscript', 'PIXEZ PULSE USERSCRIPT', L(lang, 'Tampermonkey 用户脚本 (.user.js)', 'Tampermonkey ユーザースクリプト (.user.js)', 'Tampermonkey userscript (.user.js)'), './downloads/pixiv/userscript', './downloads/pixtag-companion.user.js', lang) +
        '</div>' +
        L(lang,
          '<ol><li>点击上方“一键复制完整油猴脚本”，打开 Tampermonkey 管理面板新建脚本粘贴保存；或直接点击“安装到油猴”。</li>' +
          '<li>打开 Pixiv 任意标签页 (<code>pixiv.net/tags/...</code>) 或常规搜索页 (<code>pixiv.net/search?q=...</code>) 即可自动采样共现标签。</li>' +
          '<li>同时打开本站网页版终端时，脚本会自动同步您已登录的 Chrome Pixiv 会话。</li></ol>',
          '<ol><li>上の「スクリプト全文をコピー」で Tampermonkey に新規貼付して保存するか、「Tampermonkey に導入」から直接インストールします。</li>' +
          '<li>Pixiv のタグページ (<code>pixiv.net/tags/...</code>) や検索ページ (<code>pixiv.net/search?q=...</code>) を開くと自動で共起タグをサンプリングします。</li>' +
          '<li>本サイトの Web 端末を同時に開くと、ログイン済みの Chrome Pixiv セッションが自動同期されます。</li></ol>',
          '<ol><li>Copy the full script into a new Tampermonkey script and save, or click "Install in Tampermonkey" directly.</li>' +
          '<li>Open any Pixiv tag page (<code>pixiv.net/tags/...</code>) or search page (<code>pixiv.net/search?q=...</code>) to sample co-occurring tags automatically.</li>' +
          '<li>When the Web Terminal is also open, the userscript automatically syncs your signed-in Chrome Pixiv session.</li></ol>'
        );
    }
    if (subId === 'webapp') {
      return '<p class="content-kicker">PIXIV / WEB TERMINAL</p><h2>' + L(lang, 'PIXEZ PULSE 网页版在线终端', 'PIXEZ PULSE Web オンライン端末', 'PIXEZ PULSE WEB TERMINAL') + '</h2>' +
        '<p>' + L(lang,
          '内置全量历史页面流式采样、角色/属性/作品独立分类统计、Danbooru 英文词条映射、角色头像气泡共现拓扑图（支持一键保存 PNG 图片）以及纸张/明亮/护眼/夜间/冷辉 5 套可固定/悬浮切换主题。',
          '全履歴ページのストリーミング集計、キャラ・属性・作品別分類、Danbooru 英語タグ対応、キャラアイコンバブル共起グラフ（PNG 保存対応）、および 5 種類の切替テーマを搭載しています。',
          'Features streaming full-history sampling, separate character/attribute/work categories, Danbooru English tag mapping, character avatar bubble topology graphs with one-click PNG export, and 5 switchable themes.'
        ) + '</p>' +
        '<div class="download-stack">' +
        '<article class="download-card"><h3>PIXEZ PULSE WEB TERMINAL v4.1</h3>' +
        '<p>' + L(lang,
          '支持纯标签、<code>/search?q=</code> 与 <code>/tags/</code> 全格式链接，内置 Pixiv 联想补全。',
          'タグ単体・<code>/search?q=</code>・<code>/tags/</code> の全形式に対応し、Pixiv 検索補完を内蔵しています。',
          'Supports raw tags as well as full <code>/search?q=</code> and <code>/tags/</code> URLs, with built-in Pixiv tag autocomplete.'
        ) + '</p>' +
        '<p class="meta-line">./pixez/</p>' +
        '<a class="download-button" href="./pixez/" target="_blank" rel="noopener noreferrer">' + L(lang, '打开网页版入口 ↗', 'Web 端末を開く ↗', 'Open Web Terminal ↗') + '</a>' +
        '</article></div>';
    }
    return '<p class="content-kicker">PIXIV / USAGE</p><h2>' + L(lang, '使用说明', '使い方ガイド', 'Usage Guide') + '</h2>' +
      '<h3>' + L(lang, '全格式链接与全量历史采样', '全形式 URL・全履歴サンプリング', 'Full URL Parsing & History Sampling') + '</h3>' +
      L(lang,
        '<ol><li>搜索框支持直接输入标签名（如 <code>オリジナル</code>）或粘贴完整的 <code>https://www.pixiv.net/search?q=...</code> 与 <code>https://www.pixiv.net/tags/.../artworks</code> 链接，输入时自动展开 Pixiv 标签补全候选项。</li>' +
        '<li>采样深度可选 <code>3页</code> 至 <code>100页</code> 或 <code>全部页</code>，实时流式翻页并计算共现频次、占比与独立画师数。</li>' +
        '<li>支持切换仅看 <strong>角色</strong>、<strong>属性</strong>、<strong>作品</strong>、<strong>元标签</strong>，并在拓扑图中将角色节点渲染为角色头像气泡并导出 PNG 图片。</li></ol>',
        '<ol><li>検索欄にはタグ名（例：<code>オリジナル</code>）のほか <code>https://www.pixiv.net/search?q=...</code> や <code>https://www.pixiv.net/tags/.../artworks</code> の URL をそのまま貼り付けでき、入力中に Pixiv タグ候補を補完します。</li>' +
        '<li>サンプリング深度は <code>3ページ</code>〜<code>100ページ</code> または <code>全ページ</code> を選択でき、共起回数・割合・ユニーク投稿者数をリアルタイム集計します。</li>' +
        '<li><strong>キャラクター</strong>・<strong>属性</strong>・<strong>作品</strong>・<strong>メタタグ</strong>の絞り込みや、キャラアイコンバブル図の PNG エクスポートに対応しています。</li></ol>',
        '<ol><li>Enter any tag name (e.g. <code>オリジナル</code>) or paste a full <code>https://www.pixiv.net/search?q=...</code> or <code>https://www.pixiv.net/tags/.../artworks</code> URL; Pixiv autocomplete appears as you type.</li>' +
        '<li>Choose sampling depth from <code>3 pages</code> to <code>100 pages</code> or <code>All pages</code> to stream pages and calculate co-occurrence counts, shares, and unique artists live.</li>' +
        '<li>Filter by <strong>Character</strong>, <strong>Attribute</strong>, <strong>Work</strong>, or <strong>Meta</strong> tags, render character nodes as avatar bubbles, and export the topology graph as PNG.</li></ol>'
      ) +
      '<div class="quick-links"><a href="#pixiv/android">ANDROID APK</a><a href="#pixiv/userscript">USERSCRIPT</a><a href="./pixez/" target="_blank" rel="noopener noreferrer">WEB TERMINAL ↗</a></div>';
  }

  if (programId === 'exedra') {
    const assets = data.releases?.projects?.exedra?.assets || {};
    const separate = data.integrity?.separateTools;
    const version = key => assets[key]?.name?.match(/\d+\.\d+\.\d+/)?.[0] || '';
    const link = (key, route, label) => {
      const file = assets[key] || {};
      const url = serviceUrl(file.download || file.browser_download_url || './downloads/exedra/' + route);
      return '<a href="' + escapeHtml(url) + '">' + escapeHtml(label + ' ' + version(key)) + '</a>';
    };
    if (subId === 'exedra-downloads') {
      return '<p class="content-kicker">EXEDRA TW / JP / DOWNLOADS</p><h2>' +
        L(lang, '原版客户端与安装工具', '公式クライアント・導入ツール', 'Original Clients & Installer Tools') + '</h2>' +
        '<p>' + L(lang,
          '按区服下载 XAPK。安装和启动实测请看对应教程。升级前请确认账号已绑定，保留原应用和数据。',
          '地域別に公式 XAPK をダウンロードできます。導入と起動検証は各ガイドを参照してください。更新前にアカウント連携を確認し、既存アプリとデータを保持してください。',
          'Download the official XAPK for your region. See the guides for installation and launch verification. Confirm your account is linked before upgrading, and keep the existing app and data intact.'
        ) + '</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'exedra', 'twXapk', 'TW ' + version('twXapk') + ' XAPK', L(lang, '台服原版完整 XAPK', '台湾版公式フル XAPK', 'TW original full XAPK'), './downloads/exedra/tw-xapk', null, lang) +
        downloadCard(data, 'exedra', 'jpXapk', 'JP ' + version('jpXapk') + ' XAPK', L(lang, '日服原版完整 XAPK', '日本版公式フル XAPK', 'JP original full XAPK'), './downloads/exedra/jp-xapk', null, lang) +
        downloadCard(data, 'exedra', 'tools', 'TW / JP TOOLS ' + version('tools'), separate
          ? L(lang, '历史工具，内置清单早于以上原包。1.4.4 尚未公开发布。', '旧版ツール（内蔵マニフェストは上記パッケージより前の版です。1.4.4 は未公開）。', 'Legacy tools archive (bundled manifest predates the packages above; 1.4.4 not yet released).')
          : L(lang, '安装与升级工具', '導入・更新ツール', 'Install & upgrade tools'), './downloads/exedra/tools', null, lang) +
        '</div><div class="quick-links">' +
        '<a href="#home/tw-mumu">' + L(lang, '台服 MuMu 教程', '台湾版 MuMu ガイド', 'TW MuMu Guide') + '</a>' +
        '<a href="#home/tw-phone">' + L(lang, '台服手机教程', '台湾版スマホガイド', 'TW Phone Guide') + '</a>' +
        '<a href="#home/jp-android">' + L(lang, '日服教程', '日本版ガイド', 'JP Guide') + '</a>' +
        '<a href="#home/integrity">' + L(lang, '版本与校验', 'バージョン・検証', 'Versions & Hashes') + '</a>' +
        '<a href="https://mme.so-net.tw/" target="_blank" rel="noreferrer">TW OFFICIAL ↗</a>' +
        '<a href="https://www.madoka-exedra.com/" target="_blank" rel="noreferrer">JP OFFICIAL ↗</a>' +
        '</div>';
    }
    if (subId === 'integrity') {
      const files = data.integrity && data.integrity.files ? data.integrity.files : {};
      return '<p class="content-kicker">EXEDRA / INTEGRITY</p><h2>' + L(lang, '校验与验证记录', 'ハッシュ・検証記録', 'Integrity & Verification Records') + '</h2>' +
        '<p>' + L(lang,
          '按下方版本号核对原包、签名证书和三个分包。文件校验通过只说明文件一致，启动实测见对应教程。',
          '以下のバージョンで元パッケージ・署名証明書・3 分割 APK を照合できます。ハッシュ一致はファイル同一性の証明であり、実機起動記録は各ガイドを参照してください。',
          'Verify the package, signing certificate, and all three split APKs against the hashes below. Matching hashes prove file integrity; see the guides for launch test records.'
        ) + '</p>' +
        renderIntegrityBlock('TW ORIGINAL CLIENT', files.twManifest && files.twManifest.content, files.twVerification && files.twVerification.content, files.twSums && files.twSums.content) +
        renderIntegrityBlock('JP ORIGINAL CLIENT', files.jpManifest && files.jpManifest.content, files.jpVerification && files.jpVerification.content, files.jpSums && files.jpSums.content) +
        '<div class="quick-links"><a href="./data/exedra-integrity.json" target="_blank" rel="noreferrer">RAW INTEGRITY JSON ↗</a></div>';
    }
    if (subId === 'troubleshoot') {
      return '<p class="content-kicker">EXEDRA / HELP</p><h2>TROUBLESHOOT</h2>' +
        L(lang,
          '<h3>没有台区或日区 Google 账号，也能下载安装吗？</h3>' +
          '<p>公开下载与原版 split 安装不要求 Google Play 账号改区。TW 与 JP 都从发布资产获取完整 XAPK；游戏登录和服务状态在启动后单独判断。</p>' +
          '<h3>游戏提示“应用程序已推出新版本”</h3>' +
          '<p>这是 Android 客户端升级提示。下载当前 XAPK 后原位升级，不要重新安装旧版，也不要先清除游戏资料。</p>' +
          '<h3>以前教程的 GitHub 链接为什么显示 404？</h3>' +
          '<p>历史阶段仓库曾有可见性变化；当前教程与发布入口以 MAGIUS LINK 和源仓库现状为准。旧收藏链接不会自动更新到新版本。</p>' +
          '<h3>安装失败、签名冲突或 split 缺失</h3>' +
          '<p>使用完整的同版本 XAPK，一次安装全部三个 APK。若显示 INSTALL_FAILED_UPDATE_INCOMPATIBLE，先检查现有客户端签名来源，不要通过卸载来试错。</p>' +
          '<h3>向导找不到设备，或同时连接多个模拟器</h3>' +
          '<p>确认 MuMu 已开启 ADB 调试。没有自动发现时输入实例设置显示的 ADB 地址；多个实例必须明确选择目标。也可用 TW_ADB 指定 adb.exe 路径。</p>' +
          '<h3>安装成功之后仍有网络或登录问题</h3>' +
          '<p>安装、网络与账号登录需要分别判断。保留错误文字与版本信息；工具不会修改 VPN、代理、DNS 或游戏账号，也不读取密码、引继码或会话资料。</p>',
          '<h3>台湾・日本リージョンの Google アカウントがなくても導入できますか？</h3>' +
          '<p>公開配布と公式分割 APK 導入には Google Play の地域変更は不要です。TW・JP ともリリース資産から完全な XAPK を取得でき、ゲームログインは起動後に個別確認となります。</p>' +
          '<h3>ゲーム内で「新しいバージョンが配信されています」と表示される</h3>' +
          '<p>Android クライアントの更新通知です。最新の XAPK をダウンロードしてそのまま上書き更新してください。旧版の再導入やデータ消去はしないでください。</p>' +
          '<h3>過去のガイドにある GitHub リンクが 404 になる</h3>' +
          '<p>以前のリポジトリ可視性変更によるものです。最新のガイドと配布先は MAGIUS LINK および現行ソースリポジトリを参照してください。</p>' +
          '<h3>インストール失敗・署名競合・split 不足</h3>' +
          '<p>同一バージョンの完全な XAPK を使用し、3 つの APK をまとめて導入してください。INSTALL_FAILED_UPDATE_INCOMPATIBLE が出た場合は、アンインストールせず既存クライアントの署名元を確認してください。</p>' +
          '<h3>ウィザードが端末を検出しない、または複数エミュレータが接続されている</h3>' +
          '<p>MuMu の ADB デバッグが有効か確認してください。自動検出されない場合は設定の ADB アドレスを手入力し、複数インスタンスがある場合は対象を明示指定します（TW_ADB で adb.exe パス指定も可能）。</p>' +
          '<h3>導入成功後にネットワークやログインでエラーが出る</h3>' +
          '<p>導入・通信・アカウント認証は切り分けて確認してください。エラー文とバージョンを記録してください。ツールは VPN・プロキシ・DNS・パスワード・引継ぎコード等に一切触れません。</p>',
          '<h3>Can I install without a Taiwan or Japan Google Play account?</h3>' +
          '<p>Yes. Public XAPK downloads and split-APK installation do not require changing your Google Play region. Game login and server access are evaluated separately after launch.</p>' +
          '<h3>The game prompts "A new version of the app is available"</h3>' +
          '<p>This is an Android client update prompt. Download the latest XAPK and upgrade in place without reinstalling an older build or clearing game data.</p>' +
          '<h3>Why do older GitHub guide links return 404?</h3>' +
          '<p>Historical repository visibility changed over time. Always use MAGIUS LINK and the current source repository for up-to-date guides and downloads.</p>' +
          '<h3>Install failure, signature conflict, or missing split</h3>' +
          '<p>Use a complete matching-version XAPK and install all three split APKs together. If you see INSTALL_FAILED_UPDATE_INCOMPATIBLE, check the existing app signature instead of uninstalling blindly.</p>' +
          '<h3>The wizard cannot find a device, or multiple emulators are connected</h3>' +
          '<p>Verify ADB debugging is enabled in MuMu. Enter the instance ADB address manually if auto-discovery misses it, choose one target explicitly when multiple instances run, or set TW_ADB to your adb.exe path.</p>' +
          '<h3>Network or login errors after a successful install</h3>' +
          '<p>Separate installation from network and account issues and keep the exact error text and version. The tools never alter VPN, proxy, DNS, or game accounts, and never read passwords, transfer codes, or sessions.</p>'
        );
    }
    const doc = data.docs.get(subId);
    if (!doc) return '<p>' + escapeHtml(ui.docLoading) + '</p>';
    const en = subId.endsWith('-en');
    const jp = subId === 'jp-android';
    const quick = /^(tw-(mumu|phone|client)|jp-android)/.test(subId)
      ? '<div class="quick-links">' +
        (jp ? link('jpXapk', 'jp-xapk', 'JP XAPK') : link('twXapk', 'tw-xapk', 'TW XAPK')) +
        (subId.startsWith('tw-phone') || doc.archived || (separate && subId === 'tw-client-113') ? '' : link('tools', 'tools', en ? 'Tools ZIP' : ui.toolsZip)) +
        '<a href="#home/integrity">SHA-256</a><a href="#home/exedra-downloads">' + escapeHtml(en ? 'All downloads' : ui.allDownloads) + '</a></div>'
      : '';
    return '<p class="content-kicker">EXEDRA / GUIDE / ' + escapeHtml(subId.replace('tw-client-113', 'tw-client').toUpperCase()) + '</p>' + quick +
      renderMarkdown(doc.content, doc.path) +
      (doc.archived ? '<details class="terminal-details"><summary>' +
        escapeHtml(en ? 'Archived instructions · older versions only' : ui.archivedGuide) +
        '</summary>' + renderMarkdown(doc.archived, doc.path) + '</details>' : '');
  }

  if (subId === 'contact-about') return contactHtml(lang);
  return '<p class="content-kicker">OPERATOR / PROFILE</p><h2>MadeInMagius</h2>' +
    L(lang,
      '<p>我进行插画、角色创作和 Cosplay以及程序开发。我会把自己喜欢的作品从单纯的游戏内容进一步制作成可以阅读、搜索、互动和长期保存的数字项目。</p><p>目前主要围绕《魔法纪录》《Magia Exedra》等作品进行开发。也在逐渐尝试把这些项目中积累的经验扩展到更多游戏和作品上。</p><p>在《魔法纪录》相关项目中，我制作了基于美服私服的中文化国服， L2D 网站，并整合 ADV 剧情播放。同时开发角色称呼、身高等资料查询、角色剧情搜索、角色同时出场统计以及魔女文字 OCR 等功能，并将这些系统互相连接，让搜索到的内容可以直接进入剧情阅读、游戏剧情播放。剧情阅读部分也在逐渐从一个单独作品的网站，发展成更通用的 ADV 浏览器，也在尝试兼容不同作品，并继续完善这套通用的保存与播放框架。</p><p>在《Magia Exedra》相关项目中，我正在制作 3D 角色互动系统，计划实现舞台调度、关键帧时间轴和完整的实时演出系统。</p><p>我也会制作其他独立工具，例如网易云下架音乐歌单导出工具、Bilibili 粉丝取关记录与查询工具等。</p>',
      '<p>イラスト・キャラクター創作・コスプレおよびソフトウェア開発を行っています。好きな作品を単なるゲームコンテンツにとどめず、閲覧・検索・対話・長期保存できるデジタルプロジェクトとして形にしています。</p><p>現在は主に『マギアレコード』『Magia Exedra』関連の開発を行いつつ、蓄積した知見を他のゲームや作品にも広げています。</p><p>『マギアレコード』関連では、北米版私服ベースの中国語化クライアント、ADV 再生統合型の Live2D サイト、キャラクター呼称・身長検索、ストーリー検索、同時登場統計、魔女文字 OCR などを制作し、検索結果からそのまま閲覧や再生へつながる仕組みを構築しています。ストーリー閲覧機能も単一作品向けから汎用 ADV リーダーへと発展させています。</p><p>『Magia Exedra』関連では 3D キャラクター対話システムを開発しており、ステージ演出・キーフレームタイムライン・リアルタイム演出の実現を進めています。</p><p>そのほか、NetEase Cloud Music 配信停止曲エクスポートツールや Bilibili フォロワー変動スナップショットツールなどの独立ユーティリティも制作しています。</p>',
      '<p>I work on illustration, character creation, cosplay, and software development—turning works I love from standalone game content into digital projects that can be read, searched, interacted with, and preserved long-term.</p><p>My main focus is around Magia Record and Magia Exedra, gradually expanding the tools and experience built here to other games and visual novels.</p><p>For Magia Record, I built a Chinese-localized client based on the NA private server, a Live2D viewer with integrated ADV story playback, character form-of-address & height search, story search, co-appearance statistics, and Witch-rune OCR—linking these tools so search results open directly into reading and playback. The story reader is also evolving into a general-purpose ADV viewer supporting multiple titles.</p><p>For Magia Exedra, I am building an interactive 3D character viewer with stage choreography, keyframe timelines, and a full real-time performance system.</p><p>I also build standalone utilities such as the NetEase Cloud Music delisted playlist exporter and Bilibili follower snapshot & diff tracker.</p>'
    ) +
    '<div class="quick-links"><a href="https://madeinmagius.com/" target="_blank" rel="noopener noreferrer">MADEINMAGIUS.COM ↗</a>' +
    '<a href="https://discord.gg/WeQkBp5xn" target="_blank" rel="noopener noreferrer">DISCORD ↗</a>' +
    '<a href="https://github.com/HiiragiNemu" target="_blank" rel="noreferrer">GITHUB ↗</a>' +
    '<a href="https://space.bilibili.com/625821" target="_blank" rel="noreferrer">BILIBILI ↗</a></div>';
}
