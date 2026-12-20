// MadeInMagius PixEz Pulse Android In-App Update Manifest Endpoint
// Serves GET /updates/pixiv/latest.json (keeps HiiragiNemu/pixez-pulse PRIVATE via GITHUB_RELEASES_TOKEN)

const REPO = 'HiiragiNemu/pixez-pulse';
const EXPECTED_PACKAGE = 'com.hiiraginemu.pixezpulse';
const PUBLIC_APK_URL = 'https://madeinmagius-site.pages.dev/downloads/pixiv/android';

const FALLBACK = Object.freeze({
  "schema": "madeinmagius-android-update/v1",
  "packageName": "com.hiiraginemu.pixezpulse",
  "version": "2.2.8",
  "versionCode": 10010317,
  "minSdk": 24,
  "apk_url": "https://madeinmagius-site.pages.dev/downloads/pixiv/android",
  "size": 55723068,
  "sha256": "43b2ae52d99622c3a74bf8f5de8efc436f28b36ced33003684ab8f3f7cb84c5f",
  "releaseNotes": "PixEz Pulse v2.2.8 更新说明：\n- 首次启动、语言引导、登录和访客分析不再申请图库权限。旧版 Android 仅在保存时按需申请，批量保存共享一次请求。\n- 修复主页重建后的重复订阅及保存失败却显示成功的问题，失败任务可重试。\n- 更新窗口支持小屏滚动；缺失有效 SHA-256 时停用应用内安装，取消下载后不再启动安装器。"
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
