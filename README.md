# HEER & AYUSHMAN Badminton Tournament 2026

Vue 3 + Vue CLI one-page tournament website starter.

## Included
- Responsive landing page in the navy / black / gold visual theme.
- Tournament date: 19–20 December 2026.
- Categories and Singles / Doubles formats carried forward from the previous poster.
- Registration form with player, event and payment details.
- Payment screenshot upload to Google Drive through Google Apps Script.
- Registration rows saved to Google Sheets (which can be downloaded as Microsoft Excel).
- WhatsApp contact button for +91 82087 62130.
- Tournament FAQ chatbot with quick questions.

## 1. Run locally
Install Node.js, then in this folder run:

```bash
npm install
npm run serve
```

For a production build:

```bash
npm run build
```

The deployable website is generated in `dist/`.

## 2. Add the original poster artwork
The previous poster is included as `public/images/reference-poster.webp` for reference. The hero uses two crops of the original illustrated player portraits (`player-left.jpg` and `player-right.jpg`) so the old poster's August date and entry fees are not repeated. The portraits themselves are preserved from the supplied artwork; the new event wording is rendered as live website text.

## 3. Connect registrations to Google Sheets and Drive
1. Create a Google Sheet for the tournament.
2. Copy its ID from the sheet URL and paste it into `SHEET_ID` in `google-apps-script/Code.gs`.
3. Create a Google Drive folder for payment screenshots. Copy its folder ID and paste it into `DRIVE_FOLDER_ID`.
4. In the Google Sheet, open **Extensions → Apps Script**.
5. Paste the complete contents of `google-apps-script/Code.gs` and save.
6. In Apps Script, choose **Deploy → New deployment → Web app**.
7. Set **Execute as: Me** and access to **Anyone**. Deploy and authorise the requested permissions.
8. Copy the Web App URL and paste it into `googleAppsScriptUrl` in `src/config.js`.

The script stores registration details in a `Registrations` tab and payment screenshots in the Drive folder. The screenshot URL is saved in the sheet. Keep the Drive folder and Sheet accessible only to the organisers; do not publish their links.

## 4. Add payment details
In `src/config.js`, set:
- `upiId` to the official tournament UPI ID.
- `qrImage` to the path of the QR image, for example `images/payment-qr.png`.
- `fees.singles` and `fees.doubles` to the confirmed amounts.

Copy the official QR image into `public/images/payment-qr.png`. Do not accept payments until the official QR and fees have been verified.

## 5. Update venue and tournament details
In `src/config.js`, update `venue`, `fees`, and any changed categories. The venue is intentionally shown as “Venue details will be announced shortly” until confirmed.

## Important payment note
A screenshot is only proof submitted by the player; it is not proof that the money has reached the organiser. Verify the UTR/reference against the actual bank/UPI transaction before confirming a registration. The current form labels the entry as pending verification in the sheet.

## Before launch
- Replace the old full-poster hero artwork with the separate original photos to avoid showing the August date/fees embedded in the poster.
- Add the official payment QR and confirmed fees.
- Add the final venue and contact details.
- Deploy the Apps Script and add its URL to `src/config.js`.
- Test one registration end-to-end and check the sheet row and Drive screenshot before sharing the site.


## Latest website updates
- Compact single-page layout: full hero, categories, registration/payment, and contact.
- Uses the uploaded Google Pay QR image at `public/images/payment-qr.webp`.
- UPI ID: `dipu.gaikwad@oksbi`; displayed WhatsApp number: `8208762130`.
- Sample entry fees are currently set to ₹600 singles and ₹900 doubles. Confirm these before publishing.
- Venue currently says `FKC Sports Arena, Pune (please confirm)`; confirm before publishing.
- The Google Apps Script Web App URL is still blank in `src/config.js`. Registration submissions will not be stored until the organiser deploys the provided Apps Script and adds its URL.
- The QR image is the payment destination supplied by the organiser; test with a small amount and verify the payee name before announcing it.

## Updated tournament venue and organizer details

- Venue: In front of Golden Winds Society, near DY Patil College, Lohegaon, Pune, Maharashtra 411047
- Dates: 19–20 December 2026
- Timings: 10:00 AM to 6:00 PM on both days
- Tournament organizer: Gurucharan Singh — 8237225640
- Coordinator: Dipali — 8208762130
- Directions: https://www.google.com/maps/search/?api=1&query=In%20front%20of%20Golden%20Winds%20Society%2C%20near%20DY%20Patil%20College%2C%20Lohegaon%2C%20Pune%2C%20Maharashtra%20411047

The website contact section and chatbot use these details. Existing registration, payment, QR, and Google Sheets integration settings are retained.

## 6. Install as a mobile app (PWA)
The project includes a Progressive Web App manifest, app icons, and a service worker.

1. Install dependencies with `npm ci` (or `npm install`).
2. Run `npm run build` to verify the production build.
3. Commit and push the changes to the `main` branch.
4. GitHub Actions builds the Vue app and deploys the `dist/` folder to GitHub Pages.
5. After the deployment finishes, open `https://dipuguru.github.io/Badminton_Dec_2026/` in Chrome on Android and choose **Install app** or **Add to Home screen** from the browser menu.
6. On iPhone, open the same URL in Safari, tap **Share**, then **Add to Home Screen**.

The PWA uses the existing Vue application and registration backend. The service worker caches the app shell and same-origin static files for repeat visits/offline viewing; submitting a registration still requires an internet connection.

If you change the service worker's caching behavior in the future, increment `CACHE_NAME` in `public/service-worker.js` so installed copies receive the new cache version.
