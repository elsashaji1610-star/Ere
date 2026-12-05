# Shelf – build the APK

## Easiest: GitHub builds it for you (no installs)
1. Create a free GitHub account and a new empty repository.
2. Upload every file in this folder (keep the `.github` folder).
3. Open the repo's **Actions** tab → **Build APK** → wait ~5 minutes.
4. Open the finished run, download **Shelf-apk**, unzip, and copy `app-debug.apk` to your phone.
5. Open it and allow "Install unknown apps" when Android asks.

## On a computer with Node 20, Java 17 and Android Studio
npm install
npm run libs
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
APK: android/app/build/outputs/apk/debug/app-debug.apk
