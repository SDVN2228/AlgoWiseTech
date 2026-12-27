# AlgoWise Technologies - Website (4 pages + enquiry backend)

## Folder layout (IMPORTANT)
`index.html` must sit at the ROOT of what you deploy, with `api/` next to it:

```
index.html  products.html  services.html  about.html
styles.css  app.js  logo.png  favicon.svg  package.json
api/contact.js        <- the backend that emails enquiries to you
```
If you upload a zip or folder, make sure Vercel's "Root Directory" is the folder that CONTAINS index.html
(not a parent folder with one more folder inside). Wrong root = missing CSS/JS = broken-looking pages.

## Deploy on Vercel
1. Go to https://vercel.com/new and import the folder (or a GitHub repo containing these files).
2. Framework preset: **Other**. Build command: empty. Output directory: empty.
3. Deploy, then do the backend setup below, then press Redeploy.
4. After every update, open the site and hard-refresh (Ctrl+Shift+R, or clear the cache on mobile) to avoid old cached files.

## Backend setup (so the form emails you automatically)
The form posts to `/api/contact`, which sends the enquiry to your email using Resend (free plan is enough to start).
1. Create an account at https://resend.com and add the domain `algowisetech.com` (add the DNS records Resend shows you).
2. Create an API key.
3. In Vercel > Project > Settings > Environment Variables add:
   - `RESEND_API_KEY` = your key
   - `MAIL_TO` = info@algowisetech.com   (make sure this mailbox exists)
   - `MAIL_FROM` = AlgoWise Website <noreply@algowisetech.com>   (only after the domain is verified)
4. Redeploy. Submit a test enquiry on the About us page. It should arrive in your inbox, and the form clears.
Until the domain is verified, Resend only allows its test sender and delivers to your own Resend login email.
If the backend is not set up or fails, the form shows fallback options (Gmail, Outlook, mail app, copy, WhatsApp), so no enquiry is lost.

## Editing
- Prices, plans, add-ons: `app.js` (search `var T={`); industry packs `var IN=`; service cards `var SV=`
- Phone, email, website: `app.js` (search `var CFG=`)
- Country list: `app.js` (search `var CD=`)
- Page text: the matching `.html` file. Colours: top of `styles.css`.
- Services and contact content is also written into the HTML (so it shows instantly and search engines can read it).
  `app.js` refreshes it on load, so edits in `app.js` always win on screen. To update the static copy too,
  ask Claude to regenerate it, or edit the same text in `services.html` / `about.html`.
