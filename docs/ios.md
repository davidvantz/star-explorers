# iPhone app (Capacitor)

The app is the same game wrapped with [Capacitor 8](https://capacitorjs.com). The first version keeps progress on the device only: no Google sign-in, no "Full version" screen and no counters (see `src/platform.js`). The app makes no outside requests. The app copy uses the font files in `fonts/` instead of Google Fonts.

Apple's rules below were checked on 1 January 2027. Links to Apple's pages are at the end.

## Once, on your Mac

You need macOS with **Xcode 26 or newer** (App Store), **Node 22+**, and your Apple Developer account added in Xcode → Settings → Accounts. Uploads from **April 2027** must use the iOS 27 SDK, which means Xcode 27.

```bash
git pull
npm run ios:setup
```

This installs Capacitor, copies the game into `www/`, creates the `ios/` Xcode project with Swift Package Manager, and makes the app icon and splash screen from `assets/`. If you already have an `ios/` folder, skip this step.

The app ID is `io.github.davidvantz.starexplorers` (in `capacitor.config.json`). It can't change after the first upload.

## Every time the game changes

```bash
git pull
npm run ios
```

This copies the latest game into the app and opens Xcode. Pick a simulator or your iPhone at the top, then press ▶︎ to try it.

## Going live on the App Store

### 1. Test

On a real iPhone and an iPad simulator, check that:

- sound and spoken questions work in Hebrew and English
- nothing is hidden behind the notch or home bar
- coins and stars are still there after you fully close and reopen the app

If the iPhone says the developer isn't trusted: Settings → General → VPN & Device Management → your developer name → Trust. Only copies installed from Xcode show this. TestFlight and App Store copies don't.

### 2. Prepare in Xcode (once)

Select the **App** target, then:

1. **Signing & Capabilities:** pick your paid team, not "(Personal Team)". Leave "Automatically manage signing" on.
2. **General:** Version `1.0`, Build `1`. Minimum Deployments iOS 15 or newer. Keep iPhone and iPad under Supported Destinations.
3. **Orientation:** for iPhone, Portrait is enough. For iPad, leave all four directions on, because an iPad app that supports only some of them can be refused at upload.
4. **Privacy manifest:** saves use Apple's UserDefaults through `@capacitor/preferences`, and Apple wants that declared. Right-click the App folder → **New File from Template → App Privacy**, keep the name `PrivacyInfo`, tick the App target. Then add **Privacy Accessed API Types** → *User Defaults* → reason **CA92.1**.
5. **Info:** add `ITSAppUsesNonExemptEncryption` = `NO`. This skips the encryption question on every upload.
6. Commit the `ios/` folder and `package-lock.json`.

### 3. Create the app in App Store Connect

At [appstoreconnect.apple.com](https://appstoreconnect.apple.com):

1. **Business → Agreements:** accept anything waiting. Under **Compliance**, next to "Digital Services Act", choose whether you are a trader. Apple needs an answer before you can submit a new app, even if you don't sell in the EU. If you are a trader, your address, phone and email are shown publicly in the EU.
2. **Apps → + → New App:** iOS, name `Star Explorers`, primary language English (U.S.), bundle ID `io.github.davidvantz.starexplorers`, SKU `star-explorers`. If the bundle ID isn't in the list, run the app once on your iPhone from Xcode, which registers it. If the name is taken, try `Star Explorers: Learn & Play`.
3. Add **Hebrew** as a second language on the version page.

### 4. Upload

1. In Xcode, choose **Any iOS Device** as the target.
2. **Product → Archive**, then **Distribute App → App Store Connect**.
3. Wait for the build to appear in App Store Connect. Raise the Build number before every later upload.

### 5. TestFlight

Add yourself as an internal tester, install TestFlight on your phone, and let children play for a few days. Fix what you find before you submit.

### 6. Fill in the store page

| Field | What to enter |
|---|---|
| Texts | Copy from [app-store.md](app-store.md), in both languages |
| Screenshots | `iphone-medium` (1206×2622) and `ipad-13` (2064×2752) folders, in both languages. `iphone-large` (1320×2868) is optional |
| Category | Education, then Games |
| Age rating | See below |
| App Privacy | "No, we do not collect data from this app" |
| Privacy Policy URL | `https://davidvantz.github.io/star-explorers/privacy.html` |
| Support URL | English: `https://davidvantz.github.io/star-explorers/privacy.html#contact`, Hebrew: the same with `#contact-he`. Apple wants a page with real contact details, and this one shows the email address |
| Copyright | `2027` and your full name |
| Content rights | No third-party content |
| Price | Free |
| App Review contact | Your name, email and phone, with the country code (`+972…`) |
| Sign-in required | No |

**Age rating.** Answer honestly. The game has no violence, mature themes, gambling, chat, web access, user content, shared location or ads, and no parental controls in Apple's sense, so the answers are No or None, and the result should be 4+.

- **Loot boxes:** the surprise egg gives a random item. Apple describes loot boxes as random items "for purchase", and our coins can't be bought, so we answer No and explain the egg in the review notes. If Apple disagrees, the rating becomes 9+. If coins are ever sold for money, this answer must change and the odds must be shown.
- **Age Categories and Override:** choose **Not Applicable**. **Don't choose Made for Kids (the Kids category).** It can't be undone once Apple approves the app, and its rules are the strictest on ads and links.

**Review notes** to paste:

> Star Explorers is a learning game in English and Hebrew. Change the language with the button at the top of the home screen. No account is needed. The "For grown-ups" area is behind a multiplication question (the answer is the product of the two numbers shown). There are no ads, in-app purchases, analytics or data collection, and the game works offline. Coins are earned only by playing and cannot be bought. The "Surprise egg" in the shop costs earned coins only.

### 7. Submit

1. Select your build on the version page.
2. Under release options, choose **Manually release this version**.
3. Click **Add for Review**, then **Submit**.

If Apple rejects it, read the message in App Store Connect. First rejections are common and usually fixable.

### 8. Release

Once it's approved, click **Release This Version**. It can take up to a day to show everywhere.

## Ads later

The first version has no ads. The listing doesn't promise that, so ads can come in a later version.

- **Staying out of the Kids category doesn't allow normal ads.** Apple's guideline 5.1.4 covers any app intended mainly for children. Third-party ads are possible only in limited cases: contextual, not personalized, from a network with published policies for children's apps and people who review each ad.
- **A higher age rating doesn't help either.** The game is made for ages 4 to 8, and children's privacy laws such as COPPA look at who really plays.
- Before adding ads: get legal advice, update `privacy.html`, the text in "For grown-ups", the App Privacy answers, the age rating answer about advertising, and the review notes.
- The plan is a free version with child-safe ads and a paid version without them.

## Later (v1.1): cloud saves in the app

Google blocks its web sign-in inside apps (`disallowed_useragent`), and Apple guideline 4.8 then also requires Sign in with Apple. Cloud saves in the app need a native sign-in plugin, an iOS OAuth client and Sign in with Apple in Firebase. See PRO-17 in Linear.

## From April 2027

- Uploads must be built with the iOS 27 SDK and support iOS 15 or later.
- Apps built with the iOS 27.1 SDK or later also need screenshots for iPhone Duo (1398×2034 outer, 2007×2853 inner). We don't have these yet.

## Apple's pages

[Review guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Submitting](https://developer.apple.com/app-store/submitting/) · [Upcoming requirements](https://developer.apple.com/support/upcoming-requirements/) · [Screenshot sizes](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/) · [Text limits](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/) · [Age rating](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/) · [Age rating definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/) · [App privacy](https://developer.apple.com/app-store/app-privacy-details/) · [EU trader status](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/)
