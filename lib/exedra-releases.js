import releases from '../data/releases.json' with { type: 'json' };

const snapshot = releases.projects.exedra;
const repo = 'HiiragiNemu/MagiaExedraTWTools';
export const exedraKinds = { 'tw-xapk': 'twXapk', 'jp-xapk': 'jpXapk', tools: 'tools' };
const filenames = {
  twXapk: /^tw\.sonet\.magiaexedra-(\d+)\.(\d+)\.(\d+)-(\d+)\.xapk$/i,
  jpXapk: /^com\.aniplex\.magia\.exedra\.jp-(\d+)\.(\d+)\.(\d+)-(\d+)\.xapk$/i,
  tools: /^MagiaExedraTWJPTools-v(\d+)\.(\d+)\.(\d+)\.zip$/i,
};

function version(key, name) {
  const parts = filenames[key].exec(name)?.slice(1).map(Number);
  return parts?.every(Number.isSafeInteger) ? parts : null;
}

function compare(a, b) {
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return 0;
}

// The three products ship independently. Rank by numeric version, then Android
// build, not release list order. Stream the pinned build only if its bytes match.
function select(key, list) {
  const fixed = snapshot.assets[key];
  const floor = version(key, fixed.name);
  if (!floor) throw new Error('Invalid Exedra snapshot filename: ' + fixed.name);
  let best = floor;
  let selected;
  for (const release of list) {
    if (!release || release.draft || release.prerelease || !release.tag_name || !Array.isArray(release.assets)) continue;
    for (const asset of release.assets) {
      const next = version(key, asset?.name);
      if (!next || compare(next, best) < 0) continue;
      // Only the GitHub API receives the bearer token during streaming.
      if (typeof asset.url !== 'string' || !asset.url.startsWith('https://api.github.com/') || !Number.isSafeInteger(asset.size) ||
          asset.size <= 0 || !/^sha256:[a-f0-9]{64}$/i.test(asset.digest) ||
          (asset.state && asset.state !== 'uploaded')) continue;
      const pinned = compare(next, floor) === 0;
      if (pinned && (asset.name !== fixed.name || asset.size !== fixed.size || asset.digest !== fixed.digest)) continue;
      best = next;
      const { id, name, size, digest, content_type, url } = asset;
      selected = {
        tag: release.tag_name,
        published_at: release.published_at,
        asset: {
          id, name, size, digest, content_type, url,
          browser_download_url: pinned ? fixed.browser_download_url :
            'https://github.com/' + repo + '/releases/download/' + encodeURIComponent(release.tag_name) + '/' + encodeURIComponent(name),
        },
      };
    }
  }
  return selected || {
    tag: new URL(fixed.browser_download_url).pathname.split('/').at(-2),
    published_at: snapshot.published_at,
    asset: fixed,
  };
}

export async function resolveExedra(githubJson, token) {
  let list = [];
  if (token) {
    try {
      const result = await githubJson('https://api.github.com/repos/' + repo + '/releases?per_page=30', token);
      if (Array.isArray(result)) list = result;
    } catch {
      // An unavailable release index must not hide the verified public assets.
    }
  }

  const assets = {};
  const source_tags = {};
  const dates = [];
  for (const [kind, key] of Object.entries(exedraKinds)) {
    const { asset, tag, published_at } = select(key, list);
    assets[key] = {
      ...asset,
      content_type: asset.content_type || (key === 'tools' ? 'application/zip' : 'application/xapk-package-archive'),
      download: './downloads/exedra/' + kind,
    };
    source_tags[key] = tag;
    if (published_at) dates.push(published_at);
  }
  return {
    tag: 'multi-release', name: snapshot.name, release_url: snapshot.release_url,
    published_at: dates.sort().at(-1) || null, source_tags, assets,
  };
}
