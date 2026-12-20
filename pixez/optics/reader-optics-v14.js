/* PixEz Pulse v4.1 — Zero-Jump Static Reader v14 Optical Filter Runtime
 * - Pre-mounts ALL static <filter> graphs ONCE inside <defs> at boot.
 * - NEVER destroys or replaces <filter> or <feImage> elements on theme switch
 *   or dispersion toggle (eliminates the 25px diagonal feDisplacementMap jump!).
 * - Pre-fetches and inlines magi-tube-lens-512.png as a data URI once. */
(() => {
  'use strict';
  const ns = 'http://www.w3.org/2000/svg';
  const parse = (markup) =>
    new DOMParser().parseFromString('<svg xmlns="' + ns + '">' + markup + '</svg>', 'image/svg+xml').querySelector('filter');
  const instances = new WeakMap();
  const materialInstances = new WeakMap();
  let nextInstance = 0;

  let cachedLensDataUriPromise = null;
  function loadLensDataUri() {
    if (cachedLensDataUriPromise) return cachedLensDataUriPromise;
    cachedLensDataUriPromise = fetch('./textures/magi-tube-lens-512.png')
      .then((res) => {
        if (!res.ok) throw new Error('Lens map fetch failed');
        return res.blob();
      })
      .then(
        (blob) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(blob);
          })
      )
      .catch(() => null);
    return cachedLensDataUriPromise;
  }

  function mountMaterials(scene) {
    if (materialInstances.has(scene)) return materialInstances.get(scene);
    function surface(className, enabled) {
      const current = scene.querySelector('.' + className);
      if (!enabled) {
        current?.remove();
        return;
      }
      if (current) return;
      const span = document.createElement('span');
      span.className = className + ' call-material-direct-v11';
      span.setAttribute('aria-hidden', 'true');
      scene.appendChild(span);
    }
    function sync() {
      const d = document.documentElement.dataset;
      surface('call-fx-day-grain-v7', d.callFxNoise === 'true' && d.callTheme !== 'dark');
      surface('call-fx-scanlines-v7', d.callFxScanlines === 'true');
      d.callReaderOptics = 'v14';
    }
    sync();
    const api = { sync };
    materialInstances.set(scene, api);
    return api;
  }

  function resolveGraphKeys(d) {
    const reg = d.callFxRegistration === 'true' ? 'true' : 'false';
    const theme = d.callTheme || 'paper';
    const phosphor = d.callPhosphor === 'amber' ? 'amber' : 'green';
    let tubeKey;
    let flatKey;
    if (theme === 'dark') {
      tubeKey = 'dark:' + phosphor + ':' + reg;
      flatKey = 'flat:' + phosphor;
    } else if (theme === 'frost') {
      tubeKey = 'frost:' + reg;
      flatKey = 'flat:day';
    } else {
      tubeKey = 'day:' + reg;
      flatKey = 'flat:day';
    }
    return { tubeKey, flatKey };
  }

  // Reader 838651400: reuse the finished viewport for all three glow radii.
  // Also apply the Reader desktop day chain to known graphs before insertion.
  // Each lens and its neutral floor stay mounted across switches.
  function splitTubeSignal(node, id) {
    const chain = 'url("#' + id + '-signal") url("#' + id + '-light")';
    if (!window.CSS?.supports?.('filter', chain) ||
        document.getElementById(id + '-signal') || document.getElementById(id + '-light')) return;
    const steps = Array.from(node.children);
    const boundary = steps.findIndex(step => step.getAttribute('result') === 'emissionKey');
    if (boundary < 1 || steps[boundary - 1].getAttribute('result') !== 'tubeSignal') return;

    // Reject any additional reference to the first pass. Do not mutate
    // the original until the entire dependency chain has been checked.
    const available = new Set(['tubeSignal']);
    const tail = steps.slice(boundary);
    for (const step of tail) {
      for (const input of [step, ...step.querySelectorAll('[in],[in2]')]) {
        for (const attr of ['in', 'in2']) {
          const ref = input.getAttribute(attr);
          if (ref !== null && !available.has(ref)) return;
        }
      }
      const result = step.getAttribute('result');
      if (result && available.has(result)) return;
      if (result) available.add(result);
    }

    const light = node.cloneNode(false);
    node.id = id + '-signal';
    light.id = id + '-light';
    light.append(...tail);
    for (const input of light.querySelectorAll('[in],[in2]')) {
      for (const attr of ['in', 'in2']) {
        if (input.getAttribute(attr) === 'tubeSignal') input.setAttribute(attr, 'SourceGraphic');
      }
    }
    return { light, chain };
  }

  function mount(scene) {
    if (instances.has(scene)) return instances.get(scene);
    const instanceId = ++nextInstance;
    const svg = document.createElementNS(ns, 'svg');
    svg.classList.add('call-optics-defs-v7', 'call-reader-optics-defs-v14');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;overflow:hidden';
    const defs = document.createElementNS(ns, 'defs');
    svg.appendChild(defs);
    document.body.appendChild(svg);

    const ua = navigator.userAgent;
    const separateBloom = scene.id === 'callDisplayRoot' && !document.documentElement.matches('[data-call-ios-flat="true"]')
      && /Windows NT /.test(ua) && /(?:Chrome|Chromium)\/\d+/.test(ua) && !/Mobile|Windows Phone/.test(ua);
    const filterNodes = [];
    const filterValues = new Map();
    const lensImages = [];
    const dispMaps = [];

    for (const [key, markup] of Object.entries(window.CallReaderGraphsV14 || {})) {
      const node = document.importNode(parse(markup), true);
      const safeId = 'call-opt-' + instanceId + '-' + key.replace(/[^a-z0-9]+/gi, '-');
      node.setAttribute('id', safeId);
      const passes = separateBloom && /^(?:frost|day):(true|false)$/.test(key) && splitTubeSignal(node, safeId);
      const filters = passes ? [node, passes.light] : [node];
      defs.append(...filters);
      filterNodes.push(...filters);
      filterValues.set(key, passes ? passes.chain : 'url(#' + safeId + ')');
      const feImg = node.querySelector('feImage[data-lens-map="true"]');
      if (feImg) lensImages.push(feImg);
      const disp = node.querySelector('feDisplacementMap');
      if (disp) dispMaps.push(disp);
    }

    // Inline lens PNG data URI once so every tube filter uses an immediately available bitmap
    loadLensDataUri().then((dataUri) => {
      if (!dataUri) return;
      for (const feImg of lensImages) {
        feImg.setAttribute('href', dataUri);
      }
    });

    const materials = mountMaterials(scene);
    let lastWidth = 0, lastHeight = 0;
    let activeTubeFilter = '';
    let activeFlatFilter = '';

    function syncViewportBounds() {
      const width = scene.clientWidth;
      const height = scene.clientHeight;
      if (!(width > 0 && height > 0)) return;
      if (width === lastWidth && height === lastHeight) return;
      // Static graphs: resize only the changed axis; never rebuild the lens.
      const first = !lastWidth;
      for (const filter of filterNodes) {
        if (first) {
          filter.setAttribute('filterUnits', 'userSpaceOnUse');
          filter.setAttribute('primitiveUnits', 'userSpaceOnUse');
        }
        for (const primitive of [filter, ...filter.children]) {
          if (first) {
            primitive.setAttribute('x', '0');
            primitive.setAttribute('y', '0');
          }
          if (width !== lastWidth) primitive.setAttribute('width', String(width));
          if (height !== lastHeight) primitive.setAttribute('height', String(height));
        }
      }
      if (first || (width <= 767) !== (lastWidth <= 767)) {
        const scale = width <= 767 ? '38' : '50';
        for (const disp of dispMaps) disp.setAttribute('scale', scale);
      }
      lastWidth = width;
      lastHeight = height;
      scene.dataset.opticalViewport = width + 'x' + height;
    }

    function sync() {
      const d = document.documentElement.dataset;
      syncViewportBounds();
      const { tubeKey, flatKey } = resolveGraphKeys(d);
      const nextTubeFilter = filterValues.get(tubeKey) || '';
      const nextFlatFilter = filterValues.get(flatKey) || '';
      if (nextTubeFilter && nextTubeFilter !== activeTubeFilter) {
        scene.style.setProperty('--call-active-tube-filter', nextTubeFilter);
        activeTubeFilter = nextTubeFilter;
      }
      if (nextFlatFilter && nextFlatFilter !== activeFlatFilter) {
        scene.style.setProperty('--call-active-flat-filter', nextFlatFilter);
        activeFlatFilter = nextFlatFilter;
      }
      materials.sync();
      scene.dataset.opticalGraph = tubeKey;
    }

    sync();
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(syncViewportBounds).observe(scene);
    }
    const api = { sync };
    instances.set(scene, api);
    return api;
  }

  window.CallReaderOpticsV14 = Object.freeze({ mount, mountMaterials, loadLensDataUri });
})();
