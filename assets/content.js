import magirecoRelease from './magireco-release188.js';
import { makeWorksProgram, FEARS_RELEASE, STORIES_UNTOLD_RELEASE, WORKS_TEXT } from './works.js';
export { makeWorksProgram, WORKS_TEXT };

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

function downloadCard(data, project, key, title, subtitle, stablePath, installPath) {
  const projectData = data.releases && data.releases.projects ? data.releases.projects[project] : null;
  const item = projectData && projectData.assets ? projectData.assets[key] : null;
  const rawHref = installPath || item?.download || item?.browser_download_url || stablePath;
  const href = serviceUrl(rawHref);
  const target = (rawHref || '').startsWith('http') ? ' target="_blank" rel="noreferrer"' : '';
  return '<article class="download-card">' +
    '<h3>' + escapeHtml(title) + '</h3>' +
    '<p>' + escapeHtml(subtitle) + (item ? ' · ' + formatBytes(item.size) : '') + '</p>' +
    (href ? '<a class="download-button" href="' + escapeHtml(href) + '"' + target + '>' + (installPath ? '安装到油猴' : 'DOWNLOAD') + '</a>' : '<p role="status">下载信息尚未就绪，请稍后重试。</p>') +
    (installPath ? '<p><a href="' + escapeHtml(serviceUrl(stablePath)) + '">下载脚本文件</a></p>' : '') +
    '<p class="meta-line">' + (item && item.digest ? escapeHtml(item.digest) : 'release metadata loading') + '</p>' +
    '</article>';
}

function contactHtml() {
  return '<p class="content-kicker">MAGIUS LINK / CONTACT</p>' +
    '<h2>CONTACT</h2>' +
    '<div class="contact-grid">' +
    '<a href="https://space.bilibili.com/625821" target="_blank" rel="noreferrer">BILIBILI</a>' +
    '<a href="https://github.com/HiiragiNemu" target="_blank" rel="noreferrer">GITHUB</a>' +
    '<a href="https://pd.qq.com/qqweb/qunpro/share?_wv=3&amp;_wwv=128&amp;appChannel=share&amp;inviteCode=2oaXZG3lL1g&amp;attaContentID=e5616861ea2047e3820bf63bb854aa8e&amp;businessType=9&amp;from=181074&amp;biz=ka&amp;mainSourceId=share&amp;subSourceId=others&amp;b=9" target="_blank" rel="noopener noreferrer">加入群858083286</a>' +
    '<a href="https://www.ifdian.net/a/madeinmagius" target="_blank" rel="noreferrer">爱发电</a>' +
    '</div>';
}

function magirecoClientHtml() {
  const release=magirecoRelease, source=release.corresponding_source;
  return '<p class="content-kicker">MAGIRECO / ANDROID</p><h2>魔法纪录中文化私服</h2>' +
    '<article class="download-card"><h3>正式客户端 '+release.version+'</h3>' +
    '<p>覆盖安装保留现有存档与资源；无需卸载。本版配套累计脚本 JS101、最终补丁 Pack68。</p>' +
    '<p>1.8.8 修复在线歼灭战确认难度时报错、胜利后无法继续操作，以及部分国服导入档编辑后进入时出现的 409 错误。请保留编辑前的备份，直接覆盖安装，不要清除数据。已删除的内容不会自动恢复。角色档案战斗语音新增58条为列表字幕，原生全屏新增字幕补充不含在本次。</p>' +
    '<p class="meta-line">版本代码：'+release.version_code+' · APK：'+release.size+' 字节</p>' +
    '<a class="download-button" href="'+release.download+'" target="_blank" rel="noopener noreferrer">下载正式 APK ↗</a><p><a class="download-button" href="https://github.com/HiiragiNemu/ProgettoMagius-1/releases/tag/v1.8.8" target="_blank" rel="noopener noreferrer">手动下载全部资源（第 1–18 项）与导入说明 ↗</a></p>' +
    '<p>APK SHA-256：<code>'+release.sha256+'</code></p>' +
    '<p>对应源码 ZIP 精确绑定此正式 APK，包含 '+release.version+' 的对应源码、构建材料和许可证。</p>' +
    '<a class="download-button" href="'+source.url+'" target="_blank" rel="noopener noreferrer">下载对应源码 ZIP ↗</a>' +
    '<p class="meta-line">源码：'+source.size+' 字节 · 源码提交：<code>'+source.source_commit+'</code></p>' +
    '<p>源码 SHA-256：<code>'+source.sha256+'</code></p>' +
    '<p>此前撤回的历史公开下载入口与资源包继续保持撤回。</p></article>';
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

function androidUpdateGuide(tag, project) {
  const hasStartupCheck = project === 'bilibili'
    ? releaseAtLeast(tag, 0, 1, 12) : releaseAtLeast(tag, 2, 5, 3);
  const hasManualCheck = project === 'bilibili'
    ? releaseAtLeast(tag, 0, 1, 10) : releaseAtLeast(tag, 2, 5, 2);
  if (hasStartupCheck) {
    return '<p>新用户直接安装本页正式 APK。同意隐私说明后，应用启动时会静默检查新版；发现兼容新版后可选“暂不更新”或“下载并校验”，失败不阻塞使用。下载后核对大小、SHA-256、包名、递增版本和原签名，再由 Android 确认安装，不会静默覆盖。</p>' +
      '<p>“应用更新与文件访问”仍保留手动检查。旧用户首次升级请安装同签名新版覆盖原应用，不要先卸载或清除数据；旧 APK 不会自动获得新版的启动检查能力。</p>';
  }
  if (hasManualCheck) {
    return '<p>此版本使用“应用更新与文件访问”手动检查新版，尚无启动更新提醒。首次升级到支持启动检查的正式版，请在应用内手动检查或从本页下载同签名新版覆盖安装，不要先卸载或清除数据。</p>';
  }
  return '<p>首次安装或从旧版升级，请从本页下载正式 APK；升级时使用同签名覆盖安装，不要先卸载或清除数据。更新能力以实际安装的版本为准。</p>';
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
  return '<p class="content-kicker">MAGIUS NIGHTDESK / WEB · 0.8.15 PREVIEW</p><h2>' + escapeHtml(t.deskName) + '</h2>' +
    '<p>' + escapeHtml(t.deskSummary) + '</p><article class="download-card"><h3>' +
    escapeHtml(guide ? t.deskGuide : write ? t.deskEdit : t.deskPlay) + '</h3>' +
    tips.map(tip => '<p>' + escapeHtml(tip) + '</p>').join('') + button(write) + (guide ? button(true) : '') +
    '</article><div class="quick-links">' + links.join('') + '</div>';
}

export function renderContent(programId, subId, data) {
  if (programId === 'works') {
    const group = findSubItem('works', subId)?.parentGroup;
    if (!group) return worksOverview(PROGRAMS.works);
    if (group.group === 'nightdesk') return nightdeskHtml(subId, PROGRAMS.works.text);
    if (group.group === 'fears-to-fathom') return fearsHtml(subId, PROGRAMS.works.text);
    if (group.group === 'stories-untold') return storiesUntoldHtml(subId, PROGRAMS.works.text);
    programId = group.group;
  }
  if (programId === 'home' && EXEDRA_SUB_IDS.has(subId)) programId = 'exedra';
  if (programId === 'home') {
    if (subId === 'magireco-private-server') return magirecoClientHtml(data.magireco);
    if (subId === 'universal-adv-reader') return '<p class="content-kicker">UNIVERSAL ADV READER</p><h2>通用 ADV 阅读网站</h2>' +
      '<p>Narcissu 系列与 KANA 的中文／日文剧情阅读、原生章节导航、语音、全文检索与汉化修订。</p>' +
      '<article class="download-card"><h3>UNIVERSAL ADV READER</h3><p class="meta-line">universal-adv-reader.pages.dev</p>' +
      '<a class="download-button" href="https://universal-adv-reader.pages.dev/apps/web" target="_blank" rel="noopener noreferrer">打开通用阅读网站 ↗</a></article>';
    if (subId === 'reporting-records') return '<p class="content-kicker">MAGIUS LINK / RECORDS</p><h2>事件原图与全量记录</h2>' +
      '<p>查看《魔法纪录》中文版事件全套 21 张无删改原图、2026-12-16 B站多页面实查截图（1998《圆周率》花絮视频 BV1q4Wa67EB2 遭荒谬「权利人侵权投诉」永久锁定、累计 99 条动态下架 / 44 条侵权投诉、10 个未通过稿件、三版 Toy 下架且发布权限被撤、已反查还原 12 条被删评论正文），以及圆周率历次动态/视频与 4,433 条历史公开发言全量检索。</p>' +
      '<article class="download-card"><h3>21 张事件原图、44 张 B站实拍截图、掉评锁稿追踪与 4,433 条检索</h3>' +
      '<p>支持各分区独立折叠、阶段筛选与手机端自适应排布，完整记录 BV1q4Wa67EB2 六阶段掉评至全片锁定归零轨迹、17 条被删评论还原对照，以及全部 4,433 条发言实时检索。</p>' +
      '<a class="download-button" href="./assets/reports/reporting-records-20261116.html" target="_blank" rel="noopener noreferrer">打开事件记录专页 ↗</a></article>';
    if (subId === 'programs') {
      return '<p class="content-kicker">MAGIUS LINK / EVIDENCE</p><h2>资源比对与证据记录</h2>' +
        '<p>资源、客户端修改与已发布产出的比对报告。</p>' +
        '<div class="evidence-report-grid"><article class="download-card">' +
        '<p class="meta-line">2026-10-17 · 个人版 1.1.1 复核</p><h3>资源与客户端比对报告</h3>' +
        '<p>本报告记录：17 个分发包中有 10 个与参考包的全部分块匹配；196 个反编译补丁类文件一致；72 条资源命中对应 70 个受检文件。</p>' +
        '<p>客户端参考：MadeInMagius 个人版 1.1.1。历史 APK 为比对基准，其下载已暂停。</p>' +
        '<a class="evidence-thumbnail" href="./assets/reports/resource-client-comparison-20261017-image.html" target="_blank" rel="noopener noreferrer" aria-label="查看资源与客户端比对报告完整长图">' +
        '<img src="./assets/reports/resource-client-comparison-20261017-thumbnail.webp" loading="lazy" decoding="async" alt="第一份报告长图缩略图，个人版 1.1.1 复核"></a>' +
        '<a class="download-button" href="./assets/reports/resource-comparison-20261014.html" target="_blank" rel="noopener noreferrer">阅读完整报告 ↗</a>' +
        '<div class="quick-links"><a href="./assets/reports/resource-client-comparison-20261017.png" download="resource-client-comparison-20261017.png">下载报告长图</a>' +
        '<a href="./assets/reports/resource-client-comparison-20261017.pdf" download="resource-client-comparison-20261017.pdf">下载 PDF</a>' +
        '<span>历史 APK 下载已暂停。</span>' +
        '<span>公开源码下载已暂停。</span>' +
        '<a href="./assets/reports/client-111-reproduce.html" target="_blank" rel="noopener noreferrer">复现方法与工具 ↗</a></div>' +
        '</article><article class="download-card">' +
        '<p class="meta-line">2026-10-17 · 个人版 1.1.1 复核</p><h3>原报告长图（匿名版）</h3>' +
        '<a class="evidence-thumbnail" href="./assets/reports/forensic-report-20261017-image.html" target="_blank" rel="noopener noreferrer" aria-label="打开完整报告长图，可滚动阅读和下载">' +
        '<img src="./assets/reports/forensic-report-20261017-thumbnail.webp" width="600" height="600" loading="lazy" decoding="async" alt="原报告长图（匿名版）缩略图，点击展开完整正文"></a>' +
        '<div class="quick-links"><a href="./assets/reports/forensic-report-20261017-image.html" target="_blank" rel="noopener noreferrer">展开长图 ↗</a>' +
        '<a href="./assets/reports/forensic-report-20261017.html" target="_blank" rel="noopener noreferrer">阅读文字报告 ↗</a>' +
        '<a href="./assets/reports/forensic-report-20261017.png" download="forensic-report-20261017.png">下载完整报告长图</a>' +
        '<a href="./assets/reports/forensic-report-20261017.pdf" download="forensic-report-20261017.pdf">下载 PDF</a>' +
        '<a href="./assets/reports/forensic-report-20261017.txt" download="forensic-report-20261017.txt">下载文字版</a></div>' +
        '</article></div><article class="download-card evidence-response-card">' +
        '<p class="meta-line">2026-10-14 · 回应长图</p><h3>项目回应长图</h3>' +
        '<a class="evidence-thumbnail" href="./assets/reports/project-response-20261017-image.html" target="_blank" rel="noopener noreferrer" aria-label="打开项目回应完整长图" style="max-width:360px;margin:1rem auto">' +
        '<img src="./assets/reports/project-response-20261017-thumbnail.webp" loading="lazy" decoding="async" alt="项目回应长图缩略图，点击展开全文"></a>' +
        '<div class="quick-links"><a href="./assets/reports/project-response-20261017-image.html" target="_blank" rel="noopener noreferrer">展开长图 ↗</a>' +
        '<a href="./assets/reports/project-response-20261017.html" target="_blank" rel="noopener noreferrer">阅读文字版 ↗</a>' +
        '<a href="./assets/reports/project-response-20261017.png" download="project-response-20261017.png">保存图片</a>' +
        '<a href="./assets/reports/project-response-20261017.pdf" download="project-response-20261017.pdf">下载 PDF</a>' +
        '<a href="./assets/reports/project-response-20261017.txt" download="project-response-20261017.txt">下载文字版</a></div>' +
        '</article>';
    }
    if (subId === 'contact') return contactHtml();
    return '<p class="content-kicker">MAGIUS LINK / WEBSITES</p><h2>魔法纪录相关网站</h2>' +
      '<div class="download-stack">' + HOME_WEBSITES.map(function(site) {
        return '<article class="download-card">' +
          '<h3>' + escapeHtml(site.title) + '</h3>' +
          '<p>' + escapeHtml(site.description) + '</p>' +
          '<p class="meta-line">' + escapeHtml(new URL(site.url).hostname) + '</p>' +
          '<a class="download-button" href="' + escapeHtml(site.url) + '" target="_blank" rel="noopener noreferrer">打开网站 ↗</a>' +
          '</article>';
      }).join('') + '</div>';
  }

  if (programId === 'bilibili') {
    const project = data.releases?.projects?.bilibili;
    const scriptTag = /^bilibili-follower-snapshot-(v\d+\.\d+\.\d+)\.user\.js$/.exec(project?.assets?.userscript?.name)?.[1];
    const quickApp = releaseAtLeast(project?.tag, 0, 2, 0);
    const quickScript = releaseAtLeast(scriptTag, 0, 3, 0);
    const quickCopy = '<p>首次读取就能查看“近 7 天关注”，再次读取后可查看“本轮新增”和“取关候选”。还可一键导出黑名单，查看新增拉黑和移出记录。</p>';
    const returnCopy = '<p>点黑名单里的昵称打开个人空间。切回来时，核对为同一账号后，列表会回到刚才的昵称，方便继续查看下一位。</p>';
    const accountCopy = '<p>切换账号后，旧粉丝名单和比较明细会隐藏。重新读取即可查看当前账号。扫描中途换号或核对失败时保留原来的快照。</p>';
    const pageCopy = '<p>大名单每组每页 50 条，可按昵称或 UID 跨页搜索、直接跳页。筛选不影响完整导出。</p>';
    const loginWaitCopy = '<p>从本机 B站打开的确认页即使写着「扫码登录」，也无需另扫。核对并确认后如未自动返回，请切回伴侣。要换登录方式，可点左上角「登录」→「停止并选择登录方式」。</p>';
    const offlineCopy = '<p>点 Android 伴侣顶部的“离线名单”，选取已保存的粉丝快照、比较结果或黑名单历史 JSON（最多 16 MiB）。按昵称或 UID 筛选，点一行打开主页。查看文件不会替换比较基准。</p>';
    if (subId === 'android') {
      const releaseTag = project?.tag || 'LATEST';
      const knownVersion = /^v?\d+\.\d+\.\d+$/.test(releaseTag);
      const androidBehavior = releaseAtLeast(releaseTag, 0, 1, 11)
        ? '<p>默认 Download 始终优先使用 Android MediaStore；Android 11+ 的所有文件访问仅在 MediaStore 失败时作为兼容回退，系统选择位置保存 JSON 不依赖该权限。</p>' +
          '<p>完整扫描会把本轮快照推进为下一轮比较基线；历史待处理变化单独保留，不再覆盖最新一轮 N-1 → N 比较。退出或换号不会删除历史快照和导出文件。</p>'
        : knownVersion
          ? '<p>当前公开正式 APK 为 ' + escapeHtml(releaseTag) + '。该版本仍保持原有 Download 存储分流和比较状态行为；0.1.11 的 MediaStore-first、原生保存超时恢复与 N-1 → N 滚动比较修复，需要安装同签名的 0.1.11 或更高正式 APK 后才生效。</p>'
          : '<p>正在读取当前正式 APK 版本。版本信息就绪前，不提前宣称特定版本的修复已经生效。</p>';
      return '<p class="content-kicker">BILIBILI / ANDROID / ' + escapeHtml(releaseTag) + '</p><h2>粉丝快照伴侣</h2>' +
        '<p>Android 10+ 独立伴侣。无需 root、ADB、Frida 或 Tampermonkey；在伴侣内登录后读取粉丝页并使用同一套快照逻辑。</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'bilibili', 'android', 'ANDROID APK', '签名 Android 伴侣', './downloads/bilibili/android') +
        '</div>' +
        (releaseAtLeast(releaseTag, 0, 2, 3)
          ? '<p><strong>在这台手机上登录：</strong>点「打开 B站 APP 登录」，在客户端确认后返回伴侣。已登录会直接进入粉丝页。</p>' +
            '<p>用另一台手机扫码？点左上角「登录」→「扫码 / 网页登录」。按 B站页面提示完成确认；如未自动返回，点「检查登录」，无需刷新二维码。</p>'
          : '') +
        (quickApp ? quickCopy + offlineCopy : '') +
        (releaseAtLeast(releaseTag, 0, 2, 4) ? returnCopy : '') +
        (releaseAtLeast(releaseTag, 0, 2, 5) ? accountCopy : '') +
        (releaseAtLeast(releaseTag, 0, 2, 6) ? pageCopy : '') +
        (releaseAtLeast(releaseTag, 0, 2, 7) ? loginWaitCopy : '') +
        androidBehavior + androidUpdateGuide(releaseTag, 'bilibili');
    }
    if (subId === 'userscript') {
      return '<p class="content-kicker">BILIBILI / USERSCRIPT' + (scriptTag ? ' / ' + scriptTag : '') + '</p><h2>USERSCRIPT</h2>' +
        '<p>适用于 Chrome、Edge、Firefox 以及支持用户脚本扩展的手机浏览器。</p><div class="download-stack">' +
        downloadCard(data, 'bilibili', 'userscript', 'BILIBILI USERSCRIPT', 'Tampermonkey 用户脚本', './downloads/bilibili/userscript', './downloads/bilibili-follower-snapshot.user.js') +
        '</div>' +
        '<p>已安装并启用 Tampermonkey？点击“安装到油猴”，在插件打开的确认页点击“安装”。安装完成后打开自己的 B站空间，进入“粉丝快照”，读取并保存 JSON / CSV；以后可以导入旧快照比较。</p>' +
        (quickScript ? quickCopy : '') +
        (releaseAtLeast(scriptTag, 0, 3, 3) ? returnCopy : '') +
        (releaseAtLeast(scriptTag, 0, 3, 4) ? accountCopy : '') +
        (releaseAtLeast(scriptTag, 0, 3, 5) ? pageCopy : '') +
        '<p>若只显示代码或下载文件，请检查油猴已启用并获准访问本站；Chrome / Edge 用户还需在扩展设置中允许用户脚本运行。也可用“下载脚本文件”，在油猴管理面板中导入。</p>';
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
        '<p>桌面浏览器临时运行入口，不安装扩展。先登录 B站并打开自己的个人空间，再打开开发者工具的 Console。</p>' +
        '<div class="quick-links">' +
        '<button class="terminal-copy-button" type="button" data-copy-url="' + escapeHtml(serviceUrl(scriptUrl)) + '" data-copy-fallback="' + escapeHtml(serviceUrl(textUrl)) + '">COPY FULL SCRIPT</button>' +
        '<a href="' + escapeHtml(serviceUrl(textUrl)) + '" target="_blank" rel="noreferrer">OPEN PLAIN TEXT ↗</a>' +
        '</div>' +
        '<ol><li>按 F12，切换到 Console。</li><li>复制完整脚本并粘贴后回车运行。</li><li>读取并保存快照；需要比较时导入旧记录。</li></ol>';
    }
    const quickPlatforms = [quickApp && 'Android 伴侣', quickScript && '油猴脚本'].filter(Boolean).join(' / ');
    return '<p class="content-kicker">BILIBILI / USAGE</p><h2>使用说明</h2>' +
      (quickPlatforms ? '<h3>' + quickPlatforms + '：关注和黑名单变化</h3><ol>' +
        '<li>首次读取后点“近 7 天关注”，按关注时间查看新粉丝和重新关注的人。没有时间的记录不在此列。再次读取后，可查看“本轮新增”和“取关候选”。</li>' +
        '<li>点“读取黑名单”建立基准。再次完整读取后，打开“黑名单记录”查看新增和移出。只比较同一账号的两次完整名单，不记录中间发生又撤销的变化。</li>' +
        '<li>点“一键导出黑名单”，核对完整后保存含 UID、昵称和主页的 CSV。需要保留变化历史时，选“存名单与历史 JSON”。这些操作不会改变拉黑关系。</li>' +
        '</ol>' : '') +
      (quickApp ? offlineCopy : '') +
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
      '<p><strong>比较结果：</strong>只在两份快照都完整时给出精确差集。人数波动或读取不全时，证据不足的 UID 留待确认，未读到不等于已取关。</p>' +
      '<div class="quick-links"><a href="#bilibili/android">ANDROID</a><a href="#bilibili/userscript">USERSCRIPT</a></div>';
  }

  if (programId === 'netease') {
    const releaseTag = data.releases?.projects?.netease?.tag || 'LATEST';
    const hasReadingList = releaseAtLeast(releaseTag, 2, 6, 0);
    if (subId === 'android-full') {
      return '<p class="content-kicker">NETEASE / ANDROID / ' + escapeHtml(releaseTag) + '</p><h2>ANDROID</h2>' +
        '<p>Android 8.0+ 完整版。日常登录、选择、比较和导出不需要电脑、Root 或 ADB。</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'netease', 'androidFull', '完整版 APK', 'Android 8.0+ · 推荐', './downloads/netease/android-full') +
        '</div>' +
        (hasReadingList ? '<p>已有导出文件？无需重新登录，点“导入旧清单”打开找回清单。逐首点“网易云搜同名”，核对歌手和版本后手动加回歌单。下次点“继续找回”接着处理。</p>' : '') +
        (releaseAtLeast(releaseTag, 2, 6, 3) ? '<p>长清单可点页码直接跳页，不会改动标记。若上次清单暂时读不到，点“重新读取”；若提示来源读取失败，请重新导入原 HTML。</p>' : '') +
        (releaseAtLeast(releaseTag, 2, 6, 4) ? '<p>同一首歌要加回多张歌单？切到「按歌单」，选好来源再逐首标记。「按歌曲」保留原来的进度，两种模式独立保存。旧清单缺少歌单 ID 时请核对同名来源。</p>' : '') +
        androidUpdateGuide(releaseTag, 'netease') +
        '<p>Android 11+ 可手动开启所有文件访问，也可继续用系统选择位置保存文件。</p>' +
        '<p>完整版可由用户主动启用刷新助手处理长久未打开的歌单。</p>';
    }
    if (subId === 'windows') {
      return '<p class="content-kicker">NETEASE / WINDOWS / v2.5.1</p><h2>WINDOWS X64</h2>' +
        '<p>免安装 ZIP。解压后双击“一键导出.cmd”，或直接运行 bin/NeteaseDelistedExporter.exe；运行程序不依赖本机 Python。</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'netease', 'windows', 'WINDOWS X64 ZIP', 'Windows x64 · 免安装', './downloads/netease/windows') +
        '</div>';
    }
    if (subId === 'python') {
      return '<p class="content-kicker">NETEASE / PYTHON / v2.5.1</p><h2>PYTHON</h2>' +
        '<p>Windows、macOS、Linux 均可使用。便携 ZIP 解压后安装 requirements.txt；wheel 可直接由 pip 安装。</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'netease', 'python', 'PYTHON ZIP', 'Python 3 · 跨平台', './downloads/netease/python') +
        downloadCard(data, 'netease', 'wheel', 'PYTHON WHEEL', 'py3-none-any', './downloads/netease/wheel') +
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
      return '<p class="content-kicker">NETEASE / VERIFY / ANDROID ' + escapeHtml(data.releases?.projects?.netease?.tag || 'LATEST') + '</p><h2>清单与签名</h2>' +
        '<p>公开资料只包含发布清单、SHA-256 与公钥/验证记录，不包含签名私钥或密码。</p>' +
        '<div class="quick-links">' +
        verificationLink('manifest','RELEASE_MANIFEST.json') +
        verificationLink('sums','SHA256SUMS.txt') +
        verificationLink('cert','公开上传证书') +
        verificationLink('signature','签名验证记录') +
        '</div>';
    }
    return '<p class="content-kicker">NETEASE / USAGE</p><h2>使用说明</h2>' +
      (hasReadingList ? '<h3>Android：下架曲目找回清单</h3><ol>' +
        '<li>已有导出文件时，点“导入旧清单”，优先选曲目 CSV 或本次快照.json。也支持找回清单 HTML 和阅读版 TXT；TXT 仅供按曲名查找。ZIP 请先解压。</li>' +
        '<li>新导出后点“查看下架曲目”。若选择只导出新增下架，清单也只列本次新增。勾选 HTML 可另存一份离线清单。</li>' +
        '<li>按歌单、歌名或歌手筛选，点“网易云搜同名”。搜索不会改动歌单。同名歌曲可能有多个版本，核对歌手和专辑后再手动添加。</li>' +
        '<li>回到清单，点“已添加”看下一首，暂时找不到的点“稍后”。下次从首页点“继续找回”，即可接着处理本机最近一份非空清单。</li>' +
        '</ol>' : '') +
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
      '' +
      '</ol>' +
      '<h3>v2.5.1 基准版本</h3><ol>' +
      '<li>“对比设置”列出每一次完整结果，并标注“上次完整”和“默认固定”。</li>' +
      '<li>可选择任意完整版本作为本次比较基准，也可导出所选基准 JSON。</li>' +
      '<li>设为默认固定后，日常完整运行不会覆盖它，直到再次明确设置。</li>' +
      '<li>可只导出相对所选或默认固定基准的新下架曲目。</li>' +
      '</ol>' +
      '<p><strong>完整性保护：</strong>不完整采集不会新增完整版本，也不会替换“上次完整”或默认固定基准。</p>';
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
      return '<p class="content-kicker">PIXIV / PIXEZ PULSE / ' + escapeHtml(releaseTag) + ' · GNU GPL v3.0</p><h2>PixEz Pulse — 基于开源 PixEz 的全量标签共现客户端</h2>' +
        '<p>基于开源项目 <a href="https://github.com/Notsfsssf/pixez-flutter" target="_blank" rel="noopener noreferrer">Notsfsssf/pixez-flutter</a>（GNU GPL v3.0）修改，完整保留原生 Pixiv 登录（Chrome Custom Tab / 兼容代理 / Token）、ECH 网络直连、高清看图器与搜索联想，并集成全量标签共现排行、角色头像拓扑图、词表、搜源、收集篮与 CSV/JSON 导出。</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'pixiv', 'android', 'PIXEZ PULSE ANDROID APK', 'Android Universal APK · PixEz Pulse (GPL-3.0) · 默认纸张主题', './downloads/pixiv/android') +
        downloadCard(data, 'pixiv', 'source', 'GPL-3.0 对应开源源码包 (.tar.gz)', '依 GNU GPL v3.0 第 5/6 条随安装包同渠道提供完整客户端对应源码、LICENSE 与 CHANGES.md 修改说明', './downloads/pixiv/source') +
        '<article class="download-card"><h3>TAMPERMONKEY 油猴脚本</h3><p>在 Pixiv (/tags/ 与 /search?q= 全格式链接) 右侧内嵌档案风全量共现抽屉，并自动将已登录 Chrome 会话同步给网页版终端。</p>' +
        '<div class="quick-links">' +
        '<button class="terminal-copy-button" type="button" data-copy-url="' + escapeHtml(scriptInstallUrl) + '" data-copy-fallback="' + escapeHtml(scriptRawUrl) + '">一键复制油猴脚本</button>' +
        '<a class="download-button" href="' + escapeHtml(scriptInstallUrl) + '">安装到油猴</a>' +
        '<a href="' + escapeHtml(scriptRawUrl) + '">下载脚本文件</a>' +
        '</div></article>' +
        '<article class="download-card"><h3>PIXEZ PULSE 网页版在线入口</h3><p>无需安装客户端，直接在浏览器使用全量历史页面采样、Danbooru 角色/属性/作品分类排行、角色头像气泡拓扑图与保存图片。</p>' +
        '<p class="meta-line">madeinmagius-site.pages.dev/pixez/</p>' +
        '<a class="download-button" href="./pixez/" target="_blank" rel="noopener noreferrer">打开网页版入口 ↗</a></article>' +
        '</div>' +
        '<p class="meta-line">开源协议声明：Android 客户端及其对应源码整体依据 GNU GPL v3.0 授权（上游版权归 perol_notsf 及 PixEz 贡献者，修改部分版权归 MadeInMagius / HiiragiNemu）。二次分发须保留全部版权声明与 GPL-3.0 协议并提供对应源码。</p>';
    }
    if (subId === 'userscript') {
      return '<p class="content-kicker">PIXIV / USERSCRIPT</p><h2>油猴脚本一键复制与安装</h2>' +
        '<p>适用于 Chrome、Edge、Firefox 及支持 Tampermonkey / Violentmonkey 的移动端浏览器。安装后可在 Pixiv 搜索页直接展开共现排行，并自动桥接 Chrome 登录态。</p>' +
        '<div class="quick-links">' +
        '<button class="terminal-copy-button" type="button" data-copy-url="' + escapeHtml(scriptInstallUrl) + '" data-copy-fallback="' + escapeHtml(scriptRawUrl) + '">一键复制完整油猴脚本</button>' +
        '<a href="' + escapeHtml(scriptInstallUrl) + '" target="_blank" rel="noreferrer">打开脚本源码 ↗</a>' +
        '</div>' +
        '<div class="download-stack">' +
        downloadCard(data, 'pixiv', 'userscript', 'PIXEZ PULSE USERSCRIPT', 'Tampermonkey 用户脚本 (.user.js)', './downloads/pixiv/userscript', './downloads/pixtag-companion.user.js') +
        '</div>' +
        '<ol><li>点击上方“一键复制完整油猴脚本”，打开 Tampermonkey 管理面板新建脚本粘贴保存；或直接点击“安装到油猴”。</li>' +
        '<li>打开 Pixiv 任意标签页 (<code>pixiv.net/tags/...</code>) 或常规搜索页 (<code>pixiv.net/search?q=...</code>) 即可自动采样共现标签。</li>' +
        '<li>同时打开本站网页版终端时，脚本会自动同步您已登录的 Chrome Pixiv 会话。</li></ol>';
    }
    if (subId === 'webapp') {
      return '<p class="content-kicker">PIXIV / WEB TERMINAL</p><h2>PIXEZ PULSE 网页版在线终端</h2>' +
        '<p>内置全量历史页面流式采样、角色/属性/作品独立分类统计、Danbooru 英文词条映射、角色头像气泡共现拓扑图（支持一键保存 PNG 图片）以及纸张/明亮/护眼/夜间/冷辉 5 套可固定/悬浮切换主题。</p>' +
        '<div class="download-stack">' +
        '<article class="download-card"><h3>PIXEZ PULSE WEB TERMINAL v4.1</h3>' +
        '<p>支持纯标签、<code>/search?q=</code> 与 <code>/tags/</code> 全格式链接，内置 Pixiv 联想补全。</p>' +
        '<p class="meta-line">./pixez/</p>' +
        '<a class="download-button" href="./pixez/" target="_blank" rel="noopener noreferrer">打开网页版入口 ↗</a>' +
        '</article></div>';
    }
    return '<p class="content-kicker">PIXIV / USAGE</p><h2>使用说明</h2>' +
      '<h3>全格式链接与全量历史采样</h3>' +
      '<ol><li>搜索框支持直接输入标签名（如 <code>オリジナル</code>）或粘贴完整的 <code>https://www.pixiv.net/search?q=...</code> 与 <code>https://www.pixiv.net/tags/.../artworks</code> 链接，输入时自动展开 Pixiv 标签补全候选项。</li>' +
      '<li>采样深度可选 <code>3页</code> 至 <code>100页</code> 或 <code>全部页</code>，实时流式翻页并计算共现频次、占比与独立画师数。</li>' +
      '<li>支持切换仅看 <strong>角色</strong>、<strong>属性</strong>、<strong>作品</strong>、<strong>元标签</strong>，并在拓扑图中将角色节点渲染为角色头像气泡并导出 PNG 图片。</li></ol>' +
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
      return '<p class="content-kicker">EXEDRA TW / JP / DOWNLOADS</p><h2>原版客户端与安装工具</h2>' +
        '<p>按区服下载 XAPK。安装和启动实测请看对应教程。升级前请确认账号已绑定，保留原应用和数据。</p>' +
        '<div class="download-stack">' +
        downloadCard(data, 'exedra', 'twXapk', 'TW ' + version('twXapk') + ' XAPK', '台服原版完整 XAPK', './downloads/exedra/tw-xapk') +
        downloadCard(data, 'exedra', 'jpXapk', 'JP ' + version('jpXapk') + ' XAPK', '日服原版完整 XAPK', './downloads/exedra/jp-xapk') +
        downloadCard(data, 'exedra', 'tools', 'TW / JP TOOLS ' + version('tools'), separate ? '历史工具，内置清单早于以上原包。1.4.4 尚未公开发布。' : '安装与升级工具', './downloads/exedra/tools') +
        '</div><div class="quick-links">' +
        '<a href="#home/tw-mumu">台服 MuMu 教程</a><a href="#home/tw-phone">台服手机教程</a>' +
        '<a href="#home/jp-android">日服教程</a><a href="#home/integrity">版本与校验</a>' +
        '<a href="https://mme.so-net.tw/" target="_blank" rel="noreferrer">TW OFFICIAL ↗</a>' +
        '<a href="https://www.madoka-exedra.com/" target="_blank" rel="noreferrer">JP OFFICIAL ↗</a>' +
        '</div>';
    }
    if (subId === 'integrity') {
      const files = data.integrity && data.integrity.files ? data.integrity.files : {};
      return '<p class="content-kicker">EXEDRA / INTEGRITY</p><h2>校验与验证记录</h2>' +
        '<p>按下方版本号核对原包、签名证书和三个分包。文件校验通过只说明文件一致，启动实测见对应教程。</p>' +
        renderIntegrityBlock('TW ORIGINAL CLIENT', files.twManifest && files.twManifest.content, files.twVerification && files.twVerification.content, files.twSums && files.twSums.content) +
        renderIntegrityBlock('JP ORIGINAL CLIENT', files.jpManifest && files.jpManifest.content, files.jpVerification && files.jpVerification.content, files.jpSums && files.jpSums.content) +
        '<div class="quick-links"><a href="./data/exedra-integrity.json" target="_blank" rel="noreferrer">RAW INTEGRITY JSON ↗</a></div>';
    }
    if (subId === 'troubleshoot') {
      return '<p class="content-kicker">EXEDRA / HELP</p><h2>TROUBLESHOOT</h2>' +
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
        '<p>安装、网络与账号登录需要分别判断。保留错误文字与版本信息；工具不会修改 VPN、代理、DNS 或游戏账号，也不读取密码、引继码或会话资料。</p>';
    }
    const doc = data.docs.get(subId);
    if (!doc) return '<p>DOCUMENT LOADING...</p>';
    const en = subId.endsWith('-en');
    const jp = subId === 'jp-android';
    const quick = /^(tw-(mumu|phone|client)|jp-android)/.test(subId)
      ? '<div class="quick-links">' +
        (jp ? link('jpXapk', 'jp-xapk', 'JP XAPK') : link('twXapk', 'tw-xapk', 'TW XAPK')) +
        (subId.startsWith('tw-phone') || doc.archived || (separate && subId === 'tw-client-113') ? '' : link('tools', 'tools', en ? 'Tools ZIP' : '安装工具 ZIP')) +
        '<a href="#home/integrity">SHA-256</a><a href="#home/exedra-downloads">' + (en ? 'All downloads' : '全部下载') + '</a></div>'
      : '';
    return '<p class="content-kicker">EXEDRA / GUIDE / ' + escapeHtml(subId.replace('tw-client-113', 'tw-client').toUpperCase()) + '</p>' + quick +
      renderMarkdown(doc.content, doc.path) +
      (doc.archived ? '<details class="terminal-details"><summary>' +
        (en ? 'Archived instructions · older versions only' : '展开历史教程（仅适用于旧版本）') +
        '</summary>' + renderMarkdown(doc.archived, doc.path) + '</details>' : '');
  }

  if (subId === 'contact-about') return contactHtml();
  return '<p class="content-kicker">OPERATOR / PROFILE</p><h2>MadeInMagius</h2>' +
    '<p>我进行插画、角色创作和 Cosplay以及程序开发。我会把自己喜欢的作品从单纯的游戏内容进一步制作成可以阅读、搜索、互动和长期保存的数字项目。</p><p>目前主要围绕《魔法纪录》《Magia Exedra》等作品进行开发。也在逐渐尝试把这些项目中积累的经验扩展到更多游戏和作品上。</p><p>在《魔法纪录》相关项目中，我制作了基于美服私服的中文化国服， L2D 网站，并整合 ADV 剧情播放。同时开发角色称呼、身高等资料查询、角色剧情搜索、角色同时出场统计以及魔女文字 OCR 等功能，并将这些系统互相连接，让搜索到的内容可以直接进入剧情阅读、游戏剧情播放。剧情阅读部分也在逐渐从一个单独作品的网站，发展成更通用的 ADV 浏览器，也在尝试兼容不同作品，并继续完善这套通用的保存与播放框架。</p><p>在《Magia Exedra》相关项目中，我正在制作 3D 角色互动系统，计划实现舞台调度、关键帧时间轴和完整的实时演出系统。</p><p>我也会制作其他独立工具，例如网易云下架音乐歌单导出工具、Bilibili 粉丝取关记录与查询工具等。</p>' +
    '<div class="quick-links"><a href="https://github.com/HiiragiNemu" target="_blank" rel="noreferrer">GITHUB ↗</a>' +
    '<a href="https://space.bilibili.com/625821" target="_blank" rel="noreferrer">BILIBILI ↗</a></div>';
}
