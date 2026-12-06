/**
 * HEER & AYUSHMAN Tournament registration receiver.
 * 1. Create a Google Sheet.
 * 2. Extensions > Apps Script, paste this file.
 * 3. Set SHEET_ID and DRIVE_FOLDER_ID below.
 * 4. Deploy as Web App: Execute as Me; access: Anyone.
 */
const SHEET_ID = "PASTE_GOOGLE_SHEET_ID_HERE";
const DRIVE_FOLDER_ID = "PASTE_GOOGLE_DRIVE_FOLDER_ID_HERE";
const SHEET_NAME = "Registrations";

function doPost(e) {
  try {
    const payload = JSON.parse(e.parameter.payload || "{}");
    const sheet = getSheet_();
    let screenshotUrl = "";

    if (payload.paymentFileBase64 && payload.paymentFileName) {
      const folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
      const bytes = Utilities.base64Decode(payload.paymentFileBase64);
      const safeName = String(payload.paymentFileName).replace(/[^a-zA-Z0-9._-]/g, "_");
      const blob = Utilities.newBlob(bytes, payload.paymentFileType || "application/octet-stream", safeName);
      const file = folder.createFile(blob);
      screenshotUrl = file.getUrl();
    }

    sheet.appendRow([
      new Date(),
      payload.tournament || "",
      payload.tournamentDates || "",
      payload.playerName || "",
      payload.mobile || "",
      payload.email || "",
      payload.dob || "",
      payload.gender || "",
      payload.city || "",
      payload.category || "",
      payload.format || "",
      payload.partnerName || "",
      payload.partnerMobile || "",
      payload.amount || "",
      payload.utr || "",
      screenshotUrl,
      "Pending verification"
    ]);

    return ContentService.createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function getSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Submitted At", "Tournament", "Tournament Dates", "Player Name", "Mobile",
      "Email", "Date of Birth", "Gender", "City", "Category", "Format",
      "Partner Name", "Partner Mobile", "Amount Paid", "UTR / Transaction ID",
      "Payment Screenshot URL", "Payment Status"
    ]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}