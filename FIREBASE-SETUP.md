# Firebase Setup Guide

## Why Firebase?
Firebase provides a real-time database so users can add messages to the AR experience and see each other's messages instantly.

## Setup Steps (5 minutes)

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter project name: `ar-text-billboard` (or whatever you want)
4. Click Continue
5. Disable Google Analytics (not needed) or leave it on
6. Click "Create project"
7. Wait for setup to complete, then click "Continue"

### 2. Create Web App
1. In your Firebase project, click the **Web icon** `</>`
2. App nickname: `ar-text-billboard-web`
3. Do NOT check "Firebase Hosting" (we're using Vercel)
4. Click "Register app"
5. **Copy the firebaseConfig object** - you'll need this!

It looks like this:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456:web:abcdef"
};
```

6. Click "Continue to console"

### 3. Enable Firestore Database
1. In the left sidebar, click **Firestore Database**
2. Click "Create database"
3. Choose **Start in test mode** (for development)
4. Click Next
5. Choose your region (closest to you)
6. Click Enable

### 4. Add Config to Your Project
1. Open your project folder
2. Copy `config.example.js` to `config.js`:
   ```bash
   cp config.example.js config.js
   ```
3. Open `config.js` in a text editor
4. Replace the placeholder values with your Firebase config from step 2
5. Save the file

### 5. Test It
```bash
npm run dev-node
```
Open http://localhost:8000/test.html and try adding a message!

## Security Rules (After Testing)

Once you're ready for production, update Firestore security rules:

1. In Firebase Console, go to **Firestore Database**
2. Click the **Rules** tab
3. Replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{message} {
      allow read: if true;
      allow write: if request.resource.data.text is string
                    && request.resource.data.text.size() <= 200
                    && request.resource.data.text.size() > 0;
    }
  }
}
```

4. Click "Publish"

This allows anyone to read messages, but limits writes to prevent abuse.

## Vercel Environment Variables (For Production)

To keep your Firebase config secure in production:

1. Go to your Vercel project dashboard
2. Settings → Environment Variables
3. Add each Firebase config value:
   - `FIREBASE_API_KEY`
   - `FIREBASE_AUTH_DOMAIN`
   - etc.

4. Update your code to read from environment variables

## Skip Firebase?

If you don't want to use Firebase right now:

1. The AR experience will still work
2. The message input will show but won't save
3. You can add Firebase later
4. Or use a different backend (Supabase, MongoDB, etc.)

## Cost

Firebase free tier includes:
- 50,000 reads/day
- 20,000 writes/day
- 1 GB storage

This is plenty for testing and small projects!
