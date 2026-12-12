# Contact Form Setup Guide (Google Sheets + Google Apps Script)

Your portfolio contact form submits to `POST /api/contact`, which validates, sanitizes, rate-limits, and forwards messages server-side to Google Apps Script. Your spreadsheet stays private.

## 1. Create the Google Apps Script Project

1. Open [script.google.com](https://script.google.com) signed in as your Google account (`akashsamanta2569@gmail.com`).
2. Click **New project** and rename it to `Akash Portfolio Contact Backend`.
3. Delete the default `Code.gs` contents and paste the full contents of [`scripts/google-apps-script.gs`](scripts/google-apps-script.gs).
4. Click **Save** (`Ctrl+S`).

## 2. Add Your Shared Secret in Script Properties

1. Open `.env.local` in your project root and copy the generated value of `GOOGLE_SCRIPT_SECRET`.
2. In the Apps Script editor, open **Project Settings** (gear icon) → **Script Properties** → **Add script property**:
   - **Property**: `GOOGLE_SCRIPT_SECRET`
   - **Value**: paste the exact `GOOGLE_SCRIPT_SECRET` value from `.env.local`
3. *(Optional)* To disable email notifications at any time without editing code, add `ENABLE_EMAIL_NOTIFICATIONS` = `false`.

## 3. Initialize the Google Sheet

1. Return to the **Editor** tab (`<>`).
2. In the function dropdown at the top, select `initializePortfolioContactSheet` and click **Run**.
3. When prompted, click **Review permissions** → choose your Google account → **Advanced** → **Go to Akash Portfolio Contact Backend (unsafe)** → **Allow**.
4. Check the **Execution log** — it will print the link to your private spreadsheet **`Akash Portfolio — Contact Messages`** with worksheet **`Messages`** and headers:
   `Submission ID | Timestamp (IST) | Name | Email | Subject | Message | Status`

## 4. Deploy as a Web App

1. Click **Deploy** → **New deployment**.
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Configure:
   - **Description**: `Portfolio Contact API`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone` *(required so your Next.js server can POST to it; requests without `GOOGLE_SCRIPT_SECRET` are rejected)*
4. Click **Deploy** and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## 5. Configure Local & Vercel Environment Variables

1. Open `.env.local` and set:
   ```env
   GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   GOOGLE_SCRIPT_SECRET=your_generated_secret_already_in_env_local
   ```
2. Restart `npm run dev` (or `npm run build && npm run start`) and test submitting the **Quick Message Dispatch** form.
3. For Vercel production, add both `GOOGLE_SCRIPT_URL` and `GOOGLE_SCRIPT_SECRET` in **Vercel Project → Settings → Environment Variables** (never commit `.env.local` to Git).
