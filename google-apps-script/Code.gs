/**
 * Deploy this script as a Web app:
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * Replace SPREADSHEET_ID if this script is not bound to the target spreadsheet.
 */
const CONFIG = {
  SPREADSHEET_ID: "",
};

const WISH_HEADERS = ["Tên", "Lời chúc"];
const RSVP_HEADERS = ["STT", "Tên", "Bạn cô dâu - chú rể", "Tình trạng"];

function getSpreadsheet() {
  return CONFIG.SPREADSHEET_ID
    ? SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID)
    : SpreadsheetApp.getActive();
}

function getOrCreateSheet(name, headers) {
  const spreadsheet = getSpreadsheet();
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(name);
  }

  const lastRow = sheet.getLastRow();
  const lastColumn = sheet.getLastColumn();
  if (lastRow === 0) {
    sheet.appendRow(headers);
    return sheet;
  }

  const currentHeaders = sheet
    .getRange(1, 1, 1, lastColumn)
    .getDisplayValues()[0]
    .map((header) => String(header).trim());
  const headersMatch =
    lastColumn === headers.length &&
    headers.every((header, index) => currentHeaders[index] === header);
  if (headersMatch) return sheet;

  // Migrate old English headers and discard extra columns to match the requested layout.
  const existingRows = lastRow > 1
    ? sheet.getRange(2, 1, lastRow - 1, lastColumn).getValues()
    : [];
  const findColumn = (aliases) =>
    currentHeaders.findIndex((header) =>
      aliases.some((alias) => header.toLowerCase() === alias.toLowerCase())
    );

  let migratedRows;
  if (name === "Wishes") {
    const nameIndex = findColumn(["Tên", "Name"]);
    const textIndex = findColumn(["Lời chúc", "Text", "Message"]);
    if (existingRows.length && (nameIndex < 0 || textIndex < 0)) {
      throw new Error("Không tìm thấy cột tên/lời chúc để chuyển đổi sheet Wishes.");
    }

    migratedRows = existingRows
      .filter((row) => textIndex >= 0 && String(row[textIndex] || "").trim())
      .map((row) => [
        String(row[nameIndex] || "Khách mời").trim() || "Khách mời",
        String(row[textIndex] || "").trim(),
      ]);
  } else if (name === "RSVP") {
    const nameIndex = findColumn(["Tên", "Name"]);
    const sideIndex = findColumn(["Bạn cô dâu - chú rể", "Side"]);
    const attendanceIndex = findColumn(["Tình trạng", "Attendance"]);
    if (
      existingRows.length &&
      (nameIndex < 0 || sideIndex < 0 || attendanceIndex < 0)
    ) {
      throw new Error("Không tìm thấy cột tên/bên tham dự/tình trạng để chuyển đổi sheet RSVP.");
    }

    migratedRows = existingRows
      .filter((row) => nameIndex >= 0 && String(row[nameIndex] || "").trim())
      .map((row, index) => [
        index + 1,
        String(row[nameIndex] || "").trim(),
        String(row[sideIndex] || "").trim(),
        normalizeAttendance(row[attendanceIndex]),
      ]);
  } else {
    throw new Error(`Không thể chuyển đổi sheet không hỗ trợ: ${name}`);
  }

  sheet.getRange(1, 1, lastRow, lastColumn).clearContent();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  if (migratedRows.length) {
    sheet.getRange(2, 1, migratedRows.length, headers.length).setValues(migratedRows);
  }

  return sheet;
}

function normalizeAttendance(value) {
  const status = String(value || "").trim().toLowerCase();
  if (["no", "không", "không tham dự", "khong tham du"].includes(status)) {
    return "Không tham dự";
  }
  if (["yes", "có", "có tham dự", "co tham du"].includes(status)) {
    return "Có tham dự";
  }
  return String(value || "").trim();
}

function json(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function parseRequestBody(request) {
  try {
    return JSON.parse(request.postData && request.postData.contents
      ? request.postData.contents
      : "{}");
  } catch (_) {
    return {};
  }
}

function doGet(request) {
  if (!request.parameter || request.parameter.type !== "wish") {
    return json({ ok: false, error: "Missing wish request" });
  }

  getOrCreateSheet("RSVP", RSVP_HEADERS);
  const sheet = getOrCreateSheet("Wishes", WISH_HEADERS);
  const values = sheet.getDataRange().getDisplayValues();
  if (values.length <= 1) {
    return json({ ok: true, blessings: [] });
  }

  const headers = values.shift();
  const nameIndex = headers.indexOf("Tên");
  const textIndex = headers.indexOf("Lời chúc");

  const blessings = values
    .map((row) => ({
      name: String(row[nameIndex] || "Khách mời").trim() || "Khách mời",
      text: String(row[textIndex] || "").trim(),
    }))
    .filter((item) => item.text)
    .reverse();

  return json({ ok: true, blessings });
}

function doPost(request) {
  const data = parseRequestBody(request);

  if (data.type === "wish") {
    const name = String(data.name || "Khách mời").trim() || "Khách mời";
    const text = String(data.text || data.message || "").trim();
    if (!text) {
      return json({ ok: false, error: "Wish text is required" });
    }

    const sheet = getOrCreateSheet("Wishes", WISH_HEADERS);
    sheet.appendRow([
      name,
      text,
    ]);

    return json({ ok: true });
  }

  if (data.type && data.type !== "rsvp") {
    return json({ ok: false, error: "Unsupported submission type" });
  }

  const sheet = getOrCreateSheet("RSVP", RSVP_HEADERS);
  sheet.appendRow([
    sheet.getLastRow(),
    data.name || "",
    data.side || "",
    normalizeAttendance(data.attendance),
  ]);

  return json({ ok: true });
}
