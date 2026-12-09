# Pietre Vive

Static site and Capacitor app for Android and iOS.

## Build the mobile app

Prerequisites: Node.js 22 or newer; Android Studio and its Android SDK for Android builds; macOS with Xcode for iOS builds.

```sh
npm ci
npm run build:web
npx cap add android
npx cap add ios
npm run assets:generate
npx cap sync
```

The site is bundled into `www`, so its reading pages work offline. `www` and `node_modules` are generated and ignored by Git. Keep the generated `android` and `ios` projects in version control after creating them.

After editing site content, run `npm run cap:sync` to rebuild the bundle and update both native projects. Open `android` in Android Studio to create a signed Android App Bundle for Google Play. Open `ios/App/App.xcworkspace` in Xcode on a Mac to configure signing and archive for App Store Connect.

The shared application ID is `it.pietrevive.app`. Confirm that it is available and controlled by the publisher before the first store release; changing it later creates a different app. The privacy policy is published at <https://jnsnmsfs.github.io/pietrevive/privacy.html>. Store submission still requires the publisher's developer accounts, signing credentials, store listing, and truthful privacy/data-safety declarations. Never commit signing keys or passwords.
