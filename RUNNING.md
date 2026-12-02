# Running the Music Club Slot Booking System

This guide starts the website locally on Windows PowerShell. You need Node.js 20 or newer and a Firebase project with Firestore enabled.

## First-time setup

1. Open PowerShell in the project directory:

   ```powershell
   cd C:\Users\VICTUS\Desktop\Testing\slot-booking-app
   ```

2. Install the project packages:

   ```powershell
   npm install
   ```

3. Create your local environment file from the template:

   ```powershell
   Copy-Item .env.example .env
   ```

4. Edit `.env` and set:
   - `JWT_SECRET` to a long, random value.
   - `FIREBASE_PROJECT_ID` to your Firebase project ID.
   - `FIREBASE_SERVICE_ACCOUNT_KEY` to the Base64-encoded contents of your Firebase service-account JSON key.
   - `FIREBASE_STORAGE_BUCKET` to the bucket shown in Firebase Console → Storage → Files (for example, `your-project-id.firebasestorage.app`). Enable Firebase Storage in that console if it has not already been enabled.

   To encode the key in PowerShell:

   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes('C:\path\to\service-account.json'))
   ```

   Keep `.env` private; it contains credentials and is intentionally excluded from Git.

## Start the development website

From the project directory, run:

```powershell
npm run dev
```

When Next.js reports that it is ready, open:

- Public website: http://localhost:3000
- Admin login: http://localhost:3000/admin/login

Leave the PowerShell window open while using the site. Press `Ctrl+C` in that window to stop the server.

## Useful checks

Run these before sharing or deploying changes:

```powershell
npm run lint
npm run build
```

The production server can be tested after a successful build with:

```powershell
npm run start
```

It also uses port 3000 by default. Stop the development server first, or choose a different port:

```powershell
npm run dev -- --port 3001
```

## Common issues

- **Port 3000 is occupied:** stop the other local server or use `--port 3001` as shown above.
- **Firebase errors:** confirm the project ID and Base64 service-account key in `.env`; restart the dev server after changing environment variables.
- **`npm` is not recognized:** install a supported Node.js version, then reopen PowerShell.
