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

**Pet care**

In the shop, a child can buy food and toys for any pet they own. Each gives the pet hearts, and hearts make it grow: little, bigger, big, star pet. Every 10 coins is one heart. Rules and prices are in `src/pet.js`.

| Food | Coins | Hearts | | Toy (kept, then free to play with) | Coins | Hearts |
|---|---|---|---|---|---|---|
| Biscuits | 10 | 1 | | Yarn | 30 | 3 |
| Fruit | 20 | 2 | | Duck | 40 | 4 |
| Cake | 40 | 4 | | Cozy bed | 60 | 6 |

Stages open at 5, 15 and 30 hearts (50, 150 and 300 coins in all). Pets never get sad, sick or smaller, time away changes nothing, and a fully grown pet takes no more food, so no coins are wasted.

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
| `src/pet.js` | Pet care: food, toys, growth stages |
| `src/audio.js` | Sound effects and spoken questions |
| `src/fx.js`, `src/art.js` | Animations and the drawn (SVG) art |
| `src/sync.js` | Pure helpers for cloud saves (merge, names, keys) |
| `src/cloud.js` | Google sign-in and Firestore saves (Firebase, loaded only when a parent opens "For grown-ups") |
| `src/main.js` | Start-up |
| `firestore.rules` | Firestore security rules |

## Cloud saves (optional)

A parent opens **For grown-ups**, answers the math question and signs in with Google. Each child gets a profile (nickname + hero) and their progress is saved to Firestore, so it follows them to any device. Without sign-in the game works exactly as before and saves only on the device.

- Firebase project: `star-explorers`. The web config in `src/cloud.js` is public by design; the rules protect the data.
- Data: `families/{uid}` holds the profile list, `families/{uid}/profiles/{id}` holds one child's save. Up to 4 children.
- Two devices: stars, owned items and pet growth are merged (best of both), never lost.
- Setup: Google sign-in on, authorized domain `davidvantz.github.io`, and the contents of `firestore.rules` published under Firestore → Rules.
- Parents can delete the account and all data from the same screen.
- `privacy.html` is the privacy policy (Hebrew and English), linked from "For grown-ups". Update its date when what is stored changes.

## iPhone app

The game also builds as an iPhone app with Capacitor. On a Mac, run `npm run ios:setup` once and then `npm run ios`. See [docs/ios.md](docs/ios.md). The app version keeps progress on the device only, with no sign-in and no counters.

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

## Android app

The Android project is in `android/`. With Android Studio installed, run `npm run android`. See [docs/android.md](docs/android.md). Same app mode as the iPhone app.
