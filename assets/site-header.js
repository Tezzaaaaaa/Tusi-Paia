/* Shared by the home page, reader and history guide. No account is required. */
const Tusi = (() => {
  const store = {
    get(key, fallback) {
      try {
        const value = localStorage.getItem('tusiPaia.' + key);
        return value === null ? fallback : JSON.parse(value);
      } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('tusiPaia.' + key, JSON.stringify(value)); }
      catch { return false; }
      return true;
    }
  };

  const root = document.documentElement;
  const header = document.querySelector('.tp-header');
  const language = document.getElementById('language');
  const smaller = document.getElementById('textDown');
  const larger = document.getElementById('textUp');
  const status = document.getElementById('siteStatus');
  const nightMarks = [...document.querySelectorAll('img[data-night-src]')];
  const t = (en, sm) => root.lang === 'sm' ? sm : en;

  // The reader can switch to a dark paper independently of the device theme.
  // Swap only its header mark so the new line-art logo keeps its contrast.
  if (nightMarks.length) {
    const dayMarks = nightMarks.map(mark => mark.getAttribute('src'));
    const syncMarks = () => nightMarks.forEach((mark, index) => {
      mark.src = document.body.classList.contains('night-reader')
        ? mark.dataset.nightSrc : dayMarks[index];
    });
    syncMarks();
    new MutationObserver(syncMarks).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  // Only static page copy is translated here. Reader content is rendered from
  // the two editions, independently of the language used for navigation.
  const copy = [...document.querySelectorAll('[data-sm]')];
  const labels = [...document.querySelectorAll('[data-sm-label]')];
  const images = [...document.querySelectorAll('img[data-sm-alt]')];
  copy.forEach(node => { node.dataset.en ??= node.textContent; });
  labels.forEach(node => { node.dataset.enLabel = node.getAttribute('aria-label'); });
  images.forEach(image => { image.dataset.enAlt = image.alt; });

  function setLanguage(lang) {
    root.lang = lang === 'sm' ? 'sm' : 'en';
    copy.forEach(node => {
      // Some guide headings have a deliberate line break in both languages.
      const [first, second] = node.dataset[root.lang].split('<br>');
      node.textContent = first;
      if (second) node.append(document.createElement('br'), second);
    });
    labels.forEach(node => node.setAttribute('aria-label', t(node.dataset.enLabel, node.dataset.smLabel)));
    images.forEach(image => {
      if (image.alt) image.alt = t(image.dataset.enAlt, image.dataset.smAlt);
    });
    language.lang = t('sm', 'en');
    language.querySelector('span').textContent = t('Gagana Sāmoa', 'English');
    language.title = t('Faaali le itulau i le gagana Sāmoa', 'Show the page in English');
    document.dispatchEvent(new Event('tp:language'));
  }

  function setSize(step) {
    if (!Number.isInteger(step) || step < 0 || step > 3) step = 1;
    root.dataset.size = step;
    smaller.disabled = step === 0;
    larger.disabled = step === 3;
    smaller.title = smaller.getAttribute('aria-label');
    larger.title = larger.getAttribute('aria-label');
  }

  function measureHeader() {
    const sticky = getComputedStyle(header).position === 'sticky';
    root.style.setProperty('--header-height', (sticky ? header.offsetHeight : 0) + 'px');
  }

  // Keep the same verse or guide section in view when the text reflows.
  function keepPlace(change) {
    const belowHeader = () => header.getBoundingClientRect().bottom + (document.getElementById('readingContext')?.offsetHeight || 0);
    const top = belowHeader();
    const point = scrollY > 0 && document.elementFromPoint(innerWidth / 2, top + 32);
    const anchor = point && point.closest('.verse, p, summary, h2, h3, article, section, #contents, #maps');
    const before = anchor && anchor.getBoundingClientRect().top - top;
    change();
    measureHeader();
    if (anchor?.isConnected) window.scrollBy(0, anchor.getBoundingClientRect().top - belowHeader() - before);
  }

  function changeSize(delta) {
    const step = Number(root.dataset.size) + delta;
    keepPlace(() => setSize(step));
    store.set('fontStep', step);
    status.textContent = t('Text size', 'Telē o mataʻitusi') + ': ' + (step + 1) + t(' of 4', ' mai le 4');
  }

  function restore() {
    const preferred = /^sm(-|$)/i.test(navigator.language) ? 'sm' : 'en';
    setLanguage(store.get('language', preferred));
    setSize(store.get('fontStep', 1));
    measureHeader();
  }

  restore();
  if (window.ResizeObserver) new ResizeObserver(measureHeader).observe(header);
  window.addEventListener('resize', measureHeader);
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
  smaller.addEventListener('click', () => changeSize(-1));
  larger.addEventListener('click', () => changeSize(1));
  language.addEventListener('click', () => {
    keepPlace(() => {
      setLanguage(language.lang);
      setSize(Number(root.dataset.size));
    });
    store.set('language', root.lang);
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  return { store, t };
})();
