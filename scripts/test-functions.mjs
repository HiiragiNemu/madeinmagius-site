import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { onRequestGet as releases } from '../functions/api/releases.js';
import { onRequestGet as download, onRequestHead as headDownload } from '../functions/downloads/[project]/[kind].js';

const originalFetch = globalThis.fetch;

const fixtures = {
  'HiiragiNemu/pixez-pulse': {
    tag_name:'v1.0.0', name:'PixEz Pulse test', published_at:'2026-11-24T00:00:00Z',
    html_url:'https://example.test/pixiv',
    assets:[
      {id:51,name:'PixEz-Pulse-v1.0.0-android-release.apk',size:3,digest:'sha256:px-apk',content_type:'application/vnd.android.package-archive',url:'https://api.github.test/assets/51'},
      {id:52,name:'pixtag-companion.user.js',size:4,digest:'sha256:px-js',content_type:'application/javascript',url:'https://api.github.test/assets/52'},
    ],
  },
  'HiiragiNemu/Bilibili-Follower-Snapshot': {
    tag_name:'v9.9.9', name:'Bilibili test', published_at:'2026-09-19T00:00:00Z',
    html_url:'https://example.test/bilibili',
    assets:[
      {id:11,name:'Bilibili-Follower-Snapshot-Companion-v9.9.9.apk',size:3,digest:'sha256:aaa',content_type:'application/vnd.android.package-archive',url:'https://api.github.test/assets/11'},
      {id:12,name:'bilibili-follower-snapshot-v9.9.9.user.js',size:4,digest:'sha256:bbb',content_type:'application/javascript',url:'https://api.github.test/assets/12'},
    ],
  },
  'HiiragiNemu/netease-cloudmusic-delisted-exporter': {
    tag_name:'v2.1.0', name:'NetEase old private release', published_at:'2026-08-23T00:00:00Z',
    html_url:'https://example.test/netease',
    assets:[
      {id:21,name:'NeteasePlaylistExporter-v2.1.0-windows-x64.zip',size:5,digest:'sha256:old-win',content_type:'application/zip',url:'https://api.github.test/assets/21'},
      {id:22,name:'NeteasePlaylistExporter-v2.1.0-python.zip',size:6,digest:'sha256:old-python',content_type:'application/zip',url:'https://api.github.test/assets/22'},
    ],
  },
};

const staticProjects = JSON.parse(await readFile(new URL('../data/releases.json', import.meta.url))).projects;
const snapshot = staticProjects.exedra;
const routes = { twXapk: 'tw-xapk', jpXapk: 'jp-xapk', tools: 'tools' };
const env = { GITHUB_RELEASES_TOKEN: 'fake-token' };
const sha = digit => 'sha256:' + digit.repeat(64);
const live = (name, id) => ({
  id, name, size: 3, digest: sha(String(id % 10)), state: 'uploaded',
  url: 'https://api.github.com/repos/HiiragiNemu/MagiaExedraTWTools/releases/assets/' + id,
});
const newer = [
  { tag_name: 'tw-jp-tools-v9.0.0', published_at: '2090-09-19T00:00:00Z',
    assets: [live('MagiaExedraTWJPTools-v9.0.0.zip', 31)] },
  { tag_name: 'v9.0.0', published_at: '2090-09-17T00:00:00Z',
    assets: [live('tw.sonet.magiaexedra-9.0.0-99999999.xapk', 33)] },
];
const unpublished = ['draft', 'prerelease'].map(flag => ({
  tag_name: flag, [flag]: true, published_at: '2099-01-01T00:00:00Z',
  assets: [
    live('com.aniplex.magia.exedra.jp-99.0.0-99999999.xapk', 91),
    live('tw.sonet.magiaexedra-99.0.0-99999999.xapk', 92),
    live('MagiaExedraTWJPTools-v99.0.0.zip', 93),
  ],
}));
let exedraReleases = [...unpublished, ...newer];
let binaryFailure = 0;

function exedraDownload(key, method = 'GET', headers, environment = env) {
  const kind = routes[key];
  const handler = method === 'HEAD' ? headDownload : download;
  return handler({
    env: environment, params: { project: 'exedra', kind },
    request: new Request('https://site.test/downloads/exedra/' + kind, { method, headers }),
  });
}

async function checkSnapshot(environment = env, expectedStatus = 200) {
  const response = await releases({ env: environment });
  assert.equal(response.status, expectedStatus);
  const { projects: { exedra } } = await response.json();
  assert.equal(exedra.published_at, snapshot.published_at);
  for (const [key, kind] of Object.entries(routes)) {
    const fixed = snapshot.assets[key];
    assert.equal(exedra.assets[key].download, './downloads/exedra/' + kind);
    for (const field of ['name', 'size', 'digest', 'browser_download_url']) {
      assert.equal(exedra.assets[key][field], fixed[field]);
    }
    assert.equal(exedra.source_tags[key], new URL(fixed.browser_download_url).pathname.split('/').at(-2));
    for (const method of ['GET', 'HEAD']) {
      const reply = await exedraDownload(key, method, { Range: 'bytes=0-1' }, environment);
      assert.equal(reply.status, 302);
      assert.equal(reply.headers.get('location'), fixed.browser_download_url);
      assert.equal(reply.headers.get('content-length'), null);
      assert.ok(!JSON.stringify([...reply.headers]).includes('fake-token'));
    }
  }
}

globalThis.fetch = async (input, init = {}) => {
  const url = String(input);

  if (url.includes('HiiragiNemu/MagiaExedraTWTools/releases?per_page=30')) {
    if (exedraReleases === 'throw') throw new Error('offline');
    if (exedraReleases === 'http-error') return new Response(null, { status: 403 });
    if (exedraReleases === 'bad-json') return new Response('not JSON');
    return new Response(JSON.stringify(exedraReleases),{status:200,headers:{'content-type':'application/json'}});
  }

  const latest = url.match(/repos\/(.+)\/releases\/latest$/);
  if (latest) {
    const key = decodeURIComponent(latest[1]);
    const body = fixtures[key];
    return body
      ? new Response(JSON.stringify(body),{status:200,headers:{'content-type':'application/json'}})
      : new Response('missing',{status:404});
  }

  if (url.startsWith('https://madeinmagius-site.pages.dev/downloads/legacy/netease/v2.5.1/')) {
    const range = new Headers(init.headers || {}).get('range');
    if (range === 'bytes=0-1') {
      return new Response(new Uint8Array([1,2]),{
        status:206,
        headers:{'content-range':'bytes 0-1/18331073','content-length':'2','accept-ranges':'bytes'},
      });
    }
    return new Response(new Uint8Array([1,2,3]),{status:200,headers:{'accept-ranges':'bytes'}});
  }

  const asset = url.match(/\/assets\/(\d+)$/);
  if (asset) {
    if (binaryFailure === 'throw') throw new Error('offline');
    if (binaryFailure) return new Response(null, { status: binaryFailure });
    return new Response(null,{status:302,headers:{location:`https://objects.test/${asset[1]}`}});
  }

  const object = url.match(/objects\.test\/(\d+)$/);
  if (object) {
    const range = new Headers(init.headers || {}).get('range');
    if (range === 'bytes=0-1') {
      return new Response(new Uint8Array([1,2]),{
        status:206,
        headers:{
          'content-type':'application/octet-stream',
          'content-range':'bytes 0-1/3',
          'content-length':'2',
          'accept-ranges':'bytes',
        },
      });
    }
    return new Response(new Uint8Array([1,2,3]),{
      status:200,
      headers:{'content-type':'application/octet-stream','accept-ranges':'bytes'},
    });
  }

  return new Response('unexpected ' + url,{status:500});
};

try {
  const metadata = await releases({env:{GITHUB_RELEASES_TOKEN:'fake-token'}});
  assert.equal(metadata.status,200);
  const data = await metadata.json();

  assert.equal(data.source,'cloudflare-live');
  assert.equal(data.projects.pixiv.tag,'v1.0.0');
  assert.equal(data.projects.pixiv.assets.android.download,'./downloads/pixiv/android');
  assert.equal(data.projects.bilibili.tag,'v9.9.9');
  assert.equal(data.projects.bilibili.assets.android.download,'./downloads/bilibili/android');
  assert.equal(data.projects.bilibili.assets.userscript.name,'bilibili-follower-snapshot-v0.3.5.user.js');
  assert.equal(data.projects.bilibili.assets.userscript.size,209428);
  assert.equal(data.projects.bilibili.assets.userscript.digest,'sha256:f27e234e25b2563fe187f2fe900ecaf04c326421eb731553b5b0c09745091ad6');
  assert.equal(data.projects.bilibili.assets.userscript.source_commit,'d63437e8875a794c0d7b1cc95d7865aaad20e28f');
  assert.equal(data.projects.bilibili.assets.userscript.download,'./downloads/bilibili/userscript');
  assert.deepEqual(data.projects.bilibili.assets.userscript, staticProjects.bilibili.assets.userscript,
    'API and static mirror must expose the same script, version, bytes and source commit');
  assert.equal(data.projects.bilibili.assets.sourceZip, undefined);
  assert.equal(data.projects.bilibili.assets.consoleScript.download,'./downloads/bilibili-follower-snapshot-console.js');
  assert.equal(data.projects.bilibili.assets.consoleText.download,'./downloads/bilibili-follower-snapshot-console.txt');

  // The private NetEase repository currently exposes an older release. The live
  // Cloudflare layer must never downgrade the public v2.5.1 assets.
  assert.equal(data.projects.netease.tag,'v2.5.1');
  assert.equal(data.projects.netease.source,'legacy-public-fallback');
  assert.equal(data.projects.netease.assets.windows.name,'NeteasePlaylistExporter-v2.5.1-windows-x64.zip');
  assert.equal(data.projects.netease.assets.androidFull.download,'./downloads/netease/android-full');
  assert.equal(data.projects.netease.assets.androidStore, undefined);
  assert.equal(data.projects.netease.assets.androidAab, undefined);
  assert.equal(data.projects.netease.assets.source, undefined);

  assert.equal(data.projects.exedra.assets.twXapk.name,'tw.sonet.magiaexedra-9.0.0-99999999.xapk');
  assert.equal(data.projects.exedra.assets.twXapk.download,'./downloads/exedra/tw-xapk');
  assert.equal(data.projects.exedra.assets.jpXapk.name,snapshot.assets.jpXapk.name);
  assert.equal(data.projects.exedra.assets.jpXapk.download,'./downloads/exedra/jp-xapk');
  assert.equal(data.projects.exedra.assets.tools.name,'MagiaExedraTWJPTools-v9.0.0.zip');
  assert.equal(data.projects.exedra.published_at,'2090-09-19T00:00:00Z');
  assert.equal(data.projects.exedra.source_tags.twXapk,'v9.0.0');
  assert.equal((await exedraDownload('twXapk', 'HEAD')).headers.get('x-release-digest'), sha('3'));
  assert.ok(!JSON.stringify(data).includes('fake-token'));

  const binary = await download({
    env:{GITHUB_RELEASES_TOKEN:'fake-token'},
    params:{project:'bilibili',kind:'android'},
    request:new Request('https://site.test/downloads/bilibili/android'),
  });
  assert.equal(binary.status,200);
  assert.match(binary.headers.get('content-disposition') || '',/Bilibili-Follower-Snapshot-Companion/);
  assert.equal(binary.headers.get('x-release-digest'),'sha256:aaa');

  const partial = await download({
    env:{GITHUB_RELEASES_TOKEN:'fake-token'},
    params:{project:'bilibili',kind:'android'},
    request:new Request('https://site.test/downloads/bilibili/android',{headers:{Range:'bytes=0-1'}}),
  });
  assert.equal(partial.status,206);
  assert.equal(partial.headers.get('content-range'),'bytes 0-1/3');
  assert.equal(partial.headers.get('content-length'),'2');

  const removedSource = await download({
    env:{GITHUB_RELEASES_TOKEN:'fake-token'},
    params:{project:'bilibili',kind:'source'},
    request:new Request('https://site.test/downloads/bilibili/source'),
  });
  assert.equal(removedSource.status,404);

  const removedStore = await download({
    env:{GITHUB_RELEASES_TOKEN:'fake-token'},
    params:{project:'netease',kind:'android-store'},
    request:new Request('https://site.test/downloads/netease/android-store'),
  });
  assert.equal(removedStore.status,404);

  const removedAab = await download({
    env:{GITHUB_RELEASES_TOKEN:'fake-token'},
    params:{project:'netease',kind:'android-aab'},
    request:new Request('https://site.test/downloads/netease/android-aab'),
  });
  assert.equal(removedAab.status,404);

  const removedNeteaseSource = await download({
    env:{GITHUB_RELEASES_TOKEN:'fake-token'},
    params:{project:'netease',kind:'source'},
    request:new Request('https://site.test/downloads/netease/source'),
  });
  assert.equal(removedNeteaseSource.status,404);

  const neteaseHead = await headDownload({
    env:{GITHUB_RELEASES_TOKEN:'fake-token'},
    params:{project:'netease',kind:'windows'},
    request:new Request('https://site.test/downloads/netease/windows',{method:'HEAD'}),
  });
  assert.equal(neteaseHead.status,200);
  assert.equal(neteaseHead.headers.get('content-length'),'18331073');
  assert.equal(neteaseHead.headers.get('x-release-digest'),'sha256:2cca372d639cb0a1d3fb0d53ef7188246d44e3ce2eeaa2e06e86fc7e366daa73');

  const missing = await download({
    env:{GITHUB_RELEASES_TOKEN:'fake-token'},
    params:{project:'bad',kind:'bad'},
    request:new Request('https://site.test/downloads/bad/bad'),
  });
  assert.equal(missing.status,404);

  // An incomplete list keeps the two newer products live and JP on its public snapshot.
  assert.equal((await exedraDownload('jpXapk')).headers.get('location'), snapshot.assets.jpXapk.browser_download_url);
  assert.equal((await exedraDownload('tools', 'HEAD')).headers.get('x-release-digest'), sha('1'));

  // Unsorted releases, numeric minor versions, and distinct builds of the same XAPK.
  const jp = live('com.aniplex.magia.exedra.jp-9.10.0-100.xapk', 44);
  exedraReleases.push(
    { tag_name: 'jp-v9.9.0', assets: [live('com.aniplex.magia.exedra.jp-9.9.0-999.xapk', 45)] },
    { tag_name: 'jp-v9.10.0', assets: [jp, live('com.aniplex.magia.exedra.jp-9.10.0-99.xapk', 46)] },
  );
  const chosen = (await (await releases({ env })).json()).projects.exedra.assets.jpXapk;
  assert.equal(chosen.name, jp.name);
  assert.equal(chosen.url, undefined);
  assert.equal((await exedraDownload('jpXapk')).status, 200);
  const range = await exedraDownload('jpXapk', 'GET', { Range: 'bytes=0-1' });
  assert.equal(range.status, 206);
  assert.equal(range.headers.get('content-range'), 'bytes 0-1/3');
  assert.equal(range.headers.get('content-length'), '2');
  assert.equal(range.headers.get('x-release-digest'), jp.digest);

  // A failed binary proxy must not send users to a different version than the API advertised.
  for (binaryFailure of [503, 'throw']) {
    const direct = await exedraDownload('jpXapk');
    assert.equal(direct.status, 302);
    assert.equal(direct.headers.get('location'), chosen.browser_download_url);
  }
  binaryFailure = 416;
  assert.equal((await exedraDownload('jpXapk')).status, 416);
  binaryFailure = 0;

  const fixed = snapshot.assets.twXapk;
  const same = { ...live(fixed.name, 47), size: fixed.size, digest: fixed.digest };
  exedraReleases = [{ tag_name: 'same', assets: [same] }];
  assert.equal((await exedraDownload('twXapk', 'HEAD')).headers.get('x-release-digest'), fixed.digest);
  const stale = [{ tag_name: 'stale', assets: [
    live('tw.sonet.magiaexedra-0.0.1-1.xapk', 51),
    live('com.aniplex.magia.exedra.jp-0.0.1-1.xapk', 52),
    live('MagiaExedraTWJPTools-v0.0.1.zip', 53),
    { ...same, digest: sha('0') }, { ...same, size: 1 },
    { ...jp, digest: null }, { ...jp, state: 'starter' }, { ...jp, url: 'https://unexpected.test/' },
  ] }];
  for (exedraReleases of [unpublished, [], stale, { unexpected: true }, 'http-error', 'bad-json', 'throw']) {
    await checkSnapshot();
  }
  await checkSnapshot({}, 503); // Global configuration status stays unchanged.
  assert.equal((await download({ env: {}, params: { project: 'bilibili', kind: 'android' } })).status, 503);
  globalThis.fetch = async () => { throw new Error('all repositories offline'); };
  await checkSnapshot(env, 502);

  console.log('cloudflare function tests: ok; Exedra stable selection, public fallback, failures, GET/HEAD/Range');
} finally {
  globalThis.fetch = originalFetch;
}


const buildScript = await readFile(new URL('./build.mjs', import.meta.url), 'utf8');
assert.match(
  buildScript,
  /include:\['\/api\/\*','\/downloads\/\*','\/updates\/\*'\]/,
  'Cloudflare routes must include dynamic update endpoints'
);
