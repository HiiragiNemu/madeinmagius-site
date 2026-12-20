import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { onRequestGet } from '../functions/updates/pixiv/[file].js';
import { renderContent } from '../assets/content.js';

const releases = JSON.parse(await readFile(new URL('../data/releases.json', import.meta.url), 'utf8'));
const pixiv = releases.projects.pixiv;
const ctx = { params: { file: 'latest.json' }, env: {} };
const old = await onRequestGet(ctx);
const fallback = await old.json();
assert.equal(old.headers.get('x-update-source'), 'fallback-no-token');
assert.equal(fallback.size, pixiv.assets.android.size);
assert.equal('sha256:' + fallback.sha256, pixiv.assets.android.digest);
assert.ok(pixiv.assets.source?.size > 0);
assert.ok(renderContent('pixiv','android',{releases}).includes('PIXEZ PULSE / v' + fallback.version + ' ·'));
assert.equal((await onRequestGet({...ctx, params:{file:'wrong'}})).status,404);

const savedFetch = globalThis.fetch;
try {
  ctx.env.GITHUB_RELEASES_TOKEN = 'fixture';
  const release = {
    name: 'Updated version',
    assets:[
      {name:'app.apk', size:1234, digest:'sha256:'+'1'.repeat(64)},
      {name:'pixez-pulse-manifest.json', url:'https://test.invalid/manifest'}
    ]
  };
  const expected = {...fallback, version:'5.0.0', versionCode:44556677, minSdk:26, size:1234, sha256:'1'.repeat(64)};
  let manifest;
  globalThis.fetch = async url => {
    if (String(url).endsWith('/releases/latest')) return Response.json(release);
    assert.equal(url, release.assets[1].url);
    return Response.json(manifest);
  };
  for (const change of [{size:1},{packageName:'bad'},{schema:null},{sha256:'2'.repeat(64)},
      {versionCode:0},{versionCode:fallback.versionCode-1},{versionCode:fallback.versionCode},{minSdk:-1},{version:'v2'},{sha256:null}]) {
    manifest = {...expected,...change};
    const response = await onRequestGet(ctx);
    assert.equal(response.headers.get('x-update-source'), 'fallback-inconsistent-release');
    assert.deepEqual(await response.json(), fallback);
  }
  manifest = expected;
  for (const file of ['latest.json','android.json']) {
    const response = await onRequestGet({...ctx,params:{file}});
    assert.equal(response.headers.get('x-update-source'), 'github-release');
    const body = await response.json();
    for (const key of ['version','versionCode','sha256','size','minSdk']) assert.equal(body[key],expected[key]);
  }
  release.assets.pop();
  assert.equal((await onRequestGet(ctx)).headers.get('x-update-source'), 'fallback-no-manifest');
  console.log('PIXEZ_UPDATE_PASS: both routes, tag vs version, mixed assets and invalid metadata');
} finally { globalThis.fetch = savedFetch; }
