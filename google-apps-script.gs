/**
 * Unseen Kashi – review storage (Google Apps Script)
 *
 * SETUP (about 5 minutes, free, needs only your Google account):
 *
 * 1. Create a new Google Sheet at https://sheets.new
 *    Name it, for example, "Unseen Kashi Reviews".
 *
 * 2. In the Sheet, click Extensions > Apps Script.
 *    Delete everything in the editor. Paste this whole file. Click Save.
 *
 * 3. Click Deploy > New deployment.
 *    Click the gear icon next to "Select type" and choose "Web app".
 *    Description: Unseen Kashi reviews (anything you like)
 *    Execute as: Me
 *    Who has access: Anyone
 *    Click Deploy. Approve the permissions when Google asks.
 *
 * 4. Copy the Web app URL. It ends with /exec
 *    Example: https://script.google.com/macros/s/AKfycb.../exec
 *
 * 5. Open script.js on your website. Find this line near the top:
 *      const REVIEWS_SHEET_URL = "";
 *    Paste your URL between the quotes:
 *      const REVIEWS_SHEET_URL = "https://script.google.com/macros/s/AKfycb.../exec";
 *    Save and upload the site.
 *
 * DONE. The script makes a "Reviews" sheet with these columns:
 *   Date | Name | Rating | Review
 * Every review posted on the site is added as a new row.
 * The website shows all rows to every visitor (newest first).
 * To remove a review, delete its row in the Sheet.
 *
 * NOTE: After you change this script, click Deploy > Manage deployments >
 * Edit (pencil) > Version: New version > Deploy. The URL stays the same.
 */

const SHEET_NAME = "Reviews";
const HEADERS = ["Date", "Name", "Rating", "Review"];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Read: the website calls this with ?callback=name (JSONP).
function doGet(e) {
  const callback = e && e.parameter && e.parameter.callback ? String(e.parameter.callback) : "";
  const sheet = getSheet_();
  const lastRow = sheet.getLastRow();
  const rows = lastRow > 1 ? sheet.getRange(2, 1, lastRow - 1, 4).getValues() : [];
  const tz = Session.getScriptTimeZone();
  const reviews = [];

  // Newest first. Skip empty or broken rows.
  for (let i = rows.length - 1; i >= 0; i--) {
    const row = rows[i];
    const name = String(row[1] || "").trim();
    const rating = Math.round(Number(row[2]) || 0);
    const text = String(row[3] || "").trim();
    if (!name || !text || rating < 1 || rating > 5) continue;
    let date = row[0];
    if (date instanceof Date) date = Utilities.formatDate(date, tz, "yyyy-MM-dd");
    reviews.push({ name: name, rating: rating, text: text, date: String(date || "").trim() });
  }

  const payload = JSON.stringify({ ok: true, reviews: reviews });
  if (/^[A-Za-z0-9_]+$/.test(callback)) {
    return ContentService.createTextOutput(callback + "(" + payload + ");").setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(payload).setMimeType(ContentService.MimeType.JSON);
}

// Write: the website posts one review as JSON text.
function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const name = String(data.name || "").trim().slice(0, 40);
    const rating = Math.round(Number(data.rating) || 0);
    const text = String(data.text || "").trim().slice(0, 600);
    if (!name || !text || rating < 1 || rating > 5) {
      return json_({ ok: false, error: "Invalid review" });
    }
    const sheet = getSheet_();
    const today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");
    sheet.appendRow([today, name, rating, text]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}
