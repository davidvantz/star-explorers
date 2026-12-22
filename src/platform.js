// True inside the iPhone/Android app (Capacitor injects window.Capacitor), false on the website.
// The first app version keeps progress on the device only: no Google sign-in (Google blocks web sign-in
// inside apps, and Apple then also requires Sign in with Apple), no "Full version" demand test and no counters.
const APP = typeof window !== 'undefined' && !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
export { APP };
