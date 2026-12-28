import {FEARS_RELEASE} from '../assets/works.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import {
  PROGRAMS, EXEDRA_SUBS, WORKS_TEXT, escapeHtml, fearsHtml, findSubItem, flattenSubs,
  makeWorksProgram, nightdeskHtml, renderContent, resolveHashRoute, storiesUntoldHtml,
} from '../assets/content.js';

function createMockElement(tagName = 'div') {
  const el = {
    tagName: tagName.toUpperCase(),
    id: '',
    type: '',
    hidden: false,
    textContent: '',
    _innerHTML: '',
    dataset: {},
    attrs: new Map(),
    classes: new Set(),
    handlers: {},
    children: [],
    parentNode: null,
    scrollTop: 0,
    scrollHeight: 600,
    clientHeight: 300,
    clientTop: 0,
    scrollCalls: [],
    get className() {
      return [...this.classes].join(' ');
    },
    set className(value) {
      this.classes = new Set(String(value || '').split(/\s+/).filter(Boolean));
    },
    classList: {
      add(...names) { names.forEach(n => el.classes.add(n)); },
      remove(...names) { names.forEach(n => el.classes.delete(n)); },
      contains(name) { return el.classes.has(name); },
      toggle(name, force) {
        const on = typeof force === 'boolean' ? force : !el.classes.has(name);
        if (on) el.classes.add(name); else el.classes.delete(name);
        return on;
      },
    },
    get innerHTML() { return this._innerHTML; },
    set innerHTML(val) {
      this._innerHTML = String(val);
      if (val === '') this.children = [];
    },
    setAttribute(name, value) { this.attrs.set(name, String(value)); },
    getAttribute(name) { return this.attrs.has(name) ? this.attrs.get(name) : null; },
    addEventListener(type, fn) { this.handlers[type] = fn; },
    append(...nodes) {
      for (const node of nodes) {
        node.parentNode = this;
        this.children.push(node);
      }
    },
    contains(target) {
      let cur = target;
      while (cur) {
        if (cur === this) return true;
        cur = cur.parentNode;
      }
      return false;
    },
    closest(selector) {
      let cur = this;
      while (cur) {
        if (selector === '[hidden]' && cur.hidden) return cur;
        cur = cur.parentNode;
      }
      return null;
    },
    querySelectorAll(selector) {
      const results = [];
      const visit = node => {
        for (const child of node.children) {
          if (matchesSelector(child, selector)) results.push(child);
          visit(child);
        }
      };
      visit(this);
      return results;
    },
    querySelector(selector) {
      return this.querySelectorAll(selector)[0] || null;
    },
    focus() {
      if (el._doc) el._doc.activeElement = el;
    },
    scrollTo(opts) {
      this.scrollCalls.push(opts);
      this.scrollTop = opts.top;
    },
    getBoundingClientRect() {
      if (typeof el._rect === 'function') return el._rect();
      return { left: 300, top: 100, right: 520, bottom: 148, width: 220, height: 48 };
    },
  };
  return el;
}

function matchesSelector(node, selector) {
  if (selector === '.sub-node') return node.classes.has('sub-node');
  if (selector === '.sub-node--top') return node.classes.has('sub-node--top');
  if (selector === '.sub-node--group') return node.classes.has('sub-node--group');
  if (selector === '.sub-node--child') return node.classes.has('sub-node--child');
  if (selector === '.sub-tree') return node.classes.has('sub-tree');
  if (selector === '.sub-node[data-sub]') return node.classes.has('sub-node') && Boolean(node.dataset.sub);
  if (selector === '.sub-branch[data-branch-sub]') return node.classes.has('sub-branch') && Boolean(node.dataset.branchSub);
  if (selector === '.sub-node--group[data-group]') return node.classes.has('sub-node--group') && Boolean(node.dataset.group);
  let m = selector.match(/^\[data-group-wrap="([^"]+)"\]$/);
  if (m) return node.dataset.groupWrap === m[1];
  m = selector.match(/^\[data-sub="([^"]+)"\]$/);
  if (m) return node.dataset.sub === m[1];
  m = selector.match(/^\[data-group="([^"]+)"\]$/);
  if (m) return node.dataset.group === m[1];
  m = selector.match(/^\[data-parent-group="([^"]+)"\]$/);
  if (m) return node.dataset.parentGroup === m[1];
  return false;
}

async function createAppHarness({ hash = '', mobile = false } = {}) {
  const appSource = await readFile(new URL('../assets/app.js', import.meta.url), 'utf8');
  const start = appSource.indexOf('function updateConnectorHighlights()');
  const end = appSource.indexOf('contentPanel.addEventListener(\'click\'');
  assert.ok(start >= 0 && end > start, 'Expected submenu and keyboard functions block');

  const doc = {
    activeElement: null,
    createElement(tag) {
      const el = createMockElement(tag);
      el._doc = doc;
      return el;
    },
  };

  const programButtons = ['home', 'works', 'netease', 'pixiv', 'about'].map((id, i) => {
    const btn = doc.createElement('button');
    btn.dataset.program = id;
    btn._rect = () => ({ left: 20, right: 220, top: 80 + i * 70, bottom: 146 + i * 70, width: 200, height: 66 });
    return btn;
  });

  const subMenu = doc.createElement('nav');
  subMenu._rect = () => ({ left: 280, right: 530, top: 60, bottom: 560, width: 250, height: 500 });
  const contentPanel = doc.createElement('section');
  const subsystem = doc.createElement('div');
  const statusLine = { textContent: '' };
  const svg = {
    children: [], writes: 0, geometryWrites: 0,
    set innerHTML(html) {
      this.writes++;
      this.children = [...html.matchAll(/<(?:path|circle)\b([^>]*)\/>/g)].map(match => {
        const attrs = Object.fromEntries([...match[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
        const classes = new Set(attrs.class.split(' '));
        return {
          attrs,
          dataset: { connectorSub: attrs['data-connector-sub'] },
          classList: {
            toggle(name, on) { if (on) classes.add(name); else classes.delete(name); },
            contains(name) { return classes.has(name); },
          },
        };
      });
    },
    setAttribute() { this.geometryWrites++; },
    querySelectorAll() { return this.children.filter(node => node.dataset.connectorSub); },
  };

  const rendered = [];
  const historyStates = [];
  const context = {
    PROGRAMS,
    escapeHtml,
    findSubItem,
    flattenSubs,
    resolveHashRoute,
    CSS: { escape: String },
    document: doc,
    location: { hash },
    history: { replaceState: (_s, _t, url) => { historyStates.push(url); context.location.hash = url; } },
    programButtons,
    subMenu,
    subsystem,
    contentPanel,
    connectorSvg: svg,
    statusLine,
    mobileMode: { matches: mobile },
    stage: { getBoundingClientRect: () => ({ left: 0, top: 0, width: 1200, height: 700 }) },
    selectedProgramButton: () => programButtons.find(b => b.dataset.program === context.programId),
    expandedGroups: new Set(),
    programId: 'home',
    subId: 'welcome',
    hoverSubId: null,
    mobileExpandedSub: null,
    shouldScrollActiveSub: false,
    crt: { pulse() {} },
    scrollBehavior: () => 'auto',
    restoreContentPanel() {},
    placeContentPanel(scroll) { context.lastPlaceScroll = scroll; },
    syncProgramButtons() {},
    renderCurrentContent() { rendered.push([context.programId, context.subId]); },
    loadMagirecoRelease() {},
    scrollWithinTerminal(target) { context.lastMobileScrollTarget = target; },
    requestAnimationFrame(fn) { fn(); },
  };

  runInNewContext(appSource.slice(start, end), context);
  context.parseHash();
  context.buildSubMenu();
  // Assign sequential rects for visible top-level nodes so drawConnectors computes clean coordinates.
  let idx = 0;
  for (const btn of subMenu.querySelectorAll('.sub-node--top')) {
    const row = idx++;
    btn._rect = () => ({ left: 300, right: 520, top: 70 + row * 56, bottom: 118 + row * 56, width: 220, height: 48 });
  }
  context.drawConnectors();

  return { context, doc, subMenu, contentPanel, programButtons, svg, rendered, historyStates };
}

test('02 >WORKS opens at a compact overview; each project toggles independently', async () => {
  const { context, doc, subMenu, programButtons, contentPanel } = await createAppHarness();
  const press = key => context.keyboardNavigation({ key, preventDefault() {} });
  programButtons[1].focus();
  press('Enter');
  assert.equal(context.location.hash, '#works');
  const groups = subMenu.querySelectorAll('.sub-node--group');
  assert.deepEqual(groups.map(b => b.dataset.group), ['bilibili-group', 'stories-untold-group', 'fears-to-fathom-group', 'nightdesk-group']);
  assert.ok(groups.every(b => b.getAttribute('aria-expanded') === 'false'));
  assert.equal(doc.activeElement, groups[0]);
  press('ArrowDown');
  press('ArrowRight');
  assert.equal(doc.activeElement.dataset.sub, 'stories-untold');
  press('ArrowDown');
  press('Enter');
  assert.equal(doc.activeElement, contentPanel);
  assert.equal(context.location.hash, '#works/stories-untold-github');
  groups[0].handlers.click();
  assert.ok(groups.slice(0, 2).every(b => b.getAttribute('aria-expanded') === 'true'));
  assert.equal(groups[2].getAttribute('aria-expanded'), 'false');
  press('Escape');
  press('Escape');
  assert.equal(doc.activeElement, groups[1]);
  assert.equal(groups[1].getAttribute('aria-expanded'), 'false');
  assert.equal(groups[0].getAttribute('aria-expanded'), 'true');
  press('Escape');
  assert.equal(doc.activeElement, programButtons[1]);
});

test('legacy Bilibili bookmarks open the original pages in WORKS on mobile', async () => {
  const releases = JSON.parse(await readFile(new URL('../data/releases.json', import.meta.url), 'utf8'));
  assert.equal(resolveHashRoute('#bilibili').subId, 'android');
  const ids = ['android', 'userscript', 'console', 'bili-guide'];
  assert.deepEqual(PROGRAMS.works.subs[0].children.map(item => item.id), ids);
  for (const id of ids) {
    const hash = '#bilibili/' + id;
    assert.deepEqual(resolveHashRoute(hash), resolveHashRoute('#works/' + id));
    const { context, subMenu } = await createAppHarness({ hash, mobile: true });
    assert.equal(context.programId, 'works');
    assert.equal(context.mobileExpandedSub, id);
    assert.deepEqual([...context.expandedGroups], ['bilibili-group']);
    for (const data of [{}, { releases }]) {
      assert.equal(renderContent('works', id, data), renderContent('bilibili', id, data));
    }
    subMenu.querySelector('[data-group="bilibili-group"]').handlers.click();
    assert.equal(context.mobileExpandedSub, null);
  }
});

test('WORKS languages retain routes; unpublished patch and repository have independent states', () => {
  assert.equal(makeWorksProgram('unknown').locale, 'zh-Hans');
  const overview = renderContent('works', '', {});
  for (const item of flattenSubs('works')) {
    assert.ok(overview.includes('href="#works/' + item.id + '"'));
    assert.ok(resolveHashRoute('#works/' + item.id).expandGroupId);
  }
  for (const locale of ['zh-Hans', 'ja', 'en']) {
    const t = WORKS_TEXT[locale];
    const menu = makeWorksProgram(locale);
    assert.deepEqual(menu.subs.flatMap(g => g.children.map(c => c.id)), flattenSubs('works').map(c => c.id));
    const config = { steamBuild: '2177499', downloadUrl: '', repositoryUrl: '' };
    const download = () => storiesUntoldHtml('stories-untold', t, config);
    const repo = () => storiesUntoldHtml('stories-untold-github', t, config);
    assert.ok(download().includes(t.pending) && repo().includes(t.privateRepo));
    assert.doesNotMatch(download() + repo(), /href="(?:https?:|#")/);
    config.repositoryUrl = 'https://github.com/example/project';
    assert.ok(repo().includes('href="' + config.repositoryUrl + '"'));
    assert.ok(download().includes(t.pending));
    config.downloadUrl = 'https://github.com/example/project/releases/download/v1/patch.zip';
    assert.ok(download().includes('href="' + config.downloadUrl + '"'));
    assert.ok(!download().includes(t.pending));
    const guide = storiesUntoldHtml('stories-untold-guide', t, config);
    for (const part of [t.install, t.restore, t.compatibility, '2177499', 'Install.cmd', 'Verify.cmd',
      'Restore.cmd', t.play, 'Stories Untold_Data\\.StoriesZh.restore']) assert.ok(guide.includes(part), part);
  }
});

test('01 >MAGIA defaults to compact 7 top-level items with EXEDRA TW / JP collapsed and zero emojis', async () => {
  const { subMenu, svg } = await createAppHarness();
  const topButtons = subMenu.querySelectorAll('.sub-node--top');
  assert.deepEqual(
    topButtons.map(b => b.dataset.sub || b.dataset.group),
    ['welcome', 'magireco-private-server', 'universal-adv-reader', 'exedra-group', 'programs', 'reporting-records', 'contact']
  );

  const groupBtn = subMenu.querySelector('[data-group="exedra-group"]');
  assert.equal(groupBtn.getAttribute('aria-expanded'), 'false');
  assert.ok(groupBtn.innerHTML.includes('[+]'));
  assert.ok(groupBtn.innerHTML.includes('EXEDRA TW / JP'));

  const tree = subMenu.querySelector('.sub-tree');
  assert.equal(tree.hidden, true);
  assert.equal(tree.querySelectorAll('.sub-node--child').length, 10);

  // Only top-level nodes receive main SVG trunk connectors (1 trunk + 7*2 branches/dots + 1 hot = 16).
  assert.equal(svg.children.length, 16);

  // Zero emojis in labels, notes, tags, sections, or toggle markup.
  const emojiRe = /\p{Extended_Pictographic}/u;
  for (const item of PROGRAMS.home.subs) {
    assert.ok(!emojiRe.test(item.label + (item.note || '')), 'No emoji in ' + item.id);
  }
  for (const child of EXEDRA_SUBS) {
    assert.ok(!emojiRe.test(child.label + child.note + child.section + child.tag), 'No emoji in ' + child.id);
  }
});

test('clicking EXEDRA TW / JP expands and collapses in place; hover on children highlights parent connector without SVG rebuilds', async () => {
  const { context, subMenu, svg } = await createAppHarness();
  const groupBtn = subMenu.querySelector('[data-group="exedra-group"]');
  const tree = subMenu.querySelector('.sub-tree');

  groupBtn.handlers.click();
  assert.equal(context.expandedGroups.has('exedra-group'), true);
  assert.equal(tree.hidden, false);
  assert.equal(groupBtn.getAttribute('aria-expanded'), 'true');
  assert.ok(groupBtn.innerHTML.includes('[+]') || context.statusLine.textContent.includes('EXPANDED (10)'));

  const child = subMenu.querySelector('[data-sub="tw-client-113"]');
  const writesBeforeHover = svg.writes;
  child.handlers.pointerenter();
  assert.equal(svg.writes, writesBeforeHover, 'Hovering child must not rebuild SVG geometry');
  const exedraNodes = svg.querySelectorAll().filter(n => n.dataset.connectorSub === 'exedra-group');
  assert.equal(exedraNodes.length, 2);
  assert.ok(exedraNodes.every(n => n.classList.contains('is-hot')));
  child.handlers.pointerleave();
  assert.ok(exedraNodes.every(n => !n.classList.contains('is-hot')));

  // Selecting child highlights parent group and updates hash.
  child.handlers.click();
  assert.equal(context.subId, 'tw-client-113');
  assert.equal(groupBtn.classList.contains('has-active-child'), true);
  assert.equal(child.classList.contains('is-selected'), true);
  assert.equal(context.location.hash, '#home/tw-client-113');

  // Clicking group button collapses subtree again.
  groupBtn.handlers.click();
  assert.equal(context.expandedGroups.has('exedra-group'), false);
  assert.equal(tree.hidden, true);
  assert.equal(groupBtn.getAttribute('aria-expanded'), 'false');
});

test('deep links auto-select MAGIA, auto-expand EXEDRA TW / JP, and select target child', async () => {
  for (const [hash, expectedSub] of [
    ['#home/tw-client-113', 'tw-client-113'],
    ['#home/downloads', 'exedra-downloads'],
    ['#home/tw-windows', 'tw-mumu'],
    ['#exedra', 'exedra-downloads'],
    ['#exedra/integrity', 'integrity'],
  ]) {
    const { context, subMenu } = await createAppHarness({ hash });
    assert.equal(context.programId, 'home', hash);
    assert.equal(context.subId, expectedSub, hash);
    assert.equal(context.expandedGroups.has('exedra-group'), true, hash);
    const tree = subMenu.querySelector('.sub-tree');
    assert.equal(tree.hidden, false, hash);
    const targetBtn = subMenu.querySelector('[data-sub="' + expectedSub + '"]');
    assert.ok(targetBtn?.classList.contains('is-selected'), hash);
    const groupBtn = subMenu.querySelector('[data-group="exedra-group"]');
    assert.ok(groupBtn.classList.contains('has-active-child'), hash);
  }
});

test('keyboard navigation traverses visible items, expands/collapses EXEDRA cleanly, and preserves ESC BACK', async () => {
  const { context, doc, subMenu, contentPanel, programButtons } = await createAppHarness();
  const press = key => {
    let prevented = false;
    context.keyboardNavigation({ key, defaultPrevented: false, preventDefault() { prevented = true; } });
    return prevented;
  };

  // Start on first top-level item.
  subMenu.querySelector('[data-sub="welcome"]').focus();
  press('ArrowDown');
  assert.equal(doc.activeElement.dataset.sub, 'magireco-private-server');
  press('ArrowDown');
  assert.equal(doc.activeElement.dataset.sub, 'universal-adv-reader');
  press('ArrowDown');
  assert.equal(doc.activeElement.dataset.group, 'exedra-group');

  // While collapsed, ArrowDown skips hidden children and goes directly to programs.
  press('ArrowDown');
  assert.equal(doc.activeElement.dataset.sub, 'programs');
  press('ArrowUp');
  assert.equal(doc.activeElement.dataset.group, 'exedra-group');

  // Enter expands group and focuses first child (exedra-downloads).
  press('Enter');
  assert.equal(context.expandedGroups.has('exedra-group'), true);
  assert.equal(doc.activeElement.dataset.sub, 'exedra-downloads');

  // ArrowDown advances to tw-client-113; Enter opens content and focuses contentPanel.
  press('ArrowDown');
  assert.equal(doc.activeElement.dataset.sub, 'tw-client-113');
  press('Enter');
  assert.equal(context.subId, 'tw-client-113');
  assert.equal(doc.activeElement, contentPanel);

  // Escape from contentPanel returns focus to active child; Escape again collapses group to toggle; Escape again returns to folder.
  press('Escape');
  assert.equal(doc.activeElement.dataset.sub, 'tw-client-113');
  press('Escape');
  assert.equal(context.expandedGroups.has('exedra-group'), false);
  assert.equal(doc.activeElement.dataset.group, 'exedra-group');
  press('Escape');
  assert.equal(doc.activeElement, programButtons[0]);
});

test('mobile collapsing EXEDRA group clears active mobile content panel inside subtree', async () => {
  const { context, subMenu } = await createAppHarness({ hash: '#home/tw-client-113', mobile: true });
  assert.equal(context.mobileExpandedSub, 'tw-client-113');
  assert.equal(context.expandedGroups.has('exedra-group'), true);

  const groupBtn = subMenu.querySelector('[data-group="exedra-group"]');
  groupBtn.handlers.click();
  assert.equal(context.expandedGroups.has('exedra-group'), false);
  assert.equal(context.mobileExpandedSub, null);
});

test('active EXEDRA child highlights unbroken subtree stem and draws direct white SVG connector when parent scrolls out of view', async () => {
  const { context, subMenu, svg } = await createAppHarness({ hash: '#home/integrity' });
  const tree = subMenu.querySelector('.sub-tree');
  const treeItems = tree.children;
  const integrityBranchIdx = treeItems.findIndex(el => el.dataset.branchSub === 'integrity');
  assert.ok(integrityBranchIdx > 0, 'integrity branch must exist in subtree');

  // Every divider and sibling branch ABOVE the active child gets is-active-path; siblings BELOW do not.
  for (let i = 0; i < treeItems.length; i++) {
    if (i < integrityBranchIdx) {
      assert.equal(treeItems[i].classList.contains('is-active-path'), true, 'item ' + i + ' above active child must carry is-active-path');
    } else {
      assert.equal(treeItems[i].classList.contains('is-active-path'), false, 'item ' + i + ' at/below active child must not carry is-active-path');
    }
  }
  assert.equal(treeItems[integrityBranchIdx].classList.contains('is-active'), true);

  // Simulate scrolling #sub-menu down so EXEDRA TW / JP parent card scrolls ABOVE visibleTop,
  // while the active child card (integrity) sits visibly in the middle of #sub-menu.
  const groupBtn = subMenu.querySelector('[data-group="exedra-group"]');
  groupBtn._rect = () => ({ left: 300, right: 520, top: -180, bottom: -132, width: 220, height: 48 });
  const integrityBtn = subMenu.querySelector('[data-sub="integrity"]');
  integrityBtn._rect = () => ({ left: 316, right: 520, top: 240, bottom: 282, width: 204, height: 42 });
  context.drawConnectors();

  const hotPaths = svg.children.filter(n => n.classList.contains('connector-path') && n.classList.contains('is-hot'));
  const hotDots = svg.children.filter(n => n.classList.contains('connector-dot') && n.classList.contains('is-hot'));
  assert.ok(hotPaths.some(p => p.attrs.d.includes('V 261.0 H 306.5')), 'white SVG path must connect directly to visible active child when parent scrolled off-screen');
  assert.ok(hotDots.some(d => d.attrs.cx === '306.5' && d.attrs.cy === '261.0'), 'white SVG dot must land at active child branch junction');
});

test('crt-controls isolates UI card columns from CRT overlay effects so toggling grain off never drops .subsystem', async () => {
  const crtCss = await readFile(new URL('../assets/crt-controls.css', import.meta.url), 'utf8');
  assert.match(crtCss, /html\[data-crt-platform="standard"\]\s+\.signal\s*\{[^}]*contain:\s*layout style!important/);
  assert.match(crtCss, /:is\(\.folders,\s*\.subsystem,\s*#content-panel\)\s*\{[^}]*will-change:\s*transform/);
  assert.match(crtCss, /html\[data-fx-off~="grain"\][^{]*\{[^}]*mix-blend-mode:\s*normal!important/);
  assert.match(crtCss, /html\[data-fx-off~="grain"\][^{]*\{[^}]*filter:\s*none!important/);
});

test('FTF bookmarks open only the requested group, including on mobile', async () => {
  const slug = 'fears-to-fathom';
  assert.deepEqual(resolveHashRoute('#works/' + slug + '-group'), resolveHashRoute('#works/' + slug));
  assert.deepEqual(resolveHashRoute('#works/bilibili-group'), resolveHashRoute('#bilibili'));
  assert.deepEqual(resolveHashRoute('#works/stories-untold-group'), resolveHashRoute('#works/stories-untold'));
  assert.equal(resolveHashRoute('#constructor'), null);
  assert.equal(makeWorksProgram('__proto__').locale, 'zh-Hans');
  for (const suffix of ['', '-github', '-guide']) {
    const sub = slug + suffix;
    for (const mobile of [false, true]) {
      const { context, subMenu } = await createAppHarness({ hash: '#works/' + sub, mobile });
      assert.equal(context.programId, 'works');
      assert.equal(context.subId, sub);
      assert.equal(context.mobileExpandedSub, mobile ? sub : null);
      assert.deepEqual([...context.expandedGroups], [slug + '-group']);
      subMenu.querySelector('[data-group="fears-to-fathom-group"]').handlers.click();
      assert.equal(context.mobileExpandedSub, null);
      assert.equal(context.expandedGroups.size, 0);
    }
  }
});

test('FTF keeps both supported builds, a public repository and independent restore instructions', () => {
  const repo = 'https://github.com/HiiragiNemu/fears-to-fathom-zh';
  for (const t of Object.values(WORKS_TEXT)) {
    const guide = fearsHtml('fears-to-fathom-guide', t);
    for (const word of [t.fearsPlay, t.fearsPlatform, 'Home Alone · Windows Steam 12639265',
      'Norwood Hitchhike · Windows Steam 11738415', '一键安装.exe', '手动安装.exe', '卸载汉化.exe', 'MagiusFTF-Backup']) {
      assert.ok(guide.includes(escapeHtml(word)), word);
    }
    assert.ok(guide.includes(repo + '/blob/main/docs/GUIDE.md'));
    assert.ok(guide.includes(t.fearsDetails));
    assert.doesNotMatch(guide, /StoriesZh|2177499|stories-untold/);
    assert.ok(fearsHtml('fears-to-fathom-github', t).includes('href="' + repo + '"'));
    for (const suffix of ['', '-guide', '-github']) {
      const html = fearsHtml('fears-to-fathom' + suffix, t);
      for (const link of ['', '-guide', '-github']) {
        assert.equal(html.includes('href="#works/fears-to-fathom' + link + '"'), suffix !== link);
      }
    }
  }
});

test('FTF requires both pinned packages without losing repository or instructions', () => {
  for (const t of Object.values(WORKS_TEXT)) {
    const render = data => fearsHtml('fears-to-fathom', t, data);
    const html = render(FEARS_RELEASE);
    assert.equal((html.match(/class="download-card"/g)||[]).length, 2);
    assert.ok(html.includes(t.preview));
    for (const ep of FEARS_RELEASE.episodes) {
      for(const value of [ep.downloadUrl,ep.sha256,ep.title,ep.build,FEARS_RELEASE.version]) assert.ok(html.includes(value),value);
    }
    const bad = [data => data.episodes.pop(),data => data.episodes.reverse(),data => {data.preview=false},data => {data.version=' '},
      data => {data.episodes[1].downloadUrl='http://example.test/bad'}, data => {data.episodes[0].sha256='0'.repeat(64)},
      data => {data.episodes[0].size=0}, data=>{data.episodes[0].build='wrong'}];
    for (const change of bad) {
      const data=structuredClone(FEARS_RELEASE); change(data);
      const page=render(data);
      assert.ok(page.includes(t.pending));
      assert.doesNotMatch(page,/download-button|https?:|SHA-256/);
      assert.ok(fearsHtml('fears-to-fathom-github',t,data).includes('href="'+FEARS_RELEASE.repositoryUrl+'"'));
    }
  }
});

test('Nightdesk keeps the original three groups intact and supports direct desktop and mobile authoring routes', async () => {
  assert.deepEqual(resolveHashRoute('#works/nightdesk-group'),resolveHashRoute('#works/nightdesk'));
  for (const sub of ['nightdesk','nightdesk-edit','nightdesk-guide']) {
    for (const mobile of [false,true]) {
      const {context}=await createAppHarness({hash:'#works/'+sub,mobile});
      assert.equal(context.programId,'works');
      assert.equal(context.subId,sub);
      assert.equal(context.mobileExpandedSub,mobile ? sub : null);
      assert.deepEqual([...context.expandedGroups],['nightdesk-group']);
    }
    for (const t of Object.values(WORKS_TEXT)) {
      const html=nightdeskHtml(sub,t);
      assert.ok(html.includes(t.deskName));
      assert.ok(html.includes(sub==='nightdesk-edit'?'href="./nightdesk/#edit"':'href="./nightdesk/"'));
      assert.ok(!html.includes('github.com'));
      assert.ok(html.includes('0.8.15 PREVIEW'));
      if (sub !== 'nightdesk-edit') assert.match(html,/自由模式|自由会話|Free chat/);
      if(sub==='nightdesk-guide'){
        assert.ok(html.includes(t.deskShareTip));
        assert.ok(t.deskReconnectTip && html.includes(t.deskReconnectTip));
      }
    }
  }
});
