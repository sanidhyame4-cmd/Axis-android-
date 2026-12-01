# Axis — Clarity in motion

Android-ready source for Axis 1.0.0. The app starts with an empty task list and stores tasks and routines on the device.

## Build an Android APK using GitHub Actions

1. Create a GitHub repository (private is recommended).
2. Extract this ZIP. Upload the **contents** of the extracted project folder, including the hidden `.github` directory, to the repository root. Do not upload the ZIP itself.
3. Commit to the `main` branch. The workflow **Build Axis Android APK** starts automatically. Alternatively, open Actions, select the workflow, and click Run workflow.
4. When the build completes, open the workflow run and download the **axis-debug-apk** artifact.
5. Extract the downloaded artifact and install `app-debug.apk` on Android. Android may ask for permission to install an app from your chosen file manager.

## Build locally (optional)

Requirements: Node.js 22, Java 21, Android SDK and Android platform tools.

```sh
npm install
npm run android:setup
cd android
./gradlew assembleDebug
```

On Windows, use `gradlew.bat assembleDebug` instead. The APK is at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Important notes

- Axis uses its own Android package ID, `com.quietunfinished.axis`. It is separate from Daybook.
- This package contains the latest Axis editor with the custom priority, time and category pickers.
- This release is offline/local only. Windows packaging and cross-device synchronization are separate future work.
- Use Settings > Export tasks & routines to back up your local data, especially before updating or uninstalling.
- A debug APK from a fresh GitHub runner may be signed with a different debug key. Android will not install it over an existing app signed with a different key. Before distributing repeated updates, configure a persistent signing key. Never commit signing keys or passwords to GitHub.
- The workflow has been prepared but has not been run on GitHub from this ZIP.
