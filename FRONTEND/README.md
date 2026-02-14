# ChronicleMap – India's Living Legacy

ChronicleMap is a heritage documentation app with an interactive Leaflet map, Firebase backend, authentication, upload system, timeline filter, historian verification panel, and collections feature.

## Features

- **Leaflet Map** – Interactive map of India with heritage site markers
- **Firebase Integration** – Firestore (data) + Firebase Storage (images)
- **Authentication** – Email/password sign-in via Firebase Auth
- **Upload System** – Contributors can add new sites with image upload
- **Timeline Filter** – Filter entries by era (Ancient, Medieval, Colonial) or custom year range
- **Historian Verification Panel** – Admin panel to approve/reject submissions
- **Collections** – Signed-in users can save sites to personal collections

## Firebase Setup

1. Create a project at [Firebase Console](https://console.firebase.google.com)

2. **Authentication**: Enable Email/Password sign-in method

3. **Firestore Database**: Create database (start in test mode for development)

4. **Storage**: Create a Storage bucket

5. **Web App**: Add a web app, copy the config, and paste into `firebase-config.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

6. **Firestore Rules** (for development):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /entries/{entryId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /users/{userId}/collections/{docId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

7. **Storage Rules**:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /images/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## File Structure

- `index.html` – Main map view with sidebar, timeline filter, upload form
- `detail.html` – Site detail page with map
- `auth.html` – Sign in / Sign up
- `admin.html` – Historian verification panel
- `landing.html` – Landing page
- `style.css` – Styles
- `script.js` – Main app logic (Firebase, Leaflet, filters, collections)
- `firebase-config.js` – Your Firebase config

## Running Locally

Serve the folder over HTTP (e.g. with Live Server, `npx serve`, or `python -m http.server`). Do not open HTML files directly as `file://` — Firebase and some APIs require HTTPS or localhost.
