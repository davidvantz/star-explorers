# iPhone app (Capacitor)

The app is the same game wrapped with [Capacitor 8](https://capacitorjs.com). The first version keeps progress on the device only: no Google sign-in, no "Full version" screen and no counters (see `src/platform.js`). The app makes no outside requests. The app copy uses the font files in `fonts/` instead of Google Fonts.

## Once, on your Mac

You need macOS with **Xcode 26 or newer** (App Store), **Node 22+**, and your Apple Developer account added in Xcode → Settings → Accounts.

```bash
git pull
npm run ios:setup
```

This installs Capacitor, copies the game into `www/`, creates the `ios/` Xcode project with Swift Package Manager, and makes the app icon and splash screen from `assets/`. Commit the new `ios/` folder and `package-lock.json`.

The app ID is `io.github.davidvantz.starexplorers` (in `capacitor.config.json`). If you'd rather use another one, change it **before** `ios:setup`. It must match the bundle ID you create in App Store Connect.

## Every time the game changes

```bash
npm run ios
```

This copies the latest game into the app and opens Xcode. In Xcode:

1. Select the **App** target → **Signing & Capabilities** → pick your team. Leave "Automatically manage signing" on.
2. **General** → set Minimum Deployments to iOS 15 or newer. Under Supported Destinations keep iPhone and iPad. Under Device Orientation, Portrait is enough.
3. Pick a simulator or your iPhone, then press ▶︎ to try it.
4. To upload: **Product → Archive**, then **Distribute App → App Store Connect**.

**Before the first upload**, add a privacy manifest, because saves use Apple's UserDefaults through `@capacitor/preferences`: right-click the App folder → **New File from Template → App Privacy**, keep the name `PrivacyInfo`, tick the App target, then add **Privacy Accessed API Types** → *User Defaults* → reason **CA92.1**.

Bump the version (General → Version / Build) before each upload.

## App Store Connect

1. **My Apps → +  New App**: iOS, name "Star Explorers" (or Hebrew "חוקרי הכוכבים"), primary language, the bundle ID above, SKU `star-explorers`.
2. **TestFlight**: after the first upload, add yourself (and Lorin) as internal testers and try it on real phones.
3. **App Information**: primary category Education. If you also want the **Kids** category, Apple asks for one age band (5 and under, 6–8 or 9–11). 6–8 fits best. Once the Kids category is chosen, every later update must follow its rules.
4. **App Privacy**: "Data not collected". The app saves only on the device and sends nothing.
5. **Privacy Policy URL**: `https://davidvantz.github.io/star-explorers/privacy.html`
6. **Age rating**: answer "None" to everything. There are no ads, purchases, chat or web links outside the grown-ups area.
7. Screenshots: Apple requires at least one for the medium iPhone (1206×2622) and, if iPad is kept, one for the 13" iPad (2064×2752). Listing texts are in [app-store.md](app-store.md).
8. Review notes: "Grown-ups area is behind a math question (answer: the product shown). No accounts, ads, purchases or data collection."

## Later (v1.1): cloud saves in the app

Google blocks its web sign-in inside apps (`disallowed_useragent`), and Apple guideline 4.8 then also requires Sign in with Apple. Cloud saves in the app need a native sign-in plugin, an iOS OAuth client and Sign in with Apple in Firebase. See DAV-582 in Linear.
