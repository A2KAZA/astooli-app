// Runtime configuration for the web/PWA build.
// Read by index.html (Google Maps) and by firebase-messaging-sw.js (web push in the background).
// Fill these from your Google Cloud / Firebase consoles before `flutter build web`
// (or edit the copy in build/web/ after building). Leaving a value empty disables that feature.
self.APP_CONFIG = {
  // Google Cloud console -> APIs & Services -> Credentials (enable "Maps JavaScript API").
  // Restrict it to your PWA domain (HTTP referrer restriction).
  googleMapsApiKey: "",

  // Firebase console -> Project settings -> Your apps -> Web app -> SDK setup and configuration.
  // Must be the same project/values as the --dart-define FIREBASE_* values used for the build.
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: "",
    databaseURL: ""
  }
};
