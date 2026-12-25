// MadeInMagius PixEz Pulse Android In-App Update Manifest Endpoint
// Serves GET /updates/pixiv/latest.json (keeps HiiragiNemu/pixez-pulse PRIVATE via GITHUB_RELEASES_TOKEN)

const REPO = 'HiiragiNemu/pixez-pulse';
const EXPECTED_PACKAGE = 'com.hiiraginemu.pixezpulse';
const PUBLIC_APK_URL = 'https://madeinmagius-site.pages.dev/downloads/pixiv/android';

const FALLBACK = Object.freeze({
  "schema": "madeinmagius-android-update/v1",
  "packageName": "com.hiiraginemu.pixezpulse",
  "version": "2.2.11",
  "versionCode": 10010320,
  "minSdk": 24,
  "apk_url": "https://madeinmagius-site.pages.dev/downloads/pixiv/android",
  "size": 55781644,
  "sha256": "856ac98bda65a687bed2a49ba1d7604ebbdd6bdd9b8621ac3c25095a85370545",
  "releaseNotes": "PixEz Pulse v2.2.11 更新说明：\n- 新增通用 Android 高刷与自适应刷新率（ARR）适配：默认自动选择当前分辨率最高刷新率，同时兼容 60/90/120/144/165Hz 离散档位切换设备（preferredDisplayModeId + preferredRefreshRate + Surface.setFrameRate）与 Android 15/16 原生 ARR 设备（View.REQUESTED_FRAME_RATE_CATEGORY_HIGH）。\n- 支持省电模式自动回落、切前后台/窗口焦点/显示变化自动重应用；「平台设置 → 显示模式」新增「自动最高刷新率（推荐）」与实时刷新率显示，并保留手动锁定档位选项。\n- 保留 2.2.10 Impeller Vulkan 渲染后端、后台 GPU 显存自动清理与全链路按需降采样优化。"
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
