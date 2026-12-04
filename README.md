# Theo Bampoe Market app

Your marketplace as an app that installs on Android, iPhone, iPad, Windows, Mac and Chromebook, and works
offline. You are the only person who can change it: the code lives in your GitHub account, and the app's
owner powers need your secret owner key.

## 1. Put the code in your GitHub (once, about 5 minutes)

1. Create a free account at github.com if you don't have one.
2. In Claude: **Settings → Connectors → GitHub → Connect**. This is what lets Claude edit the app for you.
3. On GitHub, create a new **public** repository named `theo-bampoe-market` (leave it empty).
4. In Claude, say: *"Push my market app to theo-bampoe-market."*
   (Without Claude: on the repository page choose **Add file → Upload files** and drop in everything from this folder.)

## 2. Put the app online (once, 2 minutes)

1. On the repository page: **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
3. After about a minute your app is live at `https://YOUR-USERNAME.github.io/theo-bampoe-market/`.
4. To use your own domain later: **Settings → Pages → Custom domain**, then follow GitHub's DNS steps.

## 3. Set up your owner backend (once, about 5 minutes)

This is what sends every customer's order to you and lets you publish changes from your phone.
It runs free in your own Google account.

1. Go to **script.google.com → New project**. Name it *Theo Bampoe Market backend*.
2. Delete what's there and paste everything from `backend/Code.gs`. Press **Save**.
3. At the top, choose the function **setup** and press **Run**. Allow the permissions Google asks for
   (it needs your Sheets, Drive and email to store orders and email you about them).
4. Open **Execution log**. Copy the line that starts with **OWNER KEY**. Keep it somewhere private,
   like a password manager. Anyone with this key can manage your store.
5. **Deploy → New deployment → Select type: Web app**. Set **Execute as: Me** and **Who has access: Anyone**.
   Press **Deploy** and copy the **Web app URL**.
6. Give Claude the Web app URL (*"My backend URL is …"*) so it's built into the app for every visitor.
   Never give anyone the owner key, including in a chat.
7. In the app: lock icon → PIN `1234` → **Publish & app** → paste the owner key → **Connect this device**.
   Then change the PIN in **Settings**.

A Google Sheet called *Theo Bampoe Market Inbox* now collects every order, mock-test lead, enquiry and
partner application, and you get an email for each order.

## 4. Install it on your devices

- **Android:** open the link in Chrome → menu ⋮ → **Install app**.
- **iPhone / iPad:** open the link in Safari → **Share** → **Add to Home Screen**.
- **Computer:** open the link in Chrome or Edge → the install icon in the address bar.

On each of your own devices, connect it as owner once (step 3.7).

## Changing the app

- **Products, prices, payment details, categories:** change them in the Operator console, then press
  **Publish my changes**. Every visitor gets them the next time they open the app.
- **New features or design changes:** ask Claude in any chat, for example
  *"In my theo-bampoe-market app, add a page for my Watchman app."* Claude follows `CLAUDE.md`, tests the
  change and pushes it. The app updates itself within a few minutes.

## Keeping control

- Only you can push to your GitHub repository. Don't add collaborators unless you mean to.
- If your owner key ever leaks: in Apps Script run **rotateOwnerKey**, then reconnect your devices with the new key.
- The PIN only locks the console screen on a device. Your owner key is what protects the store.
- Don't put paid files (PDFs, videos) in this repository, since it's public. Keep them in Google Drive
  and paste their links into each product's **Delivery link**.
