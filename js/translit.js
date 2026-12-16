/*
 * Hindi transliteration helpers.
 *  - romanToDevanagari: "aap kaise ho" -> "आप कैसे हो" (rule-based, Hinglish friendly)
 *  - devanagariToRoman: "आप कैसे हो" -> "aap kaise ho" (with schwa deletion)
 *  - detectScript: "devanagari" | "roman" | "mixed" | "unknown"
 * Works in the browser (window.HindiTranslit) and in Node (module.exports).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.HindiTranslit = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const VIRAMA = '\u094D';
  const ANUSVARA = '\u0902';
  const CHANDRABINDU = '\u0901';
  const NUKTA = '\u093C';

  // ---------- Roman -> Devanagari ----------

  // Longest tokens first.
  const R_CONSONANTS = [
    ['cchh', 'च्छ'], ['chch', 'च्छ'], ['cch', 'च्छ'],
    ['ksh', 'क्ष'], ['chh', 'छ'], ['shh', 'ष'],
    ['kh', 'ख'], ['gh', 'घ'], ['ch', 'च'], ['jh', 'झ'], ['th', 'थ'],
    ['dh', 'ध'], ['ph', 'फ'], ['bh', 'भ'], ['sh', 'श'],
    ['k', 'क'], ['g', 'ग'], ['c', 'क'], ['j', 'ज'], ['t', 'त'], ['d', 'द'],
    ['n', 'न'], ['p', 'प'], ['f', 'फ़'], ['b', 'ब'], ['m', 'म'], ['y', 'य'],
    ['r', 'र'], ['l', 'ल'], ['v', 'व'], ['w', 'व'], ['s', 'स'], ['h', 'ह'],
    ['z', 'ज़'], ['q', 'क़'], ['x', 'क्स'],
  ];

  // [roman, independent form, matra]
  const R_VOWELS = [
    ['aa', 'आ', 'ा'], ['ai', 'ऐ', 'ै'], ['au', 'औ', 'ौ'], ['ou', 'औ', 'ौ'],
    ['ee', 'ई', 'ी'], ['ii', 'ई', 'ी'], ['oo', 'ऊ', 'ू'], ['uu', 'ऊ', 'ू'],
    ['ei', 'ए', 'े'], ['ey', 'ए', 'े'],
    ['a', 'अ', ''], ['i', 'इ', 'ि'], ['u', 'उ', 'ु'], ['e', 'ए', 'े'], ['o', 'ओ', 'ो'],
  ];
  const LONG_FINAL = { a: ['आ', 'ा'], i: ['ई', 'ी'], u: ['ऊ', 'ू'] };

  const isRomanVowel = (ch) => /[aeiou]/.test(ch || '');

  function matchToken(list, word, i) {
    for (const entry of list) {
      if (word.startsWith(entry[0], i)) return entry;
    }
    return null;
  }

  function romanWordToDevanagari(word) {
    const w = word.toLowerCase();
    let out = '';
    let prevConsonant = false;
    let i = 0;
    while (i < w.length) {
      const v = matchToken(R_VOWELS, w, i);
      if (v) {
        let [rom, indep, matra] = v;
        const atEnd = i + rom.length === w.length;
        if (atEnd && LONG_FINAL[rom] && (rom !== 'a' || prevConsonant)) {
          [indep, matra] = LONG_FINAL[rom];
        }
        out += prevConsonant ? matra : indep;
        prevConsonant = false;
        i += rom.length;
        continue;
      }
      const c = matchToken(R_CONSONANTS, w, i);
      if (c) {
        const [rom, dev] = c;
        const next = w[i + rom.length];
        const atEnd = i + rom.length === w.length;
        if (rom === 'n' && !prevConsonant && out) {
          // Nasal "n" before a consonant: हिंदी, अंदर
          if (next && !isRomanVowel(next) && !/[nyhvwr]/.test(next)) {
            out += ANUSVARA;
            i += 1;
            continue;
          }
          // Word-final nasal: मैं, हैं, में, नहीं, यहीं
          const before = w.slice(0, i);
          if (atEnd && /(ai|ei|e|hi|hee|oo|uu)$/.test(before)) {
            if (/hi$/.test(before) && out.endsWith('ि')) out = out.slice(0, -1) + 'ी';
            out += /(oo|uu)$/.test(before) ? CHANDRABINDU : ANUSVARA;
            i += 1;
            continue;
          }
        }
        if (prevConsonant) out += VIRAMA;
        out += dev;
        prevConsonant = true;
        i += rom.length;
        continue;
      }
      out += w[i];
      prevConsonant = false;
      i += 1;
    }
    return out;
  }

  function romanToDevanagari(text, lookup) {
    return String(text).replace(/[A-Za-z]+/g, (word) => {
      if (typeof lookup === 'function') {
        const known = lookup(word);
        if (known) return known;
      }
      return romanWordToDevanagari(word);
    });
  }

  // ---------- Devanagari -> Roman ----------

  const D_CONSONANTS = {
    'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'n',
    'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'n',
    'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
    'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
    'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
    'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v', 'श': 'sh',
    'ष': 'sh', 'स': 's', 'ह': 'h', 'ळ': 'l',
  };
  const NUKTA_FORMS = {
    'क': 'q', 'ख': 'kh', 'ग': 'gh', 'ज': 'z', 'ड': 'd', 'ढ': 'dh', 'फ': 'f', 'य': 'y',
  };
  const PRECOMPOSED_NUKTA = {
    '\u0958': 'क', '\u0959': 'ख', '\u095A': 'ग', '\u095B': 'ज',
    '\u095C': 'ड', '\u095D': 'ढ', '\u095E': 'फ', '\u095F': 'य',
  };
  const D_VOWELS = {
    'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo', 'ऋ': 'ri',
    'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'ऑ': 'o', 'ऍ': 'e',
  };
  const D_MATRAS = {
    'ा': 'aa', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo', 'ृ': 'ri',
    'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ॉ': 'o', 'ॅ': 'e',
  };
  const D_DIGITS = '०१२३४५६७८९';

  function parseAksharas(word) {
    const chars = Array.from(word.replace(/[\u0958-\u095F]/g, (c) => PRECOMPOSED_NUKTA[c] + NUKTA));
    const ak = [];
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (D_CONSONANTS[ch]) {
        let cons = D_CONSONANTS[ch];
        if (chars[i + 1] === NUKTA) {
          cons = NUKTA_FORMS[ch] || cons;
          i++;
        }
        ak.push({ cons, vowel: 'a', inherent: true, nasal: '' });
      } else if (D_VOWELS[ch]) {
        ak.push({ cons: '', vowel: D_VOWELS[ch], inherent: false, nasal: '' });
      } else if (D_MATRAS[ch] && ak.length) {
        const last = ak[ak.length - 1];
        last.vowel = D_MATRAS[ch];
        last.inherent = false;
      } else if (ch === VIRAMA && ak.length) {
        const last = ak[ak.length - 1];
        last.vowel = '';
        last.inherent = false;
      } else if ((ch === ANUSVARA || ch === CHANDRABINDU) && ak.length) {
        ak[ak.length - 1].nasal = 'n';
      } else if (ch === 'ः' && ak.length) {
        ak[ak.length - 1].nasal += 'h';
      } else if (ch === NUKTA) {
        // stray nukta, ignore
      } else {
        ak.push({ raw: ch });
      }
    }
    return ak;
  }

  function devanagariWordToRoman(word) {
    const ak = parseAksharas(word);
    const n = ak.length;
    // Word-final schwa deletion (keep for single-letter words like न).
    if (n > 1 && ak[n - 1].inherent && !ak[n - 1].nasal) ak[n - 1].vowel = '';
    // Medial schwa deletion, right to left: V C(a) C V  ->  V C C V
    for (let i = n - 2; i >= 1; i--) {
      const cur = ak[i], prev = ak[i - 1], next = ak[i + 1];
      if (!cur.inherent || cur.nasal || cur.raw) continue;
      if (prev.raw || !prev.vowel) continue;
      if (next.raw || !next.cons || !next.vowel || i + 1 === n - 1 && next.inherent && !next.nasal) continue;
      cur.vowel = '';
    }
    let out = '';
    ak.forEach((a, idx) => {
      if (a.raw !== undefined) {
        const d = D_DIGITS.indexOf(a.raw);
        out += d >= 0 ? String(d) : a.raw === '।' || a.raw === '॥' ? '.' : a.raw;
        return;
      }
      let vowel = a.vowel;
      const isLast = idx === n - 1;
      if (isLast && vowel === 'aa' && a.cons) vowel = 'a';
      if (isLast && vowel === 'ee' && a.cons) vowel = 'i';
      out += a.cons + vowel + a.nasal;
    });
    return out;
  }

  function devanagariToRoman(text) {
    return String(text)
      .replace(/[\u0900-\u097F]+/g, (word) => devanagariWordToRoman(word))
      .replace(/[।॥]/g, '.');
  }

  // ---------- Detection ----------

  function detectScript(text) {
    const dev = (String(text).match(/[\u0900-\u097F]/g) || []).length;
    const lat = (String(text).match(/[A-Za-z]/g) || []).length;
    if (!dev && !lat) return 'unknown';
    if (dev && lat) return 'mixed';
    return dev ? 'devanagari' : 'roman';
  }

  return {
    romanToDevanagari,
    romanWordToDevanagari,
    devanagariToRoman,
    devanagariWordToRoman,
    detectScript,
  };
});
