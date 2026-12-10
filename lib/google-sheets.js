import { google } from "googleapis";

const DEFAULT_SPREADSHEET_ID = "18pq8SyaTE60xrTux1_m930eP1TxsBDFb-OYYrJ73kmE";
const DEFAULT_SHEET_TAB = "submissions";

/**
 * Appends a project submission row (`Team name`, `Figma Link`, `Github Link`)
 * to the configured Google Spreadsheet without inheriting header background fills.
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

  const row = [
    String(record.team || ""),
    String(record.figma || ""),
    String(record.github || ""),
  ];

  const appendRes = await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `'${tabName}'!A1:C1`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [row],
    },
  });

  const updatedRange = appendRes.data.updates?.updatedRange || "";
  const rowMatch = updatedRange.match(/![A-Z]+(\d+)/);
  if (rowMatch) {
    const rowIndex = Number(rowMatch[1]) - 1;
    const meta = await sheets.spreadsheets.get({
      spreadsheetId,
      fields: "sheets.properties(sheetId,title)",
    });
    const targetSheet = meta.data.sheets?.find(
      (s) => s.properties?.title === tabName
    );
    const sheetId = targetSheet?.properties?.sheetId ?? 0;

    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            repeatCell: {
              range: {
                sheetId,
                startRowIndex: rowIndex,
                endRowIndex: rowIndex + 1,
                startColumnIndex: 0,
                endColumnIndex: 3,
              },
              cell: {
                userEnteredFormat: {},
              },
              fields:
                "userEnteredFormat.backgroundColor,userEnteredFormat.backgroundColorStyle",
            },
          },
        ],
      },
    });
  }

  return { skipped: false, tab: tabName };
}
