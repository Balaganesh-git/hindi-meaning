/*
 * Hindi -> English translation engine.
 *
 * Online (in the user's browser):
 *   1. Romanized input is converted to Devanagari with Google Input Tools.
 *   2. The Devanagari text is translated with Google Translate (gtx endpoint),
 *      falling back to MyMemory.
 * Offline (always available): phrasebook + dictionary + simple grammar hints.
 */
(function (root, factory) {
  const api = factory(
    root.HindiTranslit || (typeof require === 'function' ? require('./translit.js') : null),
    root.HindiData || (typeof require === 'function' ? require('./dictionary.js') : null),
  );
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.HindiTranslator = api;
})(typeof self !== 'undefined' ? self : this, function (Translit, Data) {
  'use strict';

  // ---------- Normalisation & indexes ----------

  function canonRoman(word) {
    return String(word)
      .toLowerCase()
      .replace(/[^a-z]/g, '')
      .replace(/w/g, 'v')
      .replace(/z/g, 'j')
      .replace(/q/g, 'k')
      .replace(/ph/g, 'f')
      .replace(/(ee|ii)/g, 'i')
      .replace(/(oo|uu)/g, 'u')
      .replace(/ai|ei/g, 'e')
      .replace(/au/g, 'o')
      .replace(/ey$/, 'e')
      .replace(/([a-z])\1+/g, '$1')
      .replace(/([aeiou])h$/, '$1');
  }

  function normDev(text) {
    return String(text)
      .replace(/\u093C/g, '')
      .replace(/\u0901/g, '\u0902')
      .replace(/[\u200C\u200D]/g, '')
      .replace(/[\u0958-\u095F]/g, (c) => 'कखगजडढफय'['\u0958\u0959\u095A\u095B\u095C\u095D\u095E\u095F'.indexOf(c)]);
  }

  const romanExact = new Map();
  const romanCanon = new Map();
  const devIndex = new Map();

  const add = (map, key, value) => {
    if (key && !map.has(key)) map.set(key, value);
  };
  Data.words.forEach((entry) => {
    entry.roman.forEach((r) => add(romanExact, r.toLowerCase(), entry));
    add(devIndex, normDev(entry.dev), entry);
  });
  Data.words.forEach((entry) => {
    entry.lowPriority.forEach((r) => add(romanExact, r.toLowerCase(), entry));
  });
  Data.words.forEach((entry) => {
    entry.roman.concat(entry.lowPriority).forEach((r) => add(romanCanon, canonRoman(r), entry));
  });

  const phraseRoman = new Map();
  const phraseDev = new Map();
  const phraseKeyRoman = (s) => s.toLowerCase().split(/[^a-z]+/).filter(Boolean).map(canonRoman).join(' ');
  const phraseKeyDev = (s) => normDev(s).split(/[^\u0900-\u097F]+/).filter(Boolean).join(' ').replace(/[।॥]/g, '');
  Data.phrases.forEach((p) => {
    add(phraseRoman, phraseKeyRoman(p.roman), p);
    add(phraseDev, phraseKeyDev(p.dev), p);
  });

  function lookupWord(word) {
    if (/[\u0900-\u097F]/.test(word)) return devIndex.get(normDev(word)) || null;
    const lower = word.toLowerCase();
    return romanExact.get(lower) || romanCanon.get(canonRoman(lower)) || null;
  }

  function lookupPhrase(text) {
    const dev = phraseKeyDev(text);
    if (dev && phraseDev.has(dev)) return phraseDev.get(dev);
    const rom = phraseKeyRoman(text);
    if (rom && phraseRoman.has(rom)) return phraseRoman.get(rom);
    if (/[A-Za-z]/.test(text)) {
      const viaDict = phraseKeyDev(toDevanagari(text));
      if (viaDict && phraseDev.has(viaDict)) return phraseDev.get(viaDict);
    }
    return null;
  }

  // ---------- Helpers ----------

  const WORD_RE = /[\u0900-\u0963\u0966-\u097F]+|[A-Za-z]+/g;

  function tokenize(text) {
    return String(text).match(WORD_RE) || [];
  }

  function splitSentences(text) {
    return String(text)
      .split(/(?<=[.?!।॥\n])/)
      .map((s) => s.trim())
      .filter((s) => tokenize(s).length);
  }

  function toDevanagari(text) {
    return Translit.romanToDevanagari(text, (w) => {
      const e = lookupWord(w);
      return e ? e.dev : null;
    });
  }

  function primaryMeaning(meaning) {
    return meaning.split(' / ')[0].replace(/\s*\(.*?\)\s*/g, ' ').trim();
  }

  function capitalise(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  }

  const COPULAS = new Set(['है', 'हैं', 'हूँ', 'हूं', 'हो', 'था', 'थी', 'थे'].map(normDev));
  const NEGATIONS = new Set(['नहीं', 'ना', 'मत'].map(normDev));
  const MODIFIERS = new Set(['बहुत', 'थोड़ा', 'थोड़ी', 'ज़्यादा', 'कम', 'बिल्कुल', 'भी', 'सबसे'].map(normDev));
  const POSSESSIVES = /^(my|your|his|her|our|their|its|one's)/;

  // Very small heuristic to turn Hindi SOV word order into readable English.
  function composeGloss(items) {
    let words = items.map((it) => ({
      dev: it.entry ? normDev(it.entry.dev) : '',
      text: it.entry ? primaryMeaning(it.entry.meaning) : it.word,
    }));
    let question = false;
    if (words.length >= 3 && words[0].dev === normDev('क्या')) {
      question = true;
      words = words.slice(1);
    }
    const last = words[words.length - 1];
    if (words.length >= 3 && last && COPULAS.has(last.dev)) {
      const unit = [words.pop()];
      if (words.length && NEGATIONS.has(words[words.length - 1].dev)) unit.push(words.pop());
      const copulaText = unit.length === 2 ? `${unit[0].text} not` : unit[0].text;
      let at = words.length - 1;
      while (at > 1 && (MODIFIERS.has(words[at - 1].dev) || POSSESSIVES.test(words[at - 1].text))) at--;
      if (at < 1) at = 1;
      if (question) at = 0;
      words.splice(at, 0, { dev: '', text: copulaText });
    }
    const sentence = words
      .map((w) => w.text)
      .join(' ')
      .replace(/\s+/g, ' ')
      .replace(/^(is|am|are|was|were) (I|you|we|they|he|she|it|this|that)\b/i, (m, a, b) => `${a} ${b === 'I' ? 'I' : b.toLowerCase()}`)
      .trim();
    return capitalise(sentence) + (question ? '?' : '');
  }

  const nameOut = (w) => capitalise(/[\u0900-\u097F]/.test(w) ? Translit.devanagariToRoman(w) : w);
  const PATTERNS = [
    { re: /^(?:mera|meraa|मेरा)\s+(?:naam|nam|नाम)\s+(\S+)\s+(?:hai|he|h|है)$/i, out: (m) => `My name is ${nameOut(m[1])}.` },
    { re: /^(?:main|mai|मैं)\s+(\S+)\s+(?:se|से)\s+(?:hoon|hun|hu|हूँ|हूं)$/i, out: (m) => `I am from ${nameOut(m[1])}.` },
  ];

  // ---------- Offline translation ----------

  function wordBreakdown(text) {
    return tokenize(text).map((word) => {
      const entry = lookupWord(word);
      const isDev = /[\u0900-\u097F]/.test(word);
      const dev = entry ? entry.dev : isDev ? word : toDevanagari(word);
      return {
        word,
        dev,
        roman: isDev ? Translit.devanagariToRoman(word) : word.toLowerCase(),
        meaning: entry ? entry.meaning : '',
        entry,
        source: entry ? 'dictionary' : '',
      };
    });
  }

  function translateOffline(text) {
    const whole = lookupPhrase(text);
    if (whole) return { translation: whole.meaning, exact: true };
    let exact = true;
    const parts = splitSentences(text).map((sentence) => {
      const clean = sentence.replace(/[.?!।॥,]+$/g, '').trim();
      const phrase = lookupPhrase(clean);
      if (phrase) return phrase.meaning;
      for (const p of PATTERNS) {
        const m = clean.match(p.re);
        if (m) return p.out(m);
      }
      exact = false;
      const items = wordBreakdown(clean);
      const gloss = composeGloss(items);
      return /[?]$/.test(sentence) && !/\?$/.test(gloss) ? `${gloss}?` : gloss;
    });
    return { translation: parts.join(' '), exact };
  }

  // ---------- Online translation ----------

  const cache = new Map();
  async function fetchJSON(url, { timeout = 8000, fetchImpl } = {}) {
    if (cache.has(url)) return cache.get(url);
    const f = fetchImpl || (typeof fetch === 'function' ? fetch : null);
    if (!f) throw new Error('fetch unavailable');
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeout) : null;
    try {
      const res = await f(url, ctrl ? { signal: ctrl.signal } : {});
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      cache.set(url, json);
      return json;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function googleTranslate(text, opts) {
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=hi&tl=en&dt=t&dt=rm&q=' + encodeURIComponent(text);
    const data = await fetchJSON(url, opts);
    if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error('Unexpected response');
    const segments = data[0];
    const translation = segments.filter((s) => typeof s[0] === 'string').map((s) => s[0]).join('').trim();
    const rm = segments.find((s) => s[0] == null && typeof s[3] === 'string');
    if (!translation) throw new Error('Empty translation');
    return { translation, romanization: rm ? rm[3] : '' };
  }

  async function myMemoryTranslate(text, opts) {
    const url = 'https://api.mymemory.translated.net/get?langpair=hi%7Cen&q=' + encodeURIComponent(text.slice(0, 500));
    const data = await fetchJSON(url, opts);
    const t = data && data.responseData && data.responseData.translatedText;
    if (!t || /MYMEMORY WARNING|INVALID/i.test(t)) throw new Error('MyMemory unavailable');
    return { translation: t.trim(), romanization: '' };
  }

  async function inputToolsWord(word, opts) {
    const url = 'https://inputtools.google.com/request?itc=hi-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8&text=' + encodeURIComponent(word);
    const data = await fetchJSON(url, opts);
    if (data && data[0] === 'SUCCESS' && data[1] && data[1][0] && data[1][0][1] && data[1][0][1][0]) {
      return data[1][0][1][0];
    }
    throw new Error('No transliteration');
  }

  // Convert any Latin words in the text to Devanagari, online if possible.
  async function transliterateOnline(text, opts) {
    const unique = [...new Set(String(text).match(/[A-Za-z]+/g) || [])].slice(0, 60);
    const map = new Map();
    let online = 0;
    await Promise.all(unique.map(async (w) => {
      try {
        map.set(w, await inputToolsWord(w.toLowerCase(), opts));
        online++;
      } catch (e) {
        map.set(w, toDevanagari(w));
      }
    }));
    const out = String(text).replace(/[A-Za-z]+/g, (w) => map.get(w) || toDevanagari(w));
    return { text: out, map, online: unique.length > 0 && online === unique.length };
  }

  async function translateWordsOnline(words, opts) {
    const unique = [...new Set(words)].slice(0, 80);
    if (!unique.length) return new Map();
    const { translation } = await googleTranslate(unique.join('\n'), opts);
    const lines = translation.split('\n').map((s) => s.trim());
    const map = new Map();
    if (lines.length === unique.length) unique.forEach((w, i) => map.set(w, lines[i]));
    return map;
  }

  /**
   * Translate Hindi (Devanagari or romanized) into English.
   * options: { mode: 'auto'|'devanagari'|'roman', offline: boolean, fetchImpl }
   */
  async function translate(input, options = {}) {
    const text = String(input || '').trim();
    if (!text) throw new Error('Please enter some Hindi text.');
    const detected = Translit.detectScript(text);
    const mode = options.mode && options.mode !== 'auto' ? options.mode : detected;
    const hasLatin = /[A-Za-z]/.test(text);
    const opts = { fetchImpl: options.fetchImpl, timeout: options.timeout };

    const result = {
      input: text,
      script: mode,
      devanagari: hasLatin ? toDevanagari(text) : text,
      romanization: hasLatin && mode !== 'devanagari' ? text : Translit.devanagariToRoman(text),
      translation: '',
      engine: 'offline',
      approximate: false,
      words: wordBreakdown(text),
      errors: [],
    };

    let onlineDone = false;
    if (!options.offline) {
      let sendText = text;
      if (hasLatin) {
        try {
          const t = await transliterateOnline(text, opts);
          if (t.online) {
            result.devanagari = t.text;
            sendText = t.text;
          }
          result.words.forEach((w) => {
            if (!w.entry && t.map.has(w.word)) w.dev = t.map.get(w.word);
          });
        } catch (e) {
          result.errors.push('Transliteration: ' + e.message);
        }
      }
      try {
        const g = await googleTranslate(sendText, opts);
        result.translation = g.translation;
        if (g.romanization && !hasLatin) result.romanization = g.romanization;
        result.engine = 'Google Translate';
        onlineDone = true;
      } catch (e) {
        result.errors.push('Google: ' + e.message);
        try {
          const m = await myMemoryTranslate(hasLatin ? result.devanagari : text, opts);
          result.translation = m.translation;
          result.engine = 'MyMemory';
          onlineDone = true;
        } catch (e2) {
          result.errors.push('MyMemory: ' + e2.message);
        }
      }
      if (onlineDone) {
        const unknown = result.words.filter((w) => !w.meaning).map((w) => w.dev);
        if (unknown.length) {
          try {
            const m = await translateWordsOnline(unknown, opts);
            result.words.forEach((w) => {
              if (!w.meaning && m.get(w.dev)) {
                w.meaning = m.get(w.dev);
                w.source = 'online';
              }
            });
          } catch (e) {
            // Word list stays dictionary-only.
          }
        }
      }
    }

    if (!onlineDone) {
      const off = translateOffline(text);
      result.translation = off.translation;
      result.approximate = !off.exact;
      result.engine = off.exact ? 'Built-in phrasebook' : 'Built-in dictionary';
    }
    return result;
  }

  return {
    translate,
    translateOffline,
    clearCache: () => cache.clear(),
    wordBreakdown,
    lookupWord,
    lookupPhrase,
    toDevanagari,
    canonRoman,
    detectScript: Translit.detectScript,
    phrases: Data.phrases,
  };
});
