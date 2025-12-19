# Service Account Setup

## ✅ Service Account File Setup Complete

Your `serviceAccount.json` file has been placed in the `backend` folder.

## Important Security Notes

1. **Never commit this file to Git** - It's already in `.gitignore`
2. **Keep it secure** - This file has full admin access to your Firebase project
3. **Don't share it publicly** - If exposed, regenerate it immediately in Firebase Console

## How It Works

The backend will automatically use the `serviceAccount.json` file if it exists in the backend folder. This is the easiest setup method.

## Alternative: Environment Variables

If you prefer to use environment variables instead (for deployment), you can:

1. Delete or rename `serviceAccount.json`
2. Set up your `.env` file with:
   ```
   FIREBASE_PROJECT_ID=food-costing-calculator-62329
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@food-costing-calculator-62329.iam.gserviceaccount.com
   ```

## Testing

To test if everything works:

```bash
cd backend
npm run dev
```

The server should start without errors. If you see Firebase connection errors, check:
- The `serviceAccount.json` file is in the `backend` folder
- Firestore Database is enabled in Firebase Console
- Your Firebase project is active

