# Firebase Setup Instructions

## Prerequisites
1. A Firebase project with Authentication and Firestore enabled
2. A service account key file from Firebase Console

## Steps to Configure Firebase:

### 1. Create a Firebase Project
- Go to [Firebase Console](https://console.firebase.google.com/)
- Create a new project or select an existing one
- Enable Authentication and Firestore Database

### 2. Generate Service Account Key
- In Firebase Console, go to Project Settings > Service Accounts
- Click "Generate new private key"
- Download the JSON file and save it as `service-account-key.json` in the backend directory

### 3. Configure Environment Variables
- Copy `.env.example` to `.env`
- Update the following variables:
  ```
  FIREBASE_SERVICE_ACCOUNT_PATH=service-account-key.json
  FIREBASE_DATABASE_URL=https://your-project-id-default-rtdb.firebaseio.com/
  ```

### 4. Security Rules (Optional)
For Firestore, you may want to set up security rules for user data access.

## Important Notes:
- Never commit the service account key file to version control
- The service account key provides admin access to your Firebase project
- Make sure to add `service-account-key.json` to your `.gitignore` file