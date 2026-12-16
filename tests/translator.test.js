const test = require('node:test');
const assert = require('node:assert/strict');
const Translit = require('../js/translit.js');
const T = require('../js/translator.js');

test('romanized Hindi converts to Devanagari', () => {
  assert.equal(Translit.romanToDevanagari('aap kaise ho'), 'आप कैसे हो');
  assert.equal(Translit.romanToDevanagari('kya'), 'क्या');
  assert.equal(Translit.romanToDevanagari('accha'), 'अच्छा');
  assert.equal(Translit.romanToDevanagari('hindi'), 'हिंदी');
  assert.equal(Translit.romanToDevanagari('nahin'), 'नहीं');
  assert.equal(Translit.romanToDevanagari('main'), 'मैं');
  assert.equal(Translit.romanToDevanagari('hoon'), 'हूँ');
});

test('Devanagari converts to readable pronunciation with schwa deletion', () => {
  assert.equal(Translit.devanagariToRoman('आप कैसे हैं'), 'aap kaise hain');
  assert.equal(Translit.devanagariToRoman('समझना'), 'samajhna');
  assert.equal(Translit.devanagariToRoman('करना'), 'karna');
  assert.equal(Translit.devanagariToRoman('लड़का'), 'ladka');
  assert.equal(Translit.devanagariToRoman('मुझे भूख लगी है।'), 'mujhe bhookh lagi hai.');
});

test('script detection', () => {
  assert.equal(Translit.detectScript('नमस्ते'), 'devanagari');
  assert.equal(Translit.detectScript('namaste'), 'roman');
  assert.equal(Translit.detectScript('मुझे office जाना है'), 'mixed');
  assert.equal(Translit.detectScript('123'), 'unknown');
});

test('phrasebook matches both scripts and spelling variants', () => {
  for (const input of ['मुझे भूख लगी है', 'mujhe bhookh lagi hai', 'Mujhe bhook lagi hai!', 'mujhe bhuk lagi h']) {
    assert.equal(T.translateOffline(input).translation, 'I am hungry.', input);
  }
  assert.equal(T.translateOffline('main thik hu. tum kaise ho?').translation, 'I am fine. How are you? (familiar)');
});

test('offline gloss reorders simple sentences into English order', () => {
  assert.equal(T.translateOffline('mera ghar bahut bada hai').translation, 'My house is very big');
  assert.equal(T.translateOffline('woh mera dost hai').translation, 'He is my friend');
  assert.equal(T.translateOffline('yeh khana accha nahi hai').translation, 'This food is not good');
  assert.equal(T.translateOffline('kya aap theek hain').translation, 'Are you fine?');
  assert.equal(T.translateOffline('mera naam Rahul hai').translation, 'My name is Rahul.');
});

const fakeFetch = (handler) => async (url) => ({ ok: true, json: async () => handler(new URL(url)) });

test.beforeEach(() => T.clearCache());

test('online: romanized input is transliterated then translated with Google', async () => {
  const seen = [];
  const fetchImpl = fakeFetch((u) => {
    if (u.host === 'inputtools.google.com') {
      const w = u.searchParams.get('text');
      return ['SUCCESS', [[w, [{ mujhe: 'मुझे', office: 'ऑफिस', jana: 'जाना', hai: 'है' }[w]]]]];
    }
    const q = u.searchParams.get('q');
    seen.push(q);
    return [[[q === 'ऑफिस' ? 'office' : 'I have to go to the office', q]]];
  });
  const r = await T.translate('mujhe office jana hai', { fetchImpl });
  assert.equal(r.engine, 'Google Translate');
  assert.equal(r.translation, 'I have to go to the office');
  assert.equal(r.devanagari, 'मुझे ऑफिस जाना है');
  assert.equal(seen[0], 'मुझे ऑफिस जाना है');
  const office = r.words.find((w) => w.word === 'office');
  assert.equal(office.meaning, 'office');
  assert.equal(office.source, 'online');
});

test('online: falls back to MyMemory, then to offline', async () => {
  const myMemoryOnly = fakeFetch((u) => {
    if (u.host === 'api.mymemory.translated.net') return { responseData: { translatedText: 'How are you' } };
    throw new Error('blocked');
  });
  const r1 = await T.translate('आप कैसे हैं', { fetchImpl: myMemoryOnly });
  assert.equal(r1.engine, 'MyMemory');
  assert.equal(r1.translation, 'How are you');

  T.clearCache();
  const r2 = await T.translate('आप कैसे हैं', { fetchImpl: async () => { throw new Error('offline'); } });
  assert.equal(r2.engine, 'Built-in phrasebook');
  assert.equal(r2.translation, 'How are you? (respectful)');
  assert.equal(r2.romanization, 'aap kaise hain');
});

test('empty input is rejected', async () => {
  await assert.rejects(T.translate('   '), /enter some Hindi/);
});
