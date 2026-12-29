import { checkExedra, snapshotSource } from './sync-exedra.mjs';
import { versionStaticAssets } from './version-static-assets.mjs';
import { spawnSync } from 'node:child_process';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const checkOnly = process.argv.includes('--check');
const snapshotCheck = spawnSync(process.execPath, ['scripts/update-magireco-snapshot.mjs','--metadata','data/magireco-release.signed.json','--check'], {encoding:'utf8'});
if(snapshotCheck.status !== 0) throw new Error('Revision3 signed snapshot check failed: '+snapshotCheck.stdout+snapshotCheck.stderr);
console.log(snapshotCheck.stdout.trim());
const required = [
  'index.html',
  'assets/styles.css',
  'assets/submenu.css',
  'assets/app.js',
  'assets/content.js',
  'assets/works.js',
  'nightdesk/index.html', 'nightdesk/app.js', 'nightdesk/style.css', 'nightdesk/sw.js',
  'assets/effects.js',
  'assets/magius-mark.svg',
  'assets/magius-link-wordmark.svg',
  'assets/lofi-grain.svg',
  'assets/fonts/night-pixel/fusion-pixel-12px-monospaced-zh_hans.2026.07.20.woff2',
  'assets/fonts/night-pixel/fusion-pixel-12px-monospaced-ja.2026.07.20.woff2',
  'assets/fonts/night-pixel/OFL.txt',
  'data/releases.json',

  'assets/magireco-loader.js',
  'data/exedra-docs.json',
  'data/exedra-integrity.json',
];
for (const path of required) {
  if (!existsSync(path)) throw new Error(`Missing required site file: ${path}`);
}

const index = await readFile('index.html','utf8');
for (const token of ['./assets/styles.css','./assets/submenu.css','./assets/app.js','FOLDERS','WORKS','开发作品','works-language','NETEASE','PIXIV','EXEDRA TW / JP','MADE IN MAGIUS']) {
  if (!index.includes(token)) throw new Error(`index.html missing required token: ${token}`);
}
for (const rejected of ['独立分发','HTTPS 直链','本站直链','版本可核对','左侧选择程序，连接线会点亮','商店版','GOOGLE PLAY AAB','SOURCE ZIP','SOURCE TAR.GZ','MUMU DEMO SCRIPT','演示脚本','HiiragiNemu/pixez-pulse']) {
  if (index.includes(rejected)) throw new Error(`rejected homepage copy returned: ${rejected}`);
}
const contentSource = await readFile('assets/content.js','utf8');
const appSource = await readFile('assets/app.js','utf8');
if (contentSource.includes('github.com/HiiragiNemu/Bilibili-Follower-Snapshot#readme')) {
  throw new Error('private Bilibili repository link returned to public UI');
}
if (contentSource.includes('HiiragiNemu/pixez-pulse') || appSource.includes('HiiragiNemu/pixez-pulse')) {
  throw new Error('private PixEz Pulse repository link returned to public UI');
}
if (/BILIBILI \/ ANDROID \/ v\d+\.\d+\.\d+/.test(contentSource)) {
  throw new Error('Bilibili Android version must come from release metadata, not hard-coded UI copy');
}
const releaseData = JSON.parse(await readFile('data/releases.json','utf8'));
for (const forbiddenKey of ['sourceZip']) {
  if (releaseData.projects?.bilibili?.assets?.[forbiddenKey]) throw new Error(`Forbidden public Bilibili asset returned: ${forbiddenKey}`);
}
for (const forbiddenKey of ['androidStore','androidAab','source']) {
  if (releaseData.projects?.netease?.assets?.[forbiddenKey]) throw new Error(`Forbidden public NetEase asset returned: ${forbiddenKey}`);
}
const exedraDocs = JSON.parse(await readFile('data/exedra-docs.json','utf8'));
const exedraIntegrity = JSON.parse(await readFile('data/exedra-integrity.json','utf8'));

checkExedra(releaseData.projects.exedra, exedraDocs, exedraIntegrity);
if ((await readFile('lib/exedra-snapshot.js','utf8')).replaceAll('\r\n','\n') !== snapshotSource(releaseData.projects.exedra)) {
  throw new Error('Exedra Functions snapshot differs from the public downloads. Run npm run sync:exedra.');
}
const requiredDocIds = ['tw-mumu','tw-phone','jp-android','steam','tw-client-113','tw-mumu-en','tw-phone-en'];
const availableDocIds = new Set((exedraDocs.docs || []).map(item => item.id));
if (availableDocIds.has('tw-demo')) throw new Error('Internal MuMu demo script leaked into public tutorial data');
for (const id of requiredDocIds) {
  if (!availableDocIds.has(id)) throw new Error(`Missing migrated Exedra guide: ${id}`);
}
for (const key of ['twManifest','jpManifest','twSums','jpSums','twVerification','jpVerification']) {
  if (!exedraIntegrity.files?.[key]?.content) throw new Error(`Missing Exedra integrity record: ${key}`);
}
for (const project of ['bilibili','netease','exedra','pixiv']) {
  if (!releaseData.projects?.[project]) throw new Error(`Missing release project: ${project}`);
}

if (checkOnly) {
  console.log('site source check: ok');
  process.exit(0);
}

await rm('dist',{ recursive:true, force:true });
await mkdir('dist',{ recursive:true });
await cp('index.html','dist/index.html');
await cp('assets','dist/assets',{ recursive:true });
await cp('data','dist/data',{ recursive:true });
await cp('updates','dist/updates',{ recursive:true });
if (existsSync('support')) await cp('support','dist/support',{ recursive:true });
if (existsSync('pixez')) await cp('pixez','dist/pixez',{ recursive:true });
// Self-contained Nightdesk PWA. Reuse the site's identical, licensed pixel fonts.
await cp('nightdesk','dist/nightdesk',{recursive:true,filter:path=>!path.endsWith('.gitattributes')});
await cp('assets/fonts/night-pixel','dist/nightdesk/fonts',{recursive:true,filter:path=>!path.endsWith('PROVENANCE.txt')});
const assetVersions = await versionStaticAssets('dist');
const sourceCommit = process.env.CF_PAGES_COMMIT_SHA || spawnSync('git', ['rev-parse','HEAD'], {encoding:'utf8'}).stdout?.trim() || 'unknown';
await writeFile('dist/site-release.json', JSON.stringify({schema:'madeinmagius-site-release/v1',sourceCommit,builtAt:new Date().toISOString(),assetVersions},null,2)+'\n');
await writeFile('dist/.nojekyll','');
await writeFile('dist/404.html',`<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><script>
const base = location.pathname.includes('/madeinmagius-site/') ? '/madeinmagius-site/' : '/';
const path = location.pathname.slice(base.length);
// Recover old bookmarked/cached mirror download links, not a silent homepage refresh.
if (location.hostname === 'hiiraginemu.github.io' && path.startsWith('downloads/')) {
  location.replace('https://madeinmagius-site.pages.dev/' + path + location.search);
} else {
  location.replace(base);
}
</script><a href="./">Open MadeInMagius Terminal</a>`);
await writeFile('dist/_headers',`/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Cross-Origin-Opener-Policy: same-origin-allow-popups
/
  Cache-Control: public, max-age=0, must-revalidate
/index.html
  Cache-Control: public, max-age=0, must-revalidate
/site-release.json
  Cache-Control: no-cache
/nightdesk/*
  Cache-Control: no-cache
/updates/*
  Cache-Control: no-store
/assets/*
  Cache-Control: public, max-age=3600
/assets/reports/reporting-records-20261116
  ! Cache-Control
  Cache-Control: no-cache
/assets/reports/reporting-records-20261116.html
  ! Cache-Control
  Cache-Control: no-cache
/data/*
  Cache-Control: public, max-age=300
/support/*
  Cache-Control: public, max-age=300
`);
await writeFile('dist/_routes.json',JSON.stringify({
  version:1,
  include:['/api/*','/downloads/*','/updates/*'],
  exclude:['/assets/*','/data/*']
},null,2)+'\n');

for (const [route,hash] of [['tools/bilibili','bilibili'],['tools/netease','netease'],['tools/exedra','home/exedra-downloads'],['tools/pixiv','pixiv'],['about','about']]) {
  const dir=`dist/${route}`;
  await mkdir(dir,{recursive:true});
  await writeFile(`${dir}/index.html`,`<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><script>location.replace('../../#${hash}')</script><a href="../../#${hash}">Open MadeInMagius Terminal</a>`);
}
console.log('built dist/');
