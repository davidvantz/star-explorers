# Android app (Capacitor)

The same game and the same app mode as the [iPhone app](ios.md): progress is saved on the device only, with no Google sign-in, no "Full version" screen and no counters. The app ID is also the same, `io.github.davidvantz.starexplorers`.

Google's rules below were read on 1 January 2027. The links go to the official pages; check them again before you publish.

## Once, on your Mac

1. Install **Node 22 or newer** (you already have it from the iPhone app).
2. Install [Android Studio](https://developer.android.com/studio), version 2025.2.1 or newer. Open it once and accept the standard setup. It brings its own Java.
3. In Android Studio: **Tools → SDK Manager → SDK Platforms**, tick **Android 16 (API 36)**, then **Apply**.

The `android/` project is already in the repo, so there is no setup command.

## Every time the game changes

```bash
git pull
npm run android
```

This copies the latest game into the app and opens Android Studio. The first time, wait for "Gradle sync" at the bottom to finish (several minutes). If it offers to upgrade the Android Gradle Plugin, decline: the versions match Capacitor 8.

**Try it on a phone:**

1. On the phone: **Settings → About phone**, tap **Build number** 7 times. Then **Settings → System → Developer options** and turn on **USB debugging**. (Samsung: Build number is under About phone → Software information.)
2. Connect the phone by cable and accept the message on its screen.
3. In Android Studio choose the phone in the top bar and press ▶︎.

## Check on a real phone

A computer cannot prove these. Please go through them once on a phone, and if possible on an older one and a tablet too.

- [ ] **Spoken Hebrew.** In Hebrew, start a stage. The question is read aloud, and 🔊 reads it again. If it is silent: phone **Settings → search "Text-to-speech"** → preferred engine **Speech Services by Google** → ⚙ → **Install voice data** → Hebrew. Then close and reopen the game. Tell Claude if the phone had no Hebrew voice from the start, because parents would hit the same thing.
- [ ] **Spoken English.** Same check after switching the language.
- [ ] **Sounds.** Right, wrong and win sounds play, the volume buttons change them, and 🔇 stops everything.
- [ ] **Leaving mid-question.** Press Home while a question is being read. The voice stops. Come back: the stage is still there.
- [ ] **Back button or swipe.** In a stage it goes to the world, then the map, then home. On home it leaves the app. On the privacy page (Grown-ups → Full privacy policy) it returns to the game.
- [ ] **Saving.** Finish a stage, buy something, and straight away swipe the app out of the recent apps. Reopen: the stars, coins and item are there. Then restart the phone and check again.
- [ ] **No internet.** In airplane mode the game opens and plays as usual.
- [ ] **Edges.** Nothing is hidden under the clock, camera hole or bottom bar, in Hebrew and in English.
- [ ] **Large text.** With the phone's font size at its largest, the answers still fit.
- [ ] **Icon and splash.** The star and rocket aren't cut off, and opening the app shows the star on blue with no white flash.

## Make the file for Google Play

1. In `android/app/build.gradle`, raise `versionCode` by 1 for every upload (1, 2, 3…). `versionName` is what people see.
2. Android Studio: **Build → Generate Signed App Bundle / APK → Android App Bundle → Next**.
3. The first time, press **Create new…** and save the key **outside this folder**, for example in `~/Documents/star-explorers-upload.jks`. Keep the file and both passwords in your password manager. The repo is public, so the key must never be committed (`.jks` and `.keystore` files are ignored by git).
4. Choose **release → Create**. The file is `android/app/release/app-release.aab`.

This is the *upload key*. Google keeps the real signing key, and [can reset the upload key](https://support.google.com/googleplay/android-developer/answer/9842756?hl=en) if you lose it.

## Google Play Console

### 1. Create the app

[Play Console](https://play.google.com/console) → **Create app**: name "Star Explorers", package name `io.github.davidvantz.starexplorers`, default language, **Game**, **Free**, contact email, accept the declarations.

The package name [can never be changed or reused](https://support.google.com/googleplay/android-developer/answer/9859152?hl=en). Google normally [registers it to your account by itself](https://developer.android.com/developer-verification/guides/google-play-console); look for a notice on the Play Console home page.

### 2. Internal test (today, no waiting)

**Test and release → Testing → Internal testing**: upload the `.aab`, create an email list with yourself (and Lorin), save, and open the link on the phone. Up to 100 testers, and [it works before the rest of the setup is done](https://support.google.com/googleplay/android-developer/answer/9845334?hl=en).

### 3. The 12 testers rule

This applies if your account is **personal** and was **created after 13 November 2023**. You then need a closed test with [at least 12 testers who stay opted in for 14 days in a row](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) before Google lets you publish. If Production is greyed out on the Dashboard, the rule applies to you.

1. Finish the App content forms and the store listing below first.
2. **Test and release → Testing → Closed testing → Manage track → Testers**: add the emails. Invite 15 or more, because someone who leaves before 14 days doesn't count.
3. Every tester needs a Google account, opens your opt-in link, joins and installs. Testers are the adults; children play on a parent's phone.
4. Ask them to really play, and write down what they say and what you changed. Google asks about this.
5. After 14 days: **Dashboard → Apply for production**. Google usually answers within 7 days.

### 4. App content (Monitor and improve → Policy and programs → App content)

| Form | Answer |
|---|---|
| Privacy policy | `https://davidvantz.github.io/star-explorers/privacy.html` |
| Ads | No ads (change this if ads are added later) |
| App access | Everything is available without special access. Note for the reviewer: "The grown-ups area opens with a multiplication question." |
| Content rating | Fill in the questionnaire as a game: no violence, no chat, no purchases, no sharing |
| Target audience | **Ages 5 and under** and **Ages 6–8** only |
| Data safety | No data collected, no data shared |
| Advertising ID | Not used |

Merge the privacy page change that came with this guide before you submit: the page used to name only iPhone and iPad.

### 5. What choosing children means

Choosing these ages puts the app under Google's [Families policy](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en). Where the app stands:

- **Identifiers and location:** a children's app may not send the advertising ID or device IDs or ask for location. The app does none of this. Its only permission is internet access, which the web view needs to open its own pages.
- **Outside code:** only code approved for children's apps is allowed. The app contains only Capacitor and its storage plugin. Sign-in is off in the app, and a future sign-in must stay with parents.
- **Not just a website:** the app may not merely show a website. The whole game is inside the app and works offline.
- **Ads later:** only ad networks on Google's *Families Self-Certified* list, no personalised ads, and no full-screen ad on launch. Don't write "no ads" in the listing if you plan to add them.
- **Ages 5 and under:** Google [advises against](https://support.google.com/googleplay/android-developer/answer/9867159?hl=en) penalties, fine finger movements and short-term memory tasks for this group. Memory Castle is a memory game, so a reviewer may question it. Wrong answers never take away coins. If Google objects, choosing only Ages 6–8 is the fallback, and the listing must then not say "ages 4 to 8".

Review of this section can take 7 days or longer.

### 6. Store listing

Texts can come from [app-store.md](app-store.md), without the "no ads" lines. Google's limits: name 30, short description 80, full description 4,000 characters.

[Pictures needed](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en):

- Icon: 512×512 PNG, made from `assets/icon-only.png`.
- Feature graphic: 1024×500, JPEG or PNG without transparency. **Not made yet.**
- 2 to 8 phone screenshots. The iPhone screenshots fit Google's size limits.
- Tablet screenshots, if you want the app shown well on tablets: at least 4, in 9:16. The iPad ones are 3:4, so they don't fit. **Not made yet.**

## What is different from the iPhone app

- **Voice:** Android's web view has no built-in speech, so a small plugin in the Android project (`AndroidGamePlugin.java`, used by `src/android.js`) speaks with the phone's own voice.
- **Back button:** does the same as the on-screen button.
- **Saves:** Android can lose the web view's last saves if the app is swiped away, so on launch the newer of the two saved copies is used.
- **Google's automatic backup is off,** because the privacy page says progress stays on the device. A new phone, or removing the app, means starting over until cloud saves come.
- **Versions:** the app targets Android 16 (API 36), which Google has [required for new apps since 31 August 2026](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en). It runs on Android 7 and newer.
