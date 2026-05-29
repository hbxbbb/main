// 1. Go to https://console.firebase.google.com/
// 2. Create a Firebase project and add a Web App.
// 3. Enable Authentication -> Sign-in method -> Anonymous.
// 4. Create Firestore Database.
// 5. Replace the placeholder values below with your Firebase Web App config.
//
// Keep this file public-safe: Firebase Web App config is not a secret, but
// Firestore security rules must still be configured before sharing widely.
export const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_YOUR_PROJECT_ID",
  storageBucket: "PASTE_YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID",
};

export function isFirebaseConfigured(config = firebaseConfig) {
  return Boolean(
    config &&
      config.apiKey &&
      config.projectId &&
      config.appId &&
      !config.apiKey.startsWith("PASTE_") &&
      !config.projectId.startsWith("PASTE_") &&
      !config.appId.startsWith("PASTE_"),
  );
}
