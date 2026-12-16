(function () {
  'use strict';

  const T = window.HindiTranslator;
  const Translit = window.HindiTranslit;
  const $ = (id) => document.getElementById(id);

  const el = {
    input: $('hindi-input'),
    chip: $('script-chip'),
    preview: $('preview'),
    translate: $('translate-btn'),
    mic: $('mic-btn'),
    clear: $('clear-btn'),
    mode: $('mode-select'),
    engine: $('engine-select'),
    count: $('char-count'),
    result: $('result'),
    meaning: $('meaning'),
    badge: $('engine-badge'),
    approx: $('approx-note'),
    error: $('error-note'),
    dev: $('dev-form'),
    roman: $('roman-form'),
    words: $('words-body'),
    speakEn: $('speak-en'),
    speakHi: $('speak-hi'),
    copy: $('copy-btn'),
    historyCard: $('history-card'),
    history: $('history'),
    clearHistory: $('clear-history'),
    phraseSearch: $('phrase-search'),
    phrasebook: $('phrasebook'),
  };

  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v == null ? fallback : JSON.parse(v);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
    },
  };

  const SCRIPT_LABELS = {
    devanagari: 'Detected: Devanagari (हिंदी)',
    roman: 'Detected: Hindi in English letters',
    mixed: 'Detected: mixed script',
    unknown: 'Waiting for input…',
  };

  // ---------- Input feedback ----------

  function updateInputInfo() {
    const text = el.input.value;
    el.count.textContent = `${text.length} / 2000`;
    const script = text.trim() ? T.detectScript(text) : 'unknown';
    el.chip.textContent = SCRIPT_LABELS[script];
    el.chip.classList.toggle('ok', script !== 'unknown');

    el.preview.textContent = '';
    if (!text.trim()) {
      el.preview.hidden = true;
      return;
    }
    const label = document.createElement('span');
    const value = document.createElement('strong');
    if (/[A-Za-z]/.test(text) && el.mode.value !== 'devanagari') {
      label.textContent = 'Hindi script: ';
      value.textContent = T.toDevanagari(text);
      value.lang = 'hi';
    } else {
      label.textContent = 'Pronunciation: ';
      value.textContent = Translit.devanagariToRoman(text);
    }
    el.preview.append(label, value);
    el.preview.hidden = false;
  }

  // ---------- Translation ----------

  let requestId = 0;

  async function runTranslation() {
    const text = el.input.value.trim();
    if (!text) {
      el.input.focus();
      return;
    }
    const id = ++requestId;
    el.translate.disabled = true;
    el.translate.firstChild.textContent = 'Translating… ';
    try {
      const result = await T.translate(text, {
        mode: el.mode.value,
        offline: el.engine.value === 'offline',
      });
      if (id !== requestId) return;
      render(result);
      addHistory(result);
      const url = new URL(window.location.href);
      url.searchParams.set('q', text);
      window.history.replaceState(null, '', url);
    } catch (err) {
      if (id !== requestId) return;
      el.result.hidden = false;
      el.meaning.textContent = '';
      el.error.textContent = err.message;
      el.error.hidden = false;
    } finally {
      if (id === requestId) {
        el.translate.disabled = false;
        el.translate.firstChild.textContent = 'Translate ';
      }
    }
  }

  function render(r) {
    el.result.hidden = false;
    el.meaning.textContent = r.translation;
    el.badge.textContent = `via ${r.engine}`;
    el.badge.classList.toggle('ok', !r.approximate);
    el.approx.hidden = !r.approximate;

    const wantedOnline = el.engine.value === 'online';
    const fellBack = wantedOnline && /^Built-in/.test(r.engine);
    el.error.hidden = !fellBack;
    el.error.textContent = fellBack
      ? '📡 Could not reach the online translators, so the built-in offline dictionary was used.'
      : '';

    el.dev.textContent = r.devanagari;
    el.roman.textContent = r.romanization;

    el.words.textContent = '';
    r.words.forEach((w) => {
      const tr = document.createElement('tr');
      const tdHi = document.createElement('td');
      tdHi.lang = 'hi';
      tdHi.textContent = w.dev;
      const tdRoman = document.createElement('td');
      tdRoman.textContent = w.roman;
      const tdMeaning = document.createElement('td');
      if (w.meaning) {
        tdMeaning.textContent = w.meaning;
        if (w.source === 'online') {
          const src = document.createElement('span');
          src.className = 'src';
          src.textContent = '(online)';
          tdMeaning.append(src);
        }
      } else {
        tdMeaning.textContent = 'not in offline dictionary (may be a name or English word)';
        tdMeaning.className = 'unknown';
      }
      tr.append(tdHi, tdRoman, tdMeaning);
      el.words.append(tr);
    });
    el.result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // ---------- History ----------

  function addHistory(r) {
    const list = store.get('hm-history', []).filter((h) => h.input !== r.input);
    list.unshift({ input: r.input, translation: r.translation });
    store.set('hm-history', list.slice(0, 12));
    renderHistory();
  }

  function renderHistory() {
    const list = store.get('hm-history', []);
    el.history.textContent = '';
    el.historyCard.hidden = list.length === 0;
    list.forEach((h) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      const a = document.createElement('span');
      a.lang = 'hi';
      a.textContent = h.input;
      const b = document.createElement('span');
      b.className = 'en';
      b.textContent = h.translation;
      btn.append(a, b);
      btn.addEventListener('click', () => useText(h.input));
      li.append(btn);
      el.history.append(li);
    });
  }

  // ---------- Phrasebook ----------

  function renderPhrasebook() {
    const q = el.phraseSearch.value.trim().toLowerCase();
    el.phrasebook.textContent = '';
    T.phrases
      .filter((p) => !q || p.roman.includes(q) || p.dev.includes(q) || p.meaning.toLowerCase().includes(q))
      .forEach((p) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        const hi = document.createElement('span');
        hi.className = 'hi';
        const dev = document.createElement('span');
        dev.lang = 'hi';
        dev.textContent = p.dev;
        const rom = document.createElement('small');
        rom.textContent = p.roman;
        hi.append(dev, rom);
        const en = document.createElement('span');
        en.className = 'en';
        en.textContent = p.meaning;
        btn.append(hi, en);
        btn.addEventListener('click', () => useText(p.dev));
        li.append(btn);
        el.phrasebook.append(li);
      });
    if (!el.phrasebook.children.length) {
      const li = document.createElement('li');
      li.className = 'muted';
      li.textContent = 'No matching phrases. Type it in the box above to translate.';
      el.phrasebook.append(li);
    }
  }

  function useText(text) {
    el.input.value = text;
    updateInputInfo();
    runTranslation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------- Speech ----------

  function speak(text, lang) {
    if (!('speechSynthesis' in window) || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    const voice = window.speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith(lang.slice(0, 2)));
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  }

  function setupMic() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) return;
    el.mic.hidden = false;
    let rec = null;
    el.mic.addEventListener('click', () => {
      if (rec) {
        rec.stop();
        return;
      }
      rec = new Recognition();
      rec.lang = 'hi-IN';
      rec.interimResults = true;
      el.mic.classList.add('listening');
      el.mic.textContent = '⏹ Stop';
      rec.onresult = (e) => {
        el.input.value = Array.from(e.results).map((r) => r[0].transcript).join(' ');
        updateInputInfo();
      };
      rec.onend = () => {
        el.mic.classList.remove('listening');
        el.mic.textContent = '🎤 Speak';
        rec = null;
        if (el.input.value.trim()) runTranslation();
      };
      rec.onerror = () => rec && rec.stop();
      rec.start();
    });
  }

  // ---------- Wiring ----------

  el.mode.value = store.get('hm-mode', 'auto');
  el.engine.value = store.get('hm-engine', 'online');

  el.input.addEventListener('input', updateInputInfo);
  el.input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      runTranslation();
    }
  });
  el.translate.addEventListener('click', runTranslation);
  el.clear.addEventListener('click', () => {
    el.input.value = '';
    el.result.hidden = true;
    updateInputInfo();
    el.input.focus();
  });
  el.mode.addEventListener('change', () => {
    store.set('hm-mode', el.mode.value);
    updateInputInfo();
  });
  el.engine.addEventListener('change', () => store.set('hm-engine', el.engine.value));
  document.querySelectorAll('.example').forEach((b) => b.addEventListener('click', () => useText(b.textContent)));
  el.speakEn.addEventListener('click', () => speak(el.meaning.textContent, 'en-US'));
  el.speakHi.addEventListener('click', () => speak(el.dev.textContent, 'hi-IN'));
  el.copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(el.meaning.textContent);
      el.copy.textContent = '✅';
    } catch (e) {
      el.copy.textContent = '❌';
    }
    setTimeout(() => { el.copy.textContent = '📋'; }, 1200);
  });
  el.clearHistory.addEventListener('click', () => {
    store.set('hm-history', []);
    renderHistory();
  });
  el.phraseSearch.addEventListener('input', renderPhrasebook);
  if (!('speechSynthesis' in window)) {
    el.speakEn.hidden = true;
    el.speakHi.hidden = true;
  }

  setupMic();
  renderHistory();
  renderPhrasebook();

  const initial = new URLSearchParams(window.location.search).get('q');
  if (initial) {
    el.input.value = initial;
    updateInputInfo();
    runTranslation();
  } else {
    updateInputInfo();
  }
})();
