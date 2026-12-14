# QuantumTheology · S-GUOT 2.0

Static site, no build step. Open `index.html` through any local server:

```
python -m http.server 5173
```

Live at https://quantumtheology.github.io/quantum/

## What's inside

- **50 hardened axioms** with strength labels, best objection, answer and cost of escape (`data/axioms.js`, `data/axioms-2.js`)
- **Why Atheism Fails (Part 5):** six debts, each with its strength, the best atheist reply, and why that reply falls short (`index.html`, `#atheism`)
- **29 admissions from the other side**, with quotes and paraphrases marked (`data/concessions.js`)
- **Six gates + 24 worldviews**, the ranked Islam section and the hardening log (`data/worldviews.js`)
- **Sourced timeline** with certainty labels and a gap calculator (`data/timeline.js`)
- **296 debate answers** in seven files (`data/qa-1.js` to `data/qa-7.js`), including Hard Questions for doubters and believers, each with fallacy, quick answer and full breakdown
- **Training Arena** with 10 activities, XP, streaks and badges (`js/arena.js`, `data/arena.js`)
- **Bible reader:** KJV and WEB built in (public domain). ESV and NIV load through their official free APIs with your own key, or open on Bible Gateway (`js/bible.js`)

## Standalone pages (search engines, sharing, handouts)

`node tools/build.js` turns the data files into readable, printable pages:

- `topics/` hub, the 50 axioms, Why Atheism Fails, Admitted, the timeline and the glossary
- `q/<slug>.html`, one page per Q&A (320), so each question can show up in Google on its own
- `religions/<id>.html`, one page per religion, including Islam
- `sources.html`, the bibliography (`data/sources.js`)
- `sitemap.xml`, `sw.js` (offline mode) and `data/pages.js` (links from cards to their pages)

**Run it after every content change**, then commit the generated files with the data. Pages print cleanly as handouts (🖨 button or Ctrl+P).

## Offline mode

`sw.js` saves the archive on first visit so it works with no signal, including Bible chapters already read. It's generated from `tools/sw.template.js`; edit the template, not `sw.js`.

## Card tools

Every argument card has 🎬 TikTok script (hook, point, proof, closer, about how many seconds), 📄 Page & handout, and ⚑ Report a mistake (opens a prefilled GitHub issue). The ☆, Copy and Share buttons make a 1080×1920 story image.

## Page speed

The page is long, so big lists load in batches: axioms 10 at a time, Q&A 20, timeline 15, glossary 30, each with "Show more" and "Show all". Search and filters always look through everything, and links to a specific card (like `#q-250`) open it directly. Jumps to far sections are instant instead of a slow smooth scroll.

Extra features (Gospel of John reading plan, Islam ranking at a glance, random objection, speech practice timer) live in `js/extras.js`.

## Editing content

Everything is data. Add a Q&A with one line in the right `data/qa-*.js` file:

```js
q("sci", "The objection", "Fallacy name", "Quick answer (1-2 sentences)", "Full breakdown with refs", "search keywords", axiomNumber);
```

Categories: `sci god mor bib con jes isl rel chu hard`. Hard Questions are kept out of the fallacy games.

When you correct or soften a claim, add a line to `Q.fixes` in `data/worldviews.js`. It shows up in the public hardening log.

After editing, bump `?v=14` to the next number in `index.html` so browsers fetch the new files.

## Security

- A **Content Security Policy** in `index.html` only allows scripts from this site and network calls to the three Bible APIs. If you add a new outside service, add its domain to `connect-src`, or it will be blocked.
- **No third-party scripts.** The TikTok embed was removed because any outside script can read everything the page stores, including saved Bible API keys. The Clips section links to TikTok instead.
- **Fonts are self-hosted** in `fonts/` (SIL Open Font License), so visitors aren't sent to Google.
- Don't add inline `<script>` blocks. The policy blocks them. Put code in a `.js` file.
- Keep two-factor login on the GitHub account. Whoever controls the account controls the site.

## Bible reader keys

- ESV: free key at https://api.esv.org/ (personal use)
- NIV: free key at https://scripture.api.bible/ (NIV needs approval from Biblica through that service)

Keys are stored only in your browser's local storage and sent only to those two services.

## Site files

`img/` has the share image (`og-image.jpg`, 1200×630) and icons. `404.html` is the not-found page, and `sitemap.xml` can be submitted in Google Search Console.

## Automatic checks

Every push to `main` runs `.github/workflows/check.yml` on GitHub. It rebuilds the standalone pages and fails if they're out of date, then runs `node tools/check.js`, which checks that every script parses, every data file loads, and every link and anchor points somewhere real. Run the same check locally before pushing:

```
node tools/build.js
node tools/check.js
```

## New in this version

- **Part 9 · Steelman** (`data/steelman.js`): the ten strongest objections at full strength, with honest answers and what stays hard.
- **Part 10 · Famous debates** (`data/debates.js`): study notes on six well-known debates.
- **Debate Prep Sheet** (`data/prep.js`): one printable page per opponent; prints only the sheet.
- **30-day TikTok plan** (`data/calendar.js`): day-by-day hooks that open full scripts.
- **Explain it simply** (`data/simple.js`): a plain-language version of every axiom.
- **Listen** on every card, using the device's built-in voice.

## Speed, themes and the app

- **One script, one stylesheet.** `index.html` loads `js/site.js` and `site.css`, which `tools/build.js` builds from the source files listed in `tools/bundle.json` (in order). Edit the sources, then run the build. This cut phone load time by about two-thirds in testing.
- **Off-screen sections aren't drawn** until you scroll near them (`content-visibility`), and jumps settle exactly onto their target.
- **Light theme and text size** live in the **Aa** button. The light theme is generated from the dark styles by `tools/theme.js`, with hand-tuned overrides in `style-light.css`. Settings apply in `js/boot.js` before the page draws, so there's no flash.
- **Install as an app** is in the same panel (Chrome/Edge/Android show a button; iPhone shows the Share → Add to Home Screen steps).
