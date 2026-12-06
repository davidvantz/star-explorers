# Star Explorers

A learning web game for kids aged 4–8, in Hebrew and English. Fun first, with real learning in every stage.

**Play:** https://davidvantz.github.io/star-explorers/

## What's in the game

**7 worlds, 81 stages**

| World | Teaches | Stages | Opens at |
|---|---|---|---|
| Number Jungle | Counting, sums to 100, skip counting, times tables | 11 | Start |
| Letter Ocean | Letters by sound, first/last/missing letter, reading, spelling | 15 | 4 ⭐ |
| Shape Space | Colors, shapes, patterns, sizes, sides | 11 | 9 ⭐ |
| Memory Castle | Card pairs, gem tune, what's missing | 11 | 14 ⭐ |
| Dino Valley | Groups, odd one out, sizes, what goes together | 11 | 22 ⭐ |
| Clock Town | Hours, half hours, quarters, minutes, earlier and later | 11 | 32 ⭐ |
| Nature Island | Flying, swimming, food, homes, legs, predators, eggs | 11 | 44 ⭐ |

- Questions are spoken aloud. The letter stages are listening-based, so the answer is never shown on screen.
- Each stage gives 1–3 stars, depending on mistakes. Stars unlock worlds. Finishing a stage for the first time gives a sticker.

**Coins**

- New players start with 100 welcome coins.
- The first 3 stages of every world are practice: stars and stickers, no coins.
- Harder stages pay more. Coins come only for answers that are right on the first try.
- Replaying a finished stage pays about a third, and star bonuses only for new stars.

**Shop: 167 items in 8 categories**

Heroes, pets, hats, rides, toys, magic effects, room decor (up to 6 items on the home screen) and home backgrounds. Items are Common, Rare, Epic or Legendary; Legendary items also need stars. There is a surprise egg (a random new item) and a daily 40% deal.

**For grown-ups**

Progress is saved in the browser on this device only. There are no accounts and no tracking. Erasing progress needs a math question and a 3-second hold.

## Code

Plain ES modules, no build step and no dependencies. Browsers load `src/main.js` directly.

| File | What it holds |
|---|---|
| `index.html`, `styles.css` | Page and styles |
| `src/data.js` | Worlds, stages, words, shop items, coin values |
| `src/i18n.js` | Hebrew and English text |
| `src/state.js` | Saved progress (`localStorage` key `star-explorers-v1`) |
| `src/questions.js` | Question generators for every stage type |
| `src/ui.js` | Screens and shop logic |
| `src/game.js` | Playing a stage, coins, actions behind every button |
| `src/audio.js` | Sound effects and spoken questions |
| `src/main.js` | Start-up |

## Run locally

ES modules don't load from a plain file, so serve the folder:

```sh
npm start        # python3 -m http.server 8080, then open http://localhost:8080
```

## Test

Node 20 or later, no install needed:

```sh
npm test
```

The tests check every stage type in both languages: one right answer per question, the answer never shown in the question, no repeated questions in a stage, coin rules, saves and shop flows. They run on every push (GitHub Actions).

## Deploy

GitHub Pages deploys `main` from the repository root. There is no build step.
