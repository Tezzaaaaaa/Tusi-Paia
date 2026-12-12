/* The reader uses ordinary fragment links: every destination can be opened
   from home, bookmarked or revisited with the browser's Back button. */
(() => {
  'use strict';
  const { t, store } = Tusi;
  const $ = id => document.getElementById(id);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };
  const icon = name => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(svg.namespaceURI, 'use');
    use.setAttribute('href', 'assets/icons/lucide-sprite.svg#icon-' + name);
    svg.append(use);
    return svg;
  };
  const link = (href, className, text) => {
    const a = el('a', className, text);
    a.href = href;
    return a;
  };
  const button = (symbol, label) => {
    const btn = el('button');
    btn.type = 'button';
    btn.append(icon(symbol), el('span', null, label));
    return btn;
  };

  const editions = {};
  const byId = new Map();
  let books, current, view;
  let langView = store.get('langView', 'both');
  if (!['sm', 'en', 'both'].includes(langView)) langView = 'both';
  const chapterText = (book, chapter) => (editions.en || editions.sm).text[book][chapter - 1];
  const chapterUrl = (book, chapter, verse) => `#/${book}/${chapter}` + (verse ? '/' + verse : '');
  const testamentUrl = book => book.testament === 'OT' ? '#old-testament' : '#new-testament';
  const bookName = book => t(book.en, book.sm);
  const parallelName = book => book.en === book.sm ? book.en : t(book.en + ' · ' + book.sm, book.sm + ' · ' + book.en);
  const currentUrl = () => chapterUrl(current.book, current.chapter, current.verse);
  const currentRef = () => bookName(byId.get(current.book)) + ' ' + current.chapter;

  async function load(file) {
    try {
      const response = await fetch(file);
      if (response.ok) return await response.json();
    } catch { /* A single available translation can still be read. */ }
    return null;
  }

  async function boot() {
    [editions.sm, editions.en] = await Promise.all([load('bible-samoan.json'), load('bible-kjv.json')]);
    $('loading').hidden = true;
    if (!editions.sm && !editions.en) {
      $('error').hidden = false;
      return;
    }
    // Use the Samoan edition's printed names, but recognise both catalogues'
    // spellings in searches (for example, Levitiko and Levitika).
    books = (editions.sm || editions.en).books.map(book => {
      const names = [book.en, book.sm, book.id];
      const alternate = editions.en?.books.find(b => b.id === book.id)?.sm;
      if (alternate && alternate !== book.sm) names.push(alternate);
      return { ...book, names };
    });
    books.forEach(book => byId.set(book.id, book));
    if (!editions.sm || !editions.en) {
      langView = editions.sm ? 'sm' : 'en';
      $('loadNotice').hidden = false;
      document.querySelectorAll('[data-lang-view]').forEach(btn => {
        btn.disabled = btn.dataset.langView !== langView;
      });
    }
    const last = store.get('last', null);
    current = position(last?.book, last?.chapter, last?.verse);
    $('quickBook').replaceChildren(...books.map(book => new Option(parallelName(book), book.id)));
    wire();
    $('reader').hidden = false;
    showRoute();
  }

  function position(id, chapter, verse) {
    const book = byId.get(id) || books[0];
    const ch = Math.min(Math.max(parseInt(chapter, 10) || 1, 1), book.chapters);
    const found = verse && chapterText(book.id, ch).some(item => item.v === Number(verse));
    return { book: book.id, chapter: ch, verse: found ? Number(verse) : null };
  }

  function showRoute() {
    const hash = location.hash;
    const chapter = /^#\/([1-3A-Z]{3})\/(\d+)(?:\/(\d+))?$/.exec(hash);
    const picker = /^#chapters\/([1-3A-Z]{3})$/.exec(hash);
    if (['#old-testament', '#new-testament', '#recent'].includes(hash)) view = 'library';
    else if (picker && byId.has(picker[1])) view = 'chooseChapter';
    else if (hash === '#search') view = 'findVerse';
    else if (hash === '#saved') view = 'savedPanel';
    else {
      view = 'chapterView';
      if (chapter && byId.has(chapter[1])) current = position(...chapter.slice(1));
      if (!hash) history.replaceState(null, '', currentUrl());
      store.set('last', current);
      rememberChapter();
      renderVerses();
      $('settings').hidden = hash !== '#settings';
    }

    $('readingContext').hidden = true;
    document.querySelectorAll('.reader-view').forEach(node => { node.hidden = node.id !== view; });
    $('returnRow').hidden = view === 'chapterView';
    $('findLink').hidden = view === 'findVerse';
    const nav = document.querySelector('.tp-nav');
    nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const destination = view === 'savedPanel' ? 'bible.html#saved' : 'bible.html';
    nav.querySelector(`[href="${destination}"]`).setAttribute('aria-current', 'page');
    if (view === 'findVerse') {
      $('quickBook').value = current.book;
      populateChapters(current.chapter);
      if (current.verse) $('quickVerse').value = current.verse;
    }
    updateView();
    window.scrollTo(0, 0);
    $('main').focus({ preventScroll: true });

    // Wait for the reading face before positioning deep links in long chapters.
    if (view === 'chapterView' && current.verse && hash !== '#settings') {
      const target = $('v' + current.verse);
      target.classList.add('marked');
      target.tabIndex = -1;
      document.fonts.ready.then(() => {
        if (target.isConnected && view === 'chapterView') {
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: 'start' });
        }
      });
    }
  }

  // A language change updates controls and headings without replacing the
  // verses, losing an unsaved note, or changing the position in the chapter.
  function updateView() {
    $('loadNoticeText').textContent = editions.sm
      ? t('English couldn’t load. Samoan is available.', 'E leʻi maua le gagana Peretania. E mafai ona faitau i le gagana Sāmoa.')
      : t('Samoan couldn’t load. English is available.', 'E leʻi maua le gagana Sāmoa. E mafai ona faitau i le gagana Peretania.');
    $('returnLink').href = currentUrl();
    $('returnLabel').textContent = t('Read ', 'Faitau ') + currentRef();
    if (view === 'library') buildBooks();
    if (view === 'chooseChapter') buildChapters(byId.get(location.hash.split('/')[1]));
    if (view === 'savedPanel') renderSaved();
    if (view === 'findVerse') runSearch(false);
    if (view === 'chapterView') {
      updateChapter();
      $('verses').querySelectorAll('.verse').forEach(updateStudy);
    }
    if (view !== 'chapterView') document.title = $(view).querySelector('h1').textContent.trim() + ' — Tusi Paʻia';
  }

  /* ---------------- Books, chapters and recent reading ---------------- */
  function recent() {
    const list = store.get('recent', []);
    return Array.isArray(list) ? list.filter(item => byId.has(item?.book)) : [];
  }

  function rememberChapter() {
    const { book, chapter } = current;
    const other = recent().filter(item => item.book !== book || item.chapter !== chapter);
    store.set('recent', [{ book, chapter }, ...other].slice(0, 6));
  }

  function buildBooks() {
    const group = location.hash === '#recent' ? 'recent' : location.hash === '#new-testament' ? 'NT' : 'OT';
    document.querySelectorAll('[data-testament]').forEach(a => {
      if (a.dataset.testament === group) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const list = $('bookList');
    list.replaceChildren();
    const items = group === 'recent' ? recent() : books.filter(book => book.testament === group);
    if (!items.length) list.append(el('p', 'empty-list', t('Chapters you read will appear here.', 'O mataupu e te faitauina o le a faaalia i inei.')));
    items.forEach(item => {
      const book = group === 'recent' ? byId.get(item.book) : item;
      const number = item.chapter ? ' ' + item.chapter : '';
      const url = item.chapter ? chapterUrl(book.id, item.chapter) : '#chapters/' + book.id;
      const a = link(url, 'book-choice');
      const names = el('span');
      for (const lang of ['en', 'sm']) {
        const name = el('span', null, book[lang] + number);
        name.lang = lang;
        names.append(name);
      }
      a.append(names, icon('chevron-right'));
      list.append(a);
    });
  }

  function buildChapters(book) {
    $('selectedBook').textContent = parallelName(book);
    $('changeBook').href = testamentUrl(book);
    const list = $('chapterChips');
    list.replaceChildren();
    for (let i = 1; i <= book.chapters; i++) {
      const a = link(chapterUrl(book.id, i), 'tp-button', i);
      a.setAttribute('aria-label', bookName(book) + t(' chapter ', ' mataupu ') + i);
      if (book.id === current.book && i === current.chapter) a.setAttribute('aria-current', 'true');
      list.append(a);
    }
  }

  /* ---------------- Reading ---------------- */
  function neighbor(delta) {
    const book = byId.get(current.book);
    const ch = current.chapter + delta;
    if (ch > 0 && ch <= book.chapters) return { book, ch };
    const next = books[books.indexOf(book) + delta];
    if (next) return { book: next, ch: delta < 0 ? next.chapters : 1 };
  }

  function updateChapter() {
    const book = byId.get(current.book);
    $('booksLink').href = testamentUrl(book);
    $('chapterChoice').href = '#chapters/' + book.id;
    $('chapterChoice').title = t('Choose a chapter', 'Filifili se mataupu');
    $('chapLabel').textContent = book.testament === 'OT'
      ? t('Old Testament', 'Feagaiga Tuai') : t('New Testament', 'Feagaiga Fou');
    $('chapterView').dataset.reading = langView;
    document.querySelectorAll('[data-lang-view]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.langView === langView));
    });
    const languages = langView === 'both' ? t(['en', 'sm'], ['sm', 'en']) : [langView];
    $('chapterTitle').replaceChildren();
    languages.forEach((lang, i) => {
      if (i && book.en === book.sm) return;
      const title = el('span', null, book[lang] + ' ' + current.chapter);
      title.lang = lang;
      if (i) $('chapterTitle').append(el('span', 'title-separator', ' · '));
      $('chapterTitle').append(title);
    });
    document.title = $('chapterTitle').textContent + ' — Tusi Paʻia';
    const lang = languages[0];
    $('readingRef').lang = lang;
    $('readingRef').textContent = book[lang] + ' ' + current.chapter;
    for (const [prefix, delta] of [['prev', -1], ['next', 1]]) {
      const dest = neighbor(delta);
      $(prefix + 'Btn').disabled = $(prefix + 'Chapter').disabled = !dest;
      $(prefix + 'ChapterLabel').lang = lang;
      $(prefix + 'ChapterLabel').textContent = dest ? dest.book[lang] + ' ' + dest.ch : '';
    }
    updateChapterBookmark();
  }

  function turnPage(delta) {
    const dest = neighbor(delta);
    if (dest) location.hash = chapterUrl(dest.book.id, dest.ch);
  }

  function renderVerses() {
    const { book, chapter } = current;
    const sm = editions.sm?.text[book][chapter - 1] || [];
    const en = editions.en?.text[book][chapter - 1] || [];
    const samoan = new Map(sm.map(verse => [verse.v, verse.t]));
    $('smNotice').hidden = !sm.length || !en.length || sm.length === en.length;
    $('verses').replaceChildren();
    for (const verse of chapterText(book, chapter)) {
      const row = el('div', 'verse');
      row.id = 'v' + verse.v;
      row.dataset.key = verseKey(verse.v);
      row.append(el('span', 'number', verse.v));
      const smText = el('span', 'sm', samoan.get(verse.v));
      smText.lang = 'sm';
      const enText = el('span', 'en', en.length ? verse.t : '');
      enText.lang = 'en';
      if (sm.length && !samoan.has(verse.v)) {
        // Three verses are part of verse 1 in the 1887 printing. Never shift
        // the rest of the chapter out of alignment or invent a translation.
        smText.textContent = 'O loo i le fuaiupu muamua.';
        smText.classList.add('merged');
      }
      const actions = el('div', 'verse-tools');
      const save = button('bookmark');
      const highlight = button('highlighter');
      const note = button('notebook-pen');
      save.onclick = () => toggleStudy('bookmarks', row.dataset.key, row);
      highlight.onclick = () => toggleStudy('highlights', row.dataset.key, row);
      note.onclick = () => editNote(row, note);
      actions.append(save, highlight, note);
      row.append(smText, enText, el('p', 'note-preview'), actions);
      $('verses').append(row);
    }
  }

  /* ---------------- Personal study (existing local study format) ---------------- */
  function loadStudy() {
    const saved = store.get('study.v1', {}) || {};
    return {
      bookmarks: Array.isArray(saved.bookmarks) ? saved.bookmarks : [],
      highlights: Array.isArray(saved.highlights) ? saved.highlights : [],
      notes: saved.notes && typeof saved.notes === 'object' ? saved.notes : {}
    };
  }
  let study = loadStudy();

  // A chapter restored by Back should not overwrite notes made on another page.
  function refreshStudy() {
    if (!$('storageNotice').hidden) return;
    study = loadStudy();
    if (view === 'chapterView' || view === 'savedPanel') updateView();
  }

  // Verse zero distinguishes whole chapters from bookmarks of the first verse.
  const verseKey = verse => `${current.book}.${current.chapter}.${verse}`;
  function saveStudy() {
    $('storageNotice').hidden = store.set('study.v1', study);
  }

  function toggleStudy(type, key, row) {
    const i = study[type].indexOf(key);
    if (i < 0) study[type].push(key);
    else study[type].splice(i, 1);
    saveStudy();
    if (row) updateStudy(row);
    else updateChapterBookmark();
  }

  function updateChapterBookmark() {
    const active = study.bookmarks.includes(verseKey(0));
    $('bookmarkCurrent').setAttribute('aria-pressed', String(active));
    $('bookmarkCurrentLabel').textContent = active ? t('Chapter saved', 'Ua teu le mataupu') : t('Save chapter', 'Teu le mataupu');
  }

  function updateStudy(row) {
    const key = row.dataset.key;
    const number = key.split('.')[2];
    const bookmarked = study.bookmarks.includes(key);
    const highlighted = study.highlights.includes(key);
    const [save, highlight, note] = row.querySelector('.verse-tools').children;
    row.classList.toggle('user-highlight', highlighted);
    save.setAttribute('aria-pressed', String(bookmarked));
    highlight.setAttribute('aria-pressed', String(highlighted));
    const editor = row.querySelector('form');
    note.setAttribute('aria-expanded', String(!!editor));
    if (editor) {
      const [saveNote, cancel, remove] = editor.querySelectorAll('button');
      editor.querySelector('label span').textContent = t('Private note on this device', 'Manatu e teu i lenei masini');
      saveNote.lastChild.textContent = t('Save note', 'Teu le manatu');
      cancel.lastChild.textContent = t('Cancel', 'Faaleaogā');
      if (remove) remove.lastChild.textContent = t('Delete note', 'Aveese le manatu');
    }
    save.lastChild.textContent = bookmarked ? t('Saved', 'Ua teuina') : t('Save', 'Teu');
    highlight.lastChild.textContent = highlighted ? t('Highlighted', 'Ua faailoga') : t('Highlight', 'Faailoga');
    note.lastChild.textContent = study.notes[key] ? t('Edit note', 'Sui le manatu') : t('Add note', 'Tusi se manatu');
    for (const control of [save, highlight, note]) {
      control.setAttribute('aria-label', control.textContent + t(' · Verse ', ' · Fuaiupu ') + number);
    }
    const preview = row.querySelector('.note-preview');
    preview.hidden = !study.notes[key];
    preview.textContent = study.notes[key] || '';
  }

  function editNote(row, control) {
    const key = row.dataset.key;
    const existing = row.querySelector('form');
    if (existing) {
      existing.remove();
      updateStudy(row);
      return;
    }
    const form = el('form', 'note-editor');
    const label = el('label');
    const input = el('textarea');
    input.value = study.notes[key] || '';
    label.append(el('span'), input);
    const save = button('check');
    save.type = 'submit';
    const cancel = button('x');
    function close() {
      form.remove();
      updateStudy(row);
      control.focus();
    }
    cancel.onclick = close;
    form.onsubmit = event => {
      event.preventDefault();
      if (input.value.trim()) study.notes[key] = input.value.trim();
      else delete study.notes[key];
      saveStudy();
      close();
    };
    form.append(label, save, cancel);
    if (study.notes[key]) {
      const remove = button('x');
      remove.onclick = () => {
        if (!confirm(t('Delete this note?', 'Aveese lenei manatu?'))) return;
        delete study.notes[key];
        saveStudy();
        close();
      };
      form.append(remove);
    }
    row.append(form);
    updateStudy(row);
    input.focus();
  }

  function renderSaved() {
    const list = $('savedList');
    list.replaceChildren();
    const keys = new Set([...study.bookmarks, ...study.highlights, ...Object.keys(study.notes)]);
    for (const key of [...keys].reverse()) {
      if (typeof key !== 'string' || !/^[1-3A-Z]{3}\.\d+\.\d+$/.test(key)) continue;
      const [id, ch, v] = key.split('.');
      const book = byId.get(id);
      if (!book || !Number(ch) || Number(ch) > book.chapters) continue;
      const name = parallelName(book) + ' ' + ch + (Number(v) ? ':' + v : '');
      const a = link(chapterUrl(id, ch, Number(v)), 'reader-item');
      const labels = [];
      if (study.bookmarks.includes(key)) labels.push(t('Saved', 'Ua teuina'));
      if (study.highlights.includes(key)) labels.push(t('Highlighted', 'Ua faailoga'));
      const header = el('strong', null, name);
      header.prepend(icon('bookmark'));
      a.append(header);
      if (labels.length) a.append(el('span', 'item-label', labels.join(' · ')));
      if (study.notes[key]) a.append(el('p', 'note-preview', study.notes[key]));
      a.append(icon('chevron-right'));
      list.append(a);
    }
    if (!list.children.length) {
      list.append(el('p', 'empty-list', t('Nothing saved yet. Choose “Save” below a verse or “Save chapter” above a chapter.', 'E leai ni mau ua teuina. Filifili le “Teu” i lalo o se fuaiupu po o le “Teu le mataupu” i luga.')));
    }
  }

  /* ---------------- Verse lookup and word search ---------------- */
  function populateChapters(chapter = 1) {
    const book = byId.get($('quickBook').value);
    const numbers = Array.from({ length: book.chapters }, (_, i) => new Option(i + 1, i + 1));
    $('quickChapter').replaceChildren(...numbers);
    $('quickChapter').value = chapter;
    populateVerses();
  }

  function populateVerses() {
    const verses = chapterText($('quickBook').value, Number($('quickChapter').value));
    $('quickVerse').replaceChildren(...verses.map(v => new Option(v.v, v.v)));
  }

  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036fʻ‘’']/g, '');
  const compact = text => normalize(text).replace(/\s+/g, '');
  function matchReference(query) {
    const ref = /^(.+?)\s*(\d+)(?:\s*:\s*(\d+))?$/.exec(query);
    if (!ref) return null;
    const want = compact(ref[1]);
    if (want.length < 2) return null;
    const book = books.find(b => b.names.some(name => compact(name) === want))
      || books.find(b => b.names.some(name => compact(name).startsWith(want)));
    if (!book) return null;
    const chapter = Number(ref[2]);
    const verse = ref[3] ? Number(ref[3]) : null;
    if (!chapter || chapter > book.chapters) return { error: t('Choose a chapter from 1 to ', 'Filifili se mataupu mai le 1 i le ') + book.chapters + '.' };
    const verses = chapterText(book.id, chapter);
    if (ref[3] && !verses.some(v => v.v === verse)) return { error: t('Choose a verse from 1 to ', 'Filifili se fuaiupu mai le 1 i le ') + verses.at(-1).v + '.' };
    return {
      url: chapterUrl(book.id, chapter, verse),
      label: bookName(book) + ' ' + chapter + (verse ? ':' + verse : '')
    };
  }

  function findMatches(needle, lang) {
    const hits = [];
    if (!editions[lang]) return hits;
    for (const book of books) {
      const chapters = editions[lang].text[book.id];
      for (let i = 0; i < chapters.length; i++) {
        for (const verse of chapters[i]) {
          const index = normalize(verse.t).indexOf(needle);
          if (index < 0) continue;
          hits.push({ book, chapter: i + 1, verse, lang, index });
          if (hits.length > 60) return hits;
        }
      }
    }
    return hits;
  }

  function resultLink({ book, chapter, verse, lang, index }, needle) {
    const a = link(chapterUrl(book.id, chapter, verse.v), 'reader-item');
    a.lang = lang;
    const title = `${book[lang]} ${chapter}:${verse.v} · ` + (lang === 'sm' ? 'Gagana Sāmoa' : 'English');
    a.append(el('strong', null, title));
    // Map the folded search offsets back to the printed text, including ʻ.
    const text = verse.t;
    let start = 0, end;
    while (normalize(text.slice(0, start)).length < index) start++;
    end = start + needle.length;
    while (normalize(text.slice(start, end)).length < needle.length) end++;
    const quote = el('p');
    quote.append(text.slice(0, start), el('mark', null, text.slice(start, end)), text.slice(end));
    a.append(quote, icon('chevron-right'));
    a.addEventListener('click', () => {
      if (langView !== 'both' && langView !== lang) langView = 'both';
    });
    return a;
  }

  let searchTimer;
  function runSearch(submitted) {
    clearTimeout(searchTimer);
    const query = $('q').value.trim();
    const needle = normalize(query);
    const results = $('searchResults');
    const summary = $('resultSummary');
    results.replaceChildren();
    summary.textContent = '';
    if (needle.length < 2) {
      if (submitted) summary.textContent = t('Type at least two letters.', 'Tusi ni mataʻitusi se lua pe sili atu.');
      return;
    }
    const ref = matchReference(query);
    if (ref) {
      if (ref.error) summary.textContent = ref.error;
      // Never jump while someone is still typing the rest of a reference.
      else if (submitted) location.hash = ref.url;
      else results.append(link(ref.url, 'tp-button', t('Read ', 'Faitau ') + ref.label));
      return;
    }
    const matchingBooks = books.filter(b => b.names.some(name => normalize(name).includes(needle)));
    for (const b of matchingBooks) results.append(link('#chapters/' + b.id, 'tp-button', parallelName(b)));
    const first = findMatches(needle, t('en', 'sm'));
    const second = findMatches(needle, t('sm', 'en'));
    const total = first.length + second.length;
    // Reserve room for both editions even for very common words.
    const hits = [...first.slice(0, Math.max(30, 60 - second.length)), ...second].slice(0, 60);
    if (total > 60) summary.textContent = t('Showing the first 60 matches. Try a longer phrase to narrow the list.', 'O mau muamua e 60. Taumafai e faaopoopo nisi upu.');
    else if (total) summary.textContent = t('Verses found: ', 'Mau ua maua: ') + total;
    else if (!matchingBooks.length) summary.textContent = t('No matches. Try a different word or choose a book above.', 'E leai se mau na maua. Taumafai se isi upu pe filifili se tusi i luga.');
    hits.forEach(hit => results.append(resultLink(hit, needle)));
  }

  /* ---------------- Controls ---------------- */
  function applyTheme(night) {
    document.body.classList.toggle('night-reader', night);
    $('themeBtn').setAttribute('aria-pressed', String(night));
    document.querySelector('.tp-header .tp-brand img').src = 'assets/identity/mark-' + (night ? 'linen' : 'terra') + '.svg';
    document.querySelector('meta[name="theme-color"]').content = night ? '#241D17' : '#fffdf8';
  }

  function wire() {
    window.addEventListener('hashchange', showRoute);
    window.addEventListener('pageshow', event => { if (event.persisted) refreshStudy(); });
    window.addEventListener('storage', event => {
      if (event.key === 'tusiPaia.study.v1' || event.key === null) refreshStudy();
    });
    // Keep the reference and a short way back at hand even in Psalm 119.
    const band = document.querySelector('.chapter-band');
    const header = document.querySelector('.tp-header');
    const context = $('readingContext');
    function showReference() {
      const hide = view !== 'chapterView' || band.getBoundingClientRect().bottom > header.offsetHeight;
      if (context.hidden !== hide) context.hidden = hide;
    }
    window.addEventListener('scroll', showReference, { passive: true });
    window.addEventListener('resize', showReference);
    document.addEventListener('tp:language', () => {
      books.forEach((book, i) => { $('quickBook').options[i].textContent = parallelName(book); });
      updateView();
    });
    // These two jumps are within a view, so leave the current route intact.
    document.querySelectorAll('a[href="#main"], a[href="#top"]').forEach(a => a.addEventListener('click', event => {
      event.preventDefault();
      window.scrollTo(0, 0);
      const target = a.hash === '#main' ? $('main') : document.querySelector('.tp-brand');
      target.focus({ preventScroll: true });
    }));
    $('closeSettings').onclick = () => { location.hash = currentUrl(); };
    $('themeBtn').onclick = () => {
      const night = !document.body.classList.contains('night-reader');
      applyTheme(night);
      store.set('night', night);
    };
    document.querySelectorAll('[data-lang-view]').forEach(btn => {
      btn.onclick = () => {
        langView = btn.dataset.langView;
        store.set('langView', langView);
        updateChapter();
      };
    });
    $('bookmarkCurrent').onclick = () => toggleStudy('bookmarks', verseKey(0));
    $('prevBtn').onclick = $('prevChapter').onclick = () => turnPage(-1);
    $('nextBtn').onclick = $('nextChapter').onclick = () => turnPage(1);
    $('quickBook').onchange = () => populateChapters();
    $('quickChapter').onchange = populateVerses;
    $('quickReference').onsubmit = event => {
      event.preventDefault();
      location.hash = chapterUrl($('quickBook').value, $('quickChapter').value, $('quickVerse').value);
    };
    $('q').oninput = () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => runSearch(false), 350);
    };
    $('searchForm').onsubmit = event => { event.preventDefault(); runSearch(true); };
    document.addEventListener('keydown', event => {
      if (event.ctrlKey || event.altKey || event.metaKey || event.target.matches('input,textarea,select')) return;
      if (event.key === '/') {
        event.preventDefault();
        if (view !== 'findVerse') {
          window.addEventListener('hashchange', () => $('q').focus(), { once: true });
          location.hash = '#search';
        } else $('q').focus();
      }
      if (view === 'chapterView') {
        if (event.key === 'ArrowLeft') turnPage(-1);
        if (event.key === 'ArrowRight') turnPage(1);
      } else if (event.key === 'Escape') location.hash = currentUrl();
    });
  }

  $('retry').onclick = $('retryEdition').onclick = () => location.reload();
  applyTheme(store.get('night', matchMedia('(prefers-color-scheme: dark)').matches));
  boot();
})();
