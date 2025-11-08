# Database Setup Guide for Login and Register

This guide will help you set up Firebase database for the login and register functionality.

## Prerequisites
- A Google account
- Basic knowledge of web development

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard:
   - Enter a project name
   - Enable/disable Google Analytics (optional)
   - Click "Create project"

## Step 2: Enable Authentication

1. In your Firebase project, go to **Authentication** in the left sidebar
2. Click **Get started**
3. Go to the **Sign-in method** tab
4. Enable **Email/Password** authentication:
   - Click on "Email/Password"
   - Toggle "Enable" to ON
   - Click "Save"

## Step 3: Set Up Firestore Database

1. In your Firebase project, go to **Firestore Database** in the left sidebar
2. Click **Create database**
3. Choose **Start in test mode** (for development)
   - Note: In production, you'll need to set up security rules
4. Select a location for your database (choose the closest to your users)
5. Click **Enable**

## Step 4: Get Firebase Configuration

1. In your Firebase project, click the gear icon ⚙️ next to "Project Overview"
2. Select **Project settings**
3. Scroll down to **Your apps** section
4. Click the web icon `</>` to add a web app
5. Register your app:
   - Enter an app nickname (e.g., "River Conservation App")
   - You don't need to set up Firebase Hosting for now
   - Click **Register app**
6. Copy the `firebaseConfig` object that appears

## Step 5: Update Your Files

### Update login.html and register.html

Replace the Firebase configuration in both files:

1. Open `login.html` and find this section (around line 517-524):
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

2. Replace the placeholder values with your actual Firebase config values

3. Do the same for `register.html` (around line 719-726)

## Step 6: Set Up Firestore Security Rules (Important!)

1. Go to **Firestore Database** > **Rules** tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      // Users can read their own data
      allow read: if request.auth != null && request.auth.uid == userId;
      // Users can only create their own document
      allow create: if request.auth != null && request.auth.uid == userId;
      // Users can only update their own document
      allow update: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

**Note:** For testing, you can use test mode, but update these rules before going to production!

## Step 7: Test Your Setup

1. Open `register.html` in your browser
2. Fill out the registration form
3. Submit the form
4. Check Firebase Console:
   - **Authentication** > **Users** - You should see the new user
   - **Firestore Database** > **Data** - You should see a `users` collection with the user data

5. Open `login.html` and try logging in with the credentials you just created

## Database Structure

The user data is stored in Firestore with this structure:

```
users (collection)
  └── {userId} (document)
      ├── uid: string
      ├── fullName: string
      ├── username: string
      ├── email: string
      ├── gender: string
      ├── dateOfBirth: string
      ├── createdAt: string (ISO timestamp)
      └── lastLogin: string (ISO timestamp) or null
```

## Features Implemented

### Registration (`register.html`)
- ✅ Email/Password authentication
- ✅ Username uniqueness check
- ✅ User data storage in Firestore
- ✅ Password validation (minimum 6 characters)
- ✅ Password confirmation matching
- ✅ Error handling with user-friendly messages
- ✅ Success message and redirect to login

### Login (`login.html`)
- ✅ Login with email or username
- ✅ Password authentication
- ✅ Last login timestamp update
- ✅ User session storage
- ✅ Error handling with specific error messages
- ✅ Success message and redirect to home page

## Troubleshooting

### Common Issues

1. **"Firebase: Error (auth/invalid-api-key)"**
   - Check that you've correctly copied your Firebase config
   - Make sure there are no extra spaces or quotes

2. **"Permission denied" error**
   - Check your Firestore security rules
   - Make sure Authentication is enabled

3. **"Username already exists" even for new users**
   - Check Firestore for existing users
   - Make sure the username query is working correctly

4. **Login not working**
   - Verify the user exists in Authentication
   - Check browser console for error messages
   - Verify Firestore rules allow reads

## Next Steps

1. **Production Security Rules**: Update Firestore rules for production use
2. **Email Verification**: Add email verification functionality
3. **Password Reset**: Implement password reset feature
4. **User Profile**: Create a user profile page
5. **Session Management**: Add logout functionality

## Support

If you encounter any issues:
1. Check the browser console for error messages
2. Verify all Firebase services are enabled
3. Check Firebase Console for any service errors
4. Review the Firebase documentation: https://firebase.google.com/docs

