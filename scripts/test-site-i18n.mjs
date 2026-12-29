import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  PROGRAMS,
  SITE_UI,
  WORKS_TEXT,
  detectSiteLocale,
  getLocalizedSubMeta,
  normalizeSiteLocale,
  renderContent,
} from '../assets/content.js';

test('normalizeSiteLocale maps Chinese variants to zh-Hans, ja to ja, en to en, others to null', () => {
  for (const tag of ['zh', 'zh-CN', 'zh-Hans', 'zh-SG', 'zh-TW', 'zh-HK', 'zh-MO', 'zh-Hant', 'zh-Hant-TW', 'yue-Hant-HK', 'cmn-Hans']) {
    assert.equal(normalizeSiteLocale(tag), 'zh-Hans', tag);
  }
  for (const tag of ['ja', 'ja-JP', 'JA_jp']) {
    assert.equal(normalizeSiteLocale(tag), 'ja', tag);
  }
  for (const tag of ['en', 'en-US', 'en-GB']) {
    assert.equal(normalizeSiteLocale(tag), 'en', tag);
  }
  for (const tag of ['ko', 'ko-KR', 'fr-FR', 'de-DE', 'es-ES', 'ru-RU', '', '__proto__', null, undefined]) {
    assert.equal(normalizeSiteLocale(tag), null, String(tag));
  }
});

test('detectSiteLocale prioritizes saved preference, then system languages, falling back to en', () => {
  assert.equal(detectSiteLocale('ja', { languages: ['zh-CN'] }), 'ja');
  assert.equal(detectSiteLocale('zh-Hans', { languages: ['en-US'] }), 'zh-Hans');
  assert.equal(detectSiteLocale('en', { languages: ['ja-JP'] }), 'en');
  assert.equal(detectSiteLocale('zh-TW', { languages: ['en-US'] }), 'zh-Hans');

  assert.equal(detectSiteLocale(null, { languages: ['zh-TW', 'en-US'] }), 'zh-Hans');
  assert.equal(detectSiteLocale(null, { languages: ['zh-HK'] }), 'zh-Hans');
  assert.equal(detectSiteLocale(null, { languages: ['zh-CN'] }), 'zh-Hans');
  assert.equal(detectSiteLocale(null, { languages: ['ja-JP', 'en-US'] }), 'ja');
  assert.equal(detectSiteLocale(null, { language: 'ja' }), 'ja');
  assert.equal(detectSiteLocale(null, { languages: ['en-GB'] }), 'en');
  assert.equal(detectSiteLocale(null, { languages: ['ko-KR', 'fr-FR'] }), 'en');
  assert.equal(detectSiteLocale(null, { language: 'de-DE' }), 'en');
  assert.equal(detectSiteLocale(null, {}), 'en');
  assert.equal(detectSiteLocale('__proto__', { languages: ['ko-KR'] }), 'en');
});

test('SITE_UI and getLocalizedSubMeta provide ja and en labels without mutating PROGRAMS', () => {
  for (const locale of ['zh-Hans', 'ja', 'en']) {
    assert.ok(SITE_UI[locale], locale);
    assert.ok(WORKS_TEXT[locale], locale);
    assert.equal(SITE_UI[locale].websites.length, 4);
  }
  const welcome = PROGRAMS.home.subs[0];
  assert.equal(welcome.label, '魔法纪录相关网站');
  assert.equal(getLocalizedSubMeta('home', welcome, 'ja').label, 'マギレコ関連サイト');
  assert.equal(getLocalizedSubMeta('home', welcome, 'en').label, 'Magia Record Sites');
  assert.equal(welcome.label, '魔法纪录相关网站', 'PROGRAMS must not be mutated');
});

test('renderContent renders distinct zh-Hans, ja, and en pages across all main programs', async () => {
  const releases = JSON.parse(await readFile(new URL('../data/releases.json', import.meta.url), 'utf8'));
  const integrity = JSON.parse(await readFile(new URL('../data/exedra-integrity.json', import.meta.url), 'utf8'));
  const sampleData = { releases, integrity, docs: new Map() };

  const routes = [
    ['home', 'welcome'],
    ['home', 'magireco-private-server'],
    ['home', 'universal-adv-reader'],
    ['home', 'programs'],
    ['home', 'reporting-records'],
    ['home', 'contact'],
    ['home', 'exedra-downloads'],
    ['home', 'integrity'],
    ['home', 'troubleshoot'],
    ['works', ''],
    ['works', 'android'],
    ['works', 'userscript'],
    ['works', 'console'],
    ['works', 'bili-guide'],
    ['netease', 'android-full'],
    ['netease', 'windows'],
    ['netease', 'python'],
    ['netease', 'netease-verify'],
    ['netease', 'netease-guide'],
    ['pixiv', 'android'],
    ['pixiv', 'userscript'],
    ['pixiv', 'webapp'],
    ['pixiv', 'pixiv-guide'],
    ['about', 'profile'],
    ['about', 'contact-about'],
  ];

  for (const [program, sub] of routes) {
    const zh = renderContent(program, sub, sampleData, 'zh-Hans');
    const ja = renderContent(program, sub, sampleData, 'ja');
    const en = renderContent(program, sub, sampleData, 'en');
    assert.notEqual(ja, zh, `${program}/${sub}: ja must differ from zh-Hans`);
    assert.notEqual(en, zh, `${program}/${sub}: en must differ from zh-Hans`);
    assert.notEqual(en, ja, `${program}/${sub}: en must differ from ja`);
    // English pages should not leak Chinese prose (except intentional quoted/original Chinese filenames or tags like オリジナル).
    const enStripped = en
      .replace(/一键安装\.exe|手动安装\.exe|卸载汉化\.exe|一键导出\.cmd/g, '')
      .replace(/オリジナル/g, '');
    assert.doesNotMatch(enStripped, /[\u4e00-\u9fff]/, `${program}/${sub}: English output leaked CJK characters`);
  }
});
