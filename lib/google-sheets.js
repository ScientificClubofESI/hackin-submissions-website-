import { google } from "googleapis";

const DEFAULT_SPREADSHEET_ID = "18pq8SyaTE60xrTux1_m930eP1TxsBDFb-OYYrJ73kmE";
const DEFAULT_SHEET_TAB = "submissions";

/**
 * Appends a project submission row (`Team name`, `Figma Link`, `Github Link`)
 * to the configured Google Spreadsheet.
 */
export async function appendSubmissionToSheets(record) {
  const spreadsheetId =
    process.env.GOOGLE_SPREADSHEET_ID || DEFAULT_SPREADSHEET_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!spreadsheetId || !clientEmail || !privateKey) {
    return {
      skipped: true,
      reason:
        "Google Sheets credentials (GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY) are not configured.",
    };
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const tabName = process.env.GOOGLE_SHEET_TAB?.trim() || DEFAULT_SHEET_TAB;

  const row = [record.team, record.figma, record.github];

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `'${tabName}'!A:C`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [row],
    },
  });

  return { skipped: false, tab: tabName };
}
