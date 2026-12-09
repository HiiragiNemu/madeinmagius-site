// Read only the published tools commit, not an uncommitted checkout or a draft.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';

const repo = 'HiiragiNemu/MagiaExedraTWTools';
const github = 'https://github.com/' + repo;
const parse = s => JSON.parse(s.replace(/^\uFEFF/, ''));
const version = s => { assert.match(s, /^\d+\.\d+\.\d+$/); return s; };
const run = (...args) => execFileSync(args[0], args.slice(1), {encoding:'utf8', maxBuffer:8e6}).replaceAll('\r\n','\n');
const api = path => parse(run('gh','api','repos/' + repo + '/' + path));

export function checkExedra(project, docs, integrity) {
  const text = id => docs.docs.find(d => d.id === id).content;
  const tools = project.assets.tools;
  for (const region of ['tw','jp']) {
    const file = suffix => integrity.files[region + suffix].content;
    const m = file('Manifest'), v = version(m.latestVersion), a = project.assets[region+'Xapk'];
    const row = m.releases.find(r => r.versionName === v), proof = file('Verification');
    assert.equal(proof.packageName, m.packageName);
    assert.equal(proof.versionName, v);
    assert.equal(proof.versionCode, row.versionCode);
    assert.equal(proof.signatureVerification.status,'PASS');
    assert.match(proof.signerCertificateSha256,/^[a-f0-9]{64}$/i);
    assert.match(row.sha256,/^[a-f0-9]{64}$/i);
    assert.equal(proof.signerCertificateSha256, row.signingCertificateSha256 || row.signerCertificateSha256);
    assert.deepEqual(proof.splits, row.splits);
    assert.equal(Object.keys(row.splits).length,3);
    assert.equal(a.name, m.packageName+'-'+v+'-'+row.versionCode+'.xapk');
    assert.equal(a.browser_download_url,m.latestEndpoint);
    assert.equal(a.digest,'sha256:'+row.sha256);
    assert.equal(a.size,row.length);
    assert.deepEqual([proof.xapk.sha256,proof.xapk.length],[row.sha256,row.length]);
    const sums = file('Sums').trim().split(/\r?\n/).map(s => s.trim().split(/\s+/));
    assert.ok(sums.some(([hash,name]) => hash===row.sha256 && name===a.name));
    assert.deepEqual(sums.map(([h])=>h).sort(),[row,...Object.values(row.splits)].map(x=>x.sha256).sort());
    const toolVersion = version(integrity.toolVersion);
    assert.equal(tools.name,'MagiaExedraTWJPTools-v'+toolVersion+'.zip');
    assert.equal(tools.browser_download_url,github+'/releases/download/tw-jp-tools-v'+toolVersion+'/'+tools.name);
    assert.match(tools.digest,/^sha256:[a-f0-9]{64}$/);
    for (const id of region==='tw' ? ['tw-client-113','tw-mumu','tw-phone','tw-mumu-en','tw-phone-en'] : ['jp-android']) {
      assert.ok(text(id).includes(v),id+' missing '+v);
    }
  }
}

// Package releases can precede the installer. In that case source the public
// client records directly and keep older instructions explicitly archived.
function sync(dir, mode, tw, jp, oldTool) {
  const separate = mode === '--packages-only';
  assert.ok(!mode || separate, 'Unknown sync mode');
  if (separate) [tw,jp,oldTool].forEach(version);
  assert.ok(dir,'Usage: npm run sync:exedra -- <local MagiaExedraTWTools checkout>');
  const rev = api('commits/main').sha;
  const read = path => run('git','-C',resolve(dir),'show',rev+':'+path);
  const snapshots = ['releases','exedra-docs','exedra-integrity'].map(n => 'data/'+n+'.json');
  const data = snapshots.map(f=>parse(readFileSync(f,'utf8')));
  const [releases,docs,integrity]=data, project=releases.projects.exedra;
  const dates=[];
  function published(key,tag,name) {
    const r=api('releases/tags/'+tag);
    assert.ok(!r.draft && !r.prerelease && r.published_at && r.tag_name===tag);
    const asset=r.assets.find(x=>x.name===name && x.state==='uploaded');
    assert.ok(asset && asset.size>0, 'Missing public '+name);
    const {size,digest,browser_download_url}=asset;
    assert.equal(browser_download_url,github+'/releases/download/'+tag+'/'+name);
    project.assets[key]={name,size,digest,browser_download_url};
    dates.push(r.published_at);
  }
  for (const region of ['tw','jp']) {
    function load(suffix,path) {
      const content=path.endsWith('.json') ? parse(read(path)) : read(path);
      integrity.files[region+suffix]={path,content};
      return content;
    }
    const m=separate ? null : load('Manifest','manifests/'+(region==='jp'?'jp-':'')+'known-releases.json');
    const v=version(separate ? (region==='jp'?jp:tw) : m.latestVersion);
    load('Sums','mobile/SHA256SUMS-'+region+'-'+v+'.txt');
    const proof=load('Verification','docs/'+region.toUpperCase()+'_CLIENT_'+v+'_VERIFICATION.json');
    published(region+'Xapk',(region==='jp'?'jp-v':'v')+v,proof.xapk.assetName);
    if (separate) {
      const asset=project.assets[region+'Xapk'];
      const receipt=proof.fullAnonymousReadback.assets.find(x=>x.url===asset.browser_download_url);
      assert.equal(receipt?.sha256,proof.xapk.sha256);
      const {packageName,versionName,versionCode,splits,signerCertificateSha256}=proof;
      const {length,sha256}=proof.xapk;
      const prior=parse(read('manifests/'+(region==='jp'?'jp-':'')+'known-releases.json')).releases.filter(r=>r.versionName!==v);
      integrity.files[region+'Manifest']={
        path:integrity.files[region+'Verification'].path,
        content:{packageName,latestVersion:v,latestEndpoint:asset.browser_download_url,
          releases:[{versionName,versionCode,length,sha256,splits,signerCertificateSha256},...prior]}
      };
    }
  }
  const v=version(separate ? oldTool : integrity.files.twManifest.content.toolsCompatibility.toolsVersion);
  integrity.toolVersion=v;
  integrity.separateTools=separate;
  published('tools','tw-jp-tools-v'+v,'MagiaExedraTWJPTools-v'+v+'.zip');
  project.published_at=dates.sort().at(-1);
  project.source_commit=rev;
  for (const d of docs.docs) {
    if (!['tw-client-113','tw-mumu','tw-phone','tw-mumu-en','tw-phone-en','jp-android'].includes(d.id)) continue;
    if (separate) {
      const en=d.id.endsWith('-en'), jpGuide=d.id==='jp-android';
      const region=jpGuide?'jp':'tw';
      const proof=integrity.files[region+'Verification'];
      const {versionName,versionCode,runtime}=proof.content;
      const client=d.id==='tw-client-113';
      const heading=jpGuide?'日服 Android':client?'台服版本说明':en?(d.id.includes('phone')?'TW Android':'TW Windows / MuMu'):(d.id.includes('phone')?'台服 Android 手机':'台服 Windows / MuMu');
      d.title=heading+' · '+versionName+' ('+versionCode+')';
      const note=jpGuide
        ? '原包已完整下载并核对三个 APK 的签名。此版本尚未实测安装、启动或登录。'
        : en
          ? 'The signed package was verified. A manual in-place upgrade on MuMu preserved the installation but opened Google Play before login. This was not a wizard test. Keep your data and do not uninstall.'
          : '原包及三个 APK 的签名已核验。MuMu 手动覆盖安装保留了原应用，但启动时跳转 Google Play，尚未进入登录或资源更新。这次没有运行旧向导，手机也尚未实测。请保留原应用和账号资料，不要先卸载。';
      if (!jpGuide) assert.equal(runtime.launch,'EXITED_TO_PLAY_ACQUISITION','Review TW runtime wording');
      else assert.equal(runtime.installation,'NOT_TESTED_FOR_THIS_VERSION','Review JP runtime wording');
      const warning=en
        ? 'Tools '+v+' predates this package. The archived guide describes older files. Do not use its downloads, scripts or checksums for this release.'
        : '公开工具 '+v+' 的内置清单早于这份原包。旧教程中的下载地址、脚本和校验值仅供历史对照，请按上方版本和校验页核对。';
      const url=github+'/blob/'+rev+'/'+proof.path;
      d.content='# '+d.title+'\n\n'+note+'\n\n'+warning+'\n\n['+(en?'Verification record':'查看原包核验记录')+']('+url+')\n';
      if (client) { d.path=proof.path; delete d.archived; }
      else d.archived=read(d.path);
      continue;
    }
    delete d.archived;
    if (d.id==='tw-client-113') d.path='docs/TW_CLIENT_'+integrity.files.twManifest.content.latestVersion+'.zh-CN.md';
    d.content=read(d.path);
    d.title=d.content.split('\n')[0].replace(/^\uFEFF?#\s+/,'').trim();
  }
  checkExedra(project,docs,integrity);
  snapshots.forEach((file,i)=>writeFileSync(file,JSON.stringify(data[i],null,2)+'\n'));
  console.log(rev,Object.values(project.assets).map(a=>a.name));
}
if (import.meta.main) sync(...process.argv.slice(2));
