/**
 * Google Apps Script backend for Akash Portfolio Contact Form
 *
 * Spreadsheet: "Akash Portfolio — Contact Messages"
 * Worksheet:   "Messages"
 * Columns:     Submission ID | Timestamp (IST) | Name | Email | Subject | Message | Status
 *
 * Required Script Properties (Project Settings -> Script Properties):
 *   - GOOGLE_SCRIPT_SECRET : Must match GOOGLE_SCRIPT_SECRET in Next.js (.env.local / Vercel)
 *   - SPREADSHEET_ID       : Populated automatically when you run initializePortfolioContactSheet()
 *   - ENABLE_EMAIL_NOTIFICATIONS : Optional ("true" by default; set "false" to disable email alerts)
 */

var SPREADSHEET_NAME = "Akash Portfolio — Contact Messages";
var WORKSHEET_NAME = "Messages";
var NOTIFICATION_EMAIL = "akashsamanta2569@gmail.com";
var HEADERS = [
  "Submission ID",
  "Timestamp (IST)",
  "Name",
  "Email",
  "Subject",
  "Message",
  "Status",
];

/**
 * Run this function ONCE from the Apps Script editor after pasting the script.
 * It creates (or locates) the spreadsheet and initializes the "Messages" worksheet and headers.
 */
function initializePortfolioContactSheet() {
  var sheet = getOrInitMessagesSheet_();
  var spreadsheet = sheet.getParent();

  Logger.log("Spreadsheet ready: " + spreadsheet.getName());
  Logger.log("Spreadsheet ID: " + spreadsheet.getId());
  Logger.log("Spreadsheet URL: " + spreadsheet.getUrl());

  return {
    spreadsheetId: spreadsheet.getId(),
    spreadsheetUrl: spreadsheet.getUrl(),
    worksheetName: sheet.getName(),
  };
}

function doGet() {
  return jsonResponse_({
    ok: true,
    service: "akash-portfolio-contact",
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  var lockAcquired = false;

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: "Empty request body." });
    }

    var payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse_({ ok: false, error: "Invalid JSON payload." });
    }

    var expectedSecret =
      PropertiesService.getScriptProperties().getProperty("GOOGLE_SCRIPT_SECRET") || "";
    var providedSecret = typeof payload.secret === "string" ? payload.secret : "";

    if (!expectedSecret || !timingSafeEqual_(providedSecret, expectedSecret)) {
      return jsonResponse_({ ok: false, error: "Unauthorized request." });
    }

    var name = cleanText_(payload.name, 100);
    var email = cleanText_(payload.email, 254);
    var subject = cleanText_(payload.subject, 150) || "General Inquiry";
    var message = cleanText_(payload.message, 2000);

    if (!name || !email || !message) {
      return jsonResponse_({ ok: false, error: "Missing required fields." });
    }

    var submissionId =
      cleanText_(payload.submissionId, 64) ||
      "MSG-" + Utilities.getUuid().slice(0, 8).toUpperCase();
    var timestampIst =
      cleanText_(payload.timestampIst, 48) ||
      Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss 'IST'");
    var status = "Unread";

    // Prevent duplicate writes on retried identical submission IDs
    var cache = CacheService.getScriptCache();
    var cacheKey = "sub_" + submissionId;

    lock.waitLock(15000);
    lockAcquired = true;

    if (cache.get(cacheKey)) {
      lock.releaseLock();
      lockAcquired = false;
      return jsonResponse_({
        ok: true,
        saved: true,
        duplicate: true,
        notified: false,
        submissionId: submissionId,
      });
    }

    var sheet = getOrInitMessagesSheet_();
    sheet.appendRow([
      escapeFormula_(submissionId),
      escapeFormula_(timestampIst),
      escapeFormula_(name),
      escapeFormula_(email),
      escapeFormula_(subject),
      escapeFormula_(message),
      status,
    ]);
    SpreadsheetApp.flush();

    cache.put(cacheKey, "1", 600);
    lock.releaseLock();
    lockAcquired = false;

    // Optional email notification: failure here must never fail or duplicate the saved row
    var notified = sendEmailNotificationIfEnabled_({
      submissionId: submissionId,
      timestampIst: timestampIst,
      name: name,
      email: email,
      subject: subject,
      message: message,
    });

    return jsonResponse_({
      ok: true,
      saved: true,
      notified: notified,
      submissionId: submissionId,
    });
  } catch (err) {
    Logger.log("doPost error: " + err);
    return jsonResponse_({
      ok: false,
      error: "Failed to save contact submission.",
    });
  } finally {
    if (lockAcquired) {
      try {
        lock.releaseLock();
      } catch (releaseErr) {
        Logger.log("Lock release error: " + releaseErr);
      }
    }
  }
}

function getOrInitMessagesSheet_() {
  var props = PropertiesService.getScriptProperties();
  var spreadsheet = null;
  var savedId = props.getProperty("SPREADSHEET_ID");

  if (savedId) {
    try {
      spreadsheet = SpreadsheetApp.openById(savedId);
    } catch (err) {
      spreadsheet = null;
    }
  }

  if (!spreadsheet) {
    spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  }

  if (!spreadsheet) {
    var existingFiles = DriveApp.getFilesByName(SPREADSHEET_NAME);
    if (existingFiles.hasNext()) {
      spreadsheet = SpreadsheetApp.open(existingFiles.next());
    } else {
      spreadsheet = SpreadsheetApp.create(SPREADSHEET_NAME);
    }
  }

  if (spreadsheet.getName() !== SPREADSHEET_NAME) {
    spreadsheet.rename(SPREADSHEET_NAME);
  }

  props.setProperty("SPREADSHEET_ID", spreadsheet.getId());

  var sheet = spreadsheet.getSheetByName(WORKSHEET_NAME);
  if (!sheet) {
    var allSheets = spreadsheet.getSheets();
    if (
      allSheets.length === 1 &&
      allSheets[0].getLastRow() === 0 &&
      allSheets[0].getName() === "Sheet1"
    ) {
      sheet = allSheets[0];
      sheet.setName(WORKSHEET_NAME);
    } else {
      sheet = spreadsheet.insertSheet(WORKSHEET_NAME);
    }
  }

  var needsHeaders = sheet.getLastRow() === 0;
  if (!needsHeaders) {
    var currentHeaders = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
    var headerMatches = HEADERS.every(function (h, idx) {
      return currentHeaders[idx] === h;
    });
    if (!headerMatches && String(currentHeaders[0] || "").trim() === "") {
      needsHeaders = true;
    }
  }

  if (needsHeaders) {
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#F3F1FD");
    headerRange.setFontColor("#18181E");
    sheet.setFrozenRows(1);

    sheet.setColumnWidth(1, 160);
    sheet.setColumnWidth(2, 190);
    sheet.setColumnWidth(3, 180);
    sheet.setColumnWidth(4, 230);
    sheet.setColumnWidth(5, 220);
    sheet.setColumnWidth(6, 420);
    sheet.setColumnWidth(7, 110);
  }

  return sheet;
}

function sendEmailNotificationIfEnabled_(data) {
  try {
    var enabled = PropertiesService.getScriptProperties().getProperty(
      "ENABLE_EMAIL_NOTIFICATIONS"
    );
    if (enabled === "false") {
      return false;
    }

    if (MailApp.getRemainingDailyQuota() <= 0) {
      Logger.log("Email quota exhausted; spreadsheet row preserved.");
      return false;
    }

    var emailSubject = "[Portfolio Contact] " + data.subject + " — " + data.name;
    var emailBody = [
      "New contact form submission from your portfolio:",
      "",
      "Submission ID: " + data.submissionId,
      "Timestamp (IST): " + data.timestampIst,
      "Name: " + data.name,
      "Email: " + data.email,
      "Subject: " + data.subject,
      "",
      "Message:",
      data.message,
    ].join("\n");

    MailApp.sendEmail({
      to: NOTIFICATION_EMAIL,
      replyTo: data.email,
      subject: emailSubject,
      body: emailBody,
    });

    return true;
  } catch (mailErr) {
    Logger.log("Notification email failed (row preserved): " + mailErr);
    return false;
  }
}

function cleanText_(value, maxLength) {
  if (typeof value !== "string") return "";
  var cleaned = value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "").trim();
  if (cleaned.length > maxLength) {
    cleaned = cleaned.slice(0, maxLength);
  }
  return cleaned;
}

function escapeFormula_(value) {
  var str = String(value || "");
  if (/^[\s]*[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function timingSafeEqual_(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  var len = Math.max(a.length, b.length);
  var diff = a.length ^ b.length;
  for (var i = 0; i < len; i++) {
    var codeA = i < a.length ? a.charCodeAt(i) : 0;
    var codeB = i < b.length ? b.charCodeAt(i) : 0;
    diff |= codeA ^ codeB;
  }
  return diff === 0;
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
