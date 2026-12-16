# Hindi Meaning 🇮🇳 → 🇬🇧

A simple website that helps people who don't know Hindi understand Hindi phrases and sentences.

Type or paste Hindi **in Devanagari** (`आप कैसे हैं?`) **or spelt out in English letters / Hinglish** (`aap kaise hain?`) and get:

- the **English meaning**
- the text in **Hindi script** (if you typed English letters) and its **pronunciation** (if you typed Devanagari)
- a **word-by-word breakdown** so you can learn what each word means
- 🔊 listen to the English meaning or the Hindi sentence, 🎤 speak Hindi into the mic (supported browsers), 📋 copy
- a searchable list of **common Hindi phrases**, recent history, and shareable links (`?q=...`)

**Live site:** https://balaganesh-git.github.io/hindi-meaning/ (after GitHub Pages is enabled — see [Deploy](#deploy-github-pages))

## How it works

| Mode | What happens |
| --- | --- |
| **Online** (default) | Romanized words are converted to Devanagari with Google Input Tools, then translated with Google Translate. If Google is unreachable, MyMemory is used. Requests go directly from your browser; there is no backend. |
| **Offline** (built-in) | A built-in phrasebook (100+ common phrases) and dictionary (400+ words, many spelling variants such as `nahi / nahin / nhi`) give an exact phrase match or an approximate word-by-word meaning. Used automatically whenever the online services can't be reached. Nothing leaves your device. |

The site is plain HTML/CSS/JavaScript — no build step and no dependencies.

## Run locally

```bash
python3 -m http.server 8000   # or: npm start
# open http://localhost:8000
```

You can also just open `index.html` directly in a browser.

## Deploy (GitHub Pages)

In the repository go to **Settings → Pages**, set **Source** to *Deploy from a branch*, choose **`main`** and **`/ (root)`**, and save. The site will be published at https://balaganesh-git.github.io/hindi-meaning/.

## Tests

```bash
npm test   # Node 18+
```

## Project layout

```
index.html          page markup
css/style.css       styles (light & dark mode)
js/translit.js      Roman ⇄ Devanagari transliteration + script detection
js/dictionary.js    built-in word list and phrasebook
js/translator.js    translation engine (online + offline fallback)
js/app.js           UI logic
tests/              unit tests (node:test)
```

## Contributing words and phrases

Add lines to `WORDS` or `PHRASES` in [`js/dictionary.js`](js/dictionary.js):

```
spelling1,spelling2|देवनागरी|English meaning
```

## License

MIT
