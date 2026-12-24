// MadeInMagius PixEz Pulse Android In-App Update Manifest Endpoint
// Serves GET /updates/pixiv/latest.json (keeps HiiragiNemu/pixez-pulse PRIVATE via GITHUB_RELEASES_TOKEN)

const REPO = 'HiiragiNemu/pixez-pulse';
const EXPECTED_PACKAGE = 'com.hiiraginemu.pixezpulse';
const PUBLIC_APK_URL = 'https://madeinmagius-site.pages.dev/downloads/pixiv/android';

const FALLBACK = Object.freeze({
  "schema": "madeinmagius-android-update/v1",
  "packageName": "com.hiiraginemu.pixezpulse",
  "version": "2.2.10",
  "versionCode": 10010319,
  "minSdk": 24,
  "apk_url": "https://madeinmagius-site.pages.dev/downloads/pixiv/android",
  "size": 55776132,
  "sha256": "d4a0fcb4a0746f379b8b1a0daadd6597d5b2125493cd99efe4ca4e904897e3de",
  "releaseNotes": "PixEz Pulse v2.2.10 更新说明：\n- 根治后台 Mali GL / GPU 显存堆积：新增全局 PixEzMemoryGuard 生命周期守卫，收紧 Flutter ImageCache 上限（60 张 / 64 MiB），切后台在系统冻结前同步卸载常驻图片与动图帧并触发原生 GPU / Coil 缓存清理，同时恢复 Flutter 3.47.9 原生 Impeller Vulkan 渲染后端。\n- 全链路按需降采样与泄漏修复：为首页瀑布流、画廊网格、详情页、缩放页、头像与个人主页启用像素级 memCacheWidth / ResizeImage 降采样；修复拓扑图导出 ui.Image、缩放页 PageController 与横屏详情 ScrollController 泄漏，加固 MainActivity 通道解绑与低内存 GIF 编码。\n- 高刷流畅度优化：移除底栏全宽 BackdropFilter 实时模糊，增加卡片 RepaintBoundary 并消除相关作品网格逐格全表分配与重复系统栏 IPC。\n- 保留 2.2.8 / 2.2.9 语言即时切换、按需存储授权与更新包安全校验。"
});

function githubHeaders(token, accept = 'application/vnd.github+json') {
  return {
    Accept: accept,
    Authorization: `Bearer ${token}`,
    'User-Agent': 'MadeInMagius-PixEzPulse-Update/1',
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

function jsonResponse(value, source, status = 200) {
  return new Response(JSON.stringify(value, null, 2) + '\n', {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=60, s-maxage=60',
      'access-control-allow-origin': '*',
      'x-content-type-options': 'nosniff',
      'x-update-source': source,
    },
  });
}

function normalizeSha256(value) {
  const m = String(value || '').trim().match(/^(?:sha256:)?([0-9a-fA-F]{64})$/);
  return m ? m[1].toLowerCase() : null;
}

async function fetchGithubAssetJson(asset, token) {
  const first = await fetch(asset.url, {
    headers: githubHeaders(token, 'application/octet-stream'),
    redirect: 'manual',
  });
  let res = first;
  if (first.status >= 300 && first.status < 400) {
    const loc = first.headers.get('location');
    if (!loc) throw new Error('redirect missing location');
    res = await fetch(loc, { redirect: 'follow' });
  }
  if (!res.ok) throw new Error(`asset fetch failed: ${res.status}`);
  return res.json();
}

export async function onRequestGet(context) {
  const file = String(context.params?.file || '').toLowerCase();
  if (file !== 'latest.json' && file !== 'android.json') {
    return jsonResponse({ error: 'Not found' }, 'not-found', 404);
  }

  const token = context.env?.GITHUB_RELEASES_TOKEN || context.env?.GITHUB_TOKEN || '';
  if (!token) {
    return jsonResponse(FALLBACK, 'fallback-no-token', 200);
  }

  try {
    const relRes = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: githubHeaders(token),
    });
    if (!relRes.ok) return jsonResponse(FALLBACK, 'fallback-release-error', 200);
    const release = await relRes.json();
    const assets = Array.isArray(release.assets) ? release.assets : [];
    const apkAsset = assets.find((a) => /\.apk$/i.test(a.name || ''));
    const manifestAsset = assets.find((a) => /pixez-pulse-manifest\.json$/i.test(a.name || ''));

    if (!apkAsset) return jsonResponse(FALLBACK, 'fallback-no-apk', 200);

    if (!manifestAsset) return jsonResponse(FALLBACK, 'fallback-no-manifest', 200);
    const manifest = await fetchGithubAssetJson(manifestAsset, token);
    const { version, versionCode, minSdk, size } = manifest;
    const sha256 = normalizeSha256(manifest.sha256);
    // Assets are replaced before the manifest. Do not mix two builds during that gap.
    if (manifest.schema !== FALLBACK.schema || manifest.packageName !== EXPECTED_PACKAGE ||
        !/^\d+\.\d+\.\d+$/.test(version) || !Number.isSafeInteger(versionCode) ||
        versionCode < FALLBACK.versionCode || !Number.isSafeInteger(minSdk) || minSdk < 1 ||
        (versionCode === FALLBACK.versionCode && (version !== FALLBACK.version || sha256 !== FALLBACK.sha256 || minSdk !== FALLBACK.minSdk)) ||
        !Number.isSafeInteger(size) || size <= 0 || size !== apkAsset.size ||
        !sha256 || sha256 !== normalizeSha256(apkAsset.digest)) {
      return jsonResponse(FALLBACK, 'fallback-inconsistent-release', 200);
    }
    const releaseNotes = String(manifest.releaseNotes || release.name || version);
    return jsonResponse(
      {
        schema: 'madeinmagius-android-update/v1',
        packageName: EXPECTED_PACKAGE,
        version,
        versionCode,
        minSdk,
        apk_url: PUBLIC_APK_URL,
        size,
        sha256,
        publishedAt: apkAsset.updated_at || release.published_at || null,
        releaseNotes,
      },
      'github-release',
      200
    );
  } catch (_) {
    return jsonResponse(FALLBACK, 'fallback-exception', 200);
  }
}
