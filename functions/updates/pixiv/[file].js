// MadeInMagius PixEz Pulse Android In-App Update Manifest Endpoint
// Serves GET /updates/pixiv/latest.json (keeps HiiragiNemu/pixez-pulse PRIVATE via GITHUB_RELEASES_TOKEN)

const REPO = 'HiiragiNemu/pixez-pulse';
const EXPECTED_PACKAGE = 'com.hiiraginemu.pixezpulse';
const PUBLIC_APK_URL = 'https://madeinmagius-site.pages.dev/downloads/pixiv/android';

const FALLBACK = Object.freeze({
  "schema": "madeinmagius-android-update/v1",
  "packageName": "com.hiiraginemu.pixezpulse",
  "version": "2.2.12",
  "versionCode": 10010321,
  "minSdk": 24,
  "apk_url": "https://madeinmagius-site.pages.dev/downloads/pixiv/android",
  "size": 55785564,
  "sha256": "660a32f1f476ed54731c791a8cdf5d759d5942e369400d1ee54cf3b88883b53d",
  "releaseNotes": "PixEz Pulse v2.2.12 更新说明：\n- 全面适配 LTPO（1-120/144Hz）、Android 15/16 原生 ARR 与三档离散无缝屏（60/90/120Hz）：触摸及 4 秒惯性滚动窗口内全速跑满最高刷，静止看图后自动释放锁频投票允许 LTPO 降频至 1-24Hz / 三档屏降频至 60Hz 省电降温；自动模式统一采用仅无缝切换策略，老旧非无缝机型不反复切屏、零闪烁；60Hz 屏零介入，省电模式自动回落，手动档位持续锁定。\n- 修复复查发现的 3 处退后台与清晰度细节：多 P 缩放页退后台切回精准恢复当前页码不再跳回首张；竖排无显式高度多 P 作品退后台挂起保留上次渲染高度防偏移；瀑布流自适应列宽同步精准计算降采样尺寸。\n- 完整保留 2.2.10/2.2.11 Impeller Vulkan 渲染后端、后台 GPU 显存清理与 2.2.8/2.2.9 全部功能。"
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
