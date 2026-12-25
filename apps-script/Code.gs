/**
 * Dimensions Group — form backend (Google Apps Script Web App)
 *
 * What it does for every submission from the website:
 *   1. Appends a row to the "Enquiries" tab of the bound Google Sheet
 *      (the tab and its headers are created automatically on first use).
 *   2. Emails the site owner a notification (Reply-To = the person who submitted).
 *   3. Emails the person who submitted an automatic confirmation.
 *
 * Setup: see apps-script/README.md.
 */

// ---------------------------------------------------------------- settings
var SETTINGS = {
  // Who receives the "new submission" notification. Comma-separate for several.
  // Leave empty to use the Google account that deployed the script.
  OWNER_EMAIL: '',
  BRAND_NAME: 'Dimensions Group',
  REPLY_TO: 'info@thedimensionsgroup.com',   // replies to the auto-email go here
  SITE_URL: 'https://thedimensionsgroup.com', // used in the auto-email footer
  SEND_AUTOREPLY: true,
  MAX_FIELD_LENGTH: 4000
};

// Columns of the "Enquiries" tab, in order. Keys match the website's form field names.
// Fields that do not belong to the chosen topic arrive empty.
var TAB = 'Enquiries';
var COLUMNS = [
  ['submittedAt', 'Submitted at'], ['enquiryType', 'Type of enquiry'], ['name', 'Full name'], ['email', 'Email'],
  ['phone', 'Contact number'], ['organisation', 'Organisation / Company'], ['enquiringAs', 'Enquiring as'],
  ['collabArea', 'Area of collaboration'], ['venture', 'Venture(s) of interest'], ['message', 'Message'],
  ['websiteLink', 'Website / Social'], ['consent', 'Consent'], ['pageUrl', 'Page']
];
var COLLABORATION = 'Business & Partnership Enquiry';
var REQUIRED = {
  'General Enquiry': ['name', 'email', 'message'],
  'Venture-Specific Enquiry': ['name', 'email', 'message', 'venture'],
  'Business & Partnership Enquiry': ['name', 'email', 'phone', 'enquiringAs', 'collabArea', 'venture', 'message'],
  'Media & Public Relations': ['name', 'email', 'message']
};

// ---------------------------------------------------------------- entry points
function doPost(e) {
  try {
    var p = (e && e.parameter) || {};

    // Honeypot: bots fill hidden fields. Pretend success, store nothing.
    if (p.website_hp) return json_({ ok: true });

    if (p.formType !== 'Enquiry') return json_({ ok: false, error: 'Unknown form' });
    if (!REQUIRED.hasOwnProperty(p.enquiryType)) return json_({ ok: false, error: 'Unknown type of enquiry' });

    var data = {};
    COLUMNS.forEach(function (col) { data[col[0]] = clean_(p[col[0]]); });
    // Collaboration enquiries can name several ventures; they share the one column
    if (!data.venture) data.venture = clean_(p.ventures);
    data.submittedAt = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss') + ' IST';

    var missing = REQUIRED[data.enquiryType].filter(function (k) { return !data[k]; });
    if (missing.length) return json_({ ok: false, error: 'Missing: ' + missing.join(', ') });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) return json_({ ok: false, error: 'Invalid email' });
    if (data.consent !== 'Yes') return json_({ ok: false, error: 'Consent required' });

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      appendRow_(data);
    } finally {
      lock.releaseLock();
    }

    // Emails are best-effort: a mail quota problem must not lose the stored row.
    try { notifyOwner_(data); } catch (err) { console.error('Owner email failed: ' + err); }
    if (SETTINGS.SEND_AUTOREPLY) {
      try { autoReply_(data); } catch (err) { console.error('Auto-reply failed: ' + err); }
    }

    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Server error' });
  }
}

// Opening the Web App URL in a browser shows this — handy to confirm the deployment is live.
function doGet() {
  return json_({ ok: true, service: SETTINGS.BRAND_NAME + ' forms', status: 'running' });
}

// ---------------------------------------------------------------- sheet
function appendRow_(data) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(TAB);
  var headers = COLUMNS.map(function (c) { return c[1]; });
  if (!sheet) {
    sheet = ss.insertSheet(TAB);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#111114').setFontColor('#F5F2EC');
  }
  var row = COLUMNS.map(function (c) { return safeCell_(data[c[0]]); });
  sheet.appendRow(row);
}

// ---------------------------------------------------------------- email
function notifyOwner_(data) {
  var to = SETTINGS.OWNER_EMAIL || Session.getEffectiveUser().getEmail();
  var detail = data.collabArea || data.venture;
  var subject = 'New enquiry — ' + data.name + ' (' + data.enquiryType + (detail ? ': ' + detail.slice(0, 80) : '') + ')';

  var rows = COLUMNS.map(function (c) {
    return '<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#55545C;font-size:13px;white-space:nowrap;vertical-align:top">' +
      esc_(c[1]) + '</td><td style="padding:8px 12px;border-bottom:1px solid #eee;font-size:14px;white-space:pre-wrap">' +
      esc_(data[c[0]] || '—') + '</td></tr>';
  }).join('');
  var sheetUrl = SpreadsheetApp.getActiveSpreadsheet().getUrl();

  var html = wrap_(
    '<h2 style="font-family:Georgia,serif;font-weight:400;margin:0 0 6px">New enquiry: ' + esc_(data.enquiryType) + '</h2>' +
    '<p style="color:#55545C;margin:0 0 18px">Submitted on the ' + esc_(SETTINGS.BRAND_NAME) + ' website. Reply to this email to respond directly to ' + esc_(data.name) + '.</p>' +
    '<table style="border-collapse:collapse;width:100%">' + rows + '</table>' +
    '<p style="margin:20px 0 0"><a href="' + sheetUrl + '" style="color:#85662F">Open the responses sheet</a></p>'
  );

  MailApp.sendEmail({
    to: to,
    subject: subject,
    htmlBody: html,
    body: COLUMNS.map(function (c) { return c[1] + ': ' + (data[c[0]] || '—'); }).join('\n'),
    replyTo: data.email,
    name: SETTINGS.BRAND_NAME + ' Website'
  });
}

function autoReply_(data) {
  var first = String(data.name).split(' ')[0];
  var collaboration = data.enquiryType === COLLABORATION;
  var what = collaboration
    ? 'your collaboration enquiry (' + data.collabArea + ')'
    : 'your message (' + data.enquiryType + ')';
  var extra = collaboration
    ? '<p>Our team reviews every enquiry to understand the objectives, possibilities and potential alignment. If there is a suitable opportunity, we will be in touch to discuss the scope and possible ways forward.</p>' +
      '<p style="color:#55545C;font-size:13px">Submitting an enquiry does not constitute a formal partnership or commitment. All proposals are subject to review and mutual agreement.</p>'
    : '<p>The relevant team will review your message and get back to you.</p>';

  var html = wrap_(
    '<p>Dear ' + esc_(first) + ',</p>' +
    '<p>Thank you for reaching out to ' + esc_(SETTINGS.BRAND_NAME) + '. We have received ' + esc_(what) + '.</p>' +
    extra +
    '<p style="margin-top:18px;padding:14px 16px;background:#F5F2EC;border-left:2px solid #B08A4E;font-size:14px;white-space:pre-wrap"><strong>Your message</strong><br>' + esc_(data.message) + '</p>' +
    '<p>If you need to add anything, simply reply to this email.</p>' +
    '<p>Warm regards,<br><strong>' + esc_(SETTINGS.BRAND_NAME) + '</strong><br><span style="color:#85662F;font-style:italic">Many Ventures. One Vision.</span></p>'
  );

  MailApp.sendEmail({
    to: data.email,
    subject: 'We have received your enquiry — ' + SETTINGS.BRAND_NAME,
    htmlBody: html,
    body: 'Dear ' + first + ',\n\nThank you for reaching out to ' + SETTINGS.BRAND_NAME + '. We have received ' + what +
      '. Our team will review it and get back to you.\n\nWarm regards,\n' + SETTINGS.BRAND_NAME,
    replyTo: SETTINGS.REPLY_TO,
    name: SETTINGS.BRAND_NAME
  });
}

function wrap_(inner) {
  return '<div style="background:#F5F2EC;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;color:#16161A;line-height:1.6">' +
    '<div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e6e1d8;border-radius:12px;padding:28px">' +
    '<div style="font-family:Georgia,serif;font-size:20px;margin-bottom:18px;padding-bottom:14px;border-bottom:1px solid #eee">' + esc_(SETTINGS.BRAND_NAME) + '</div>' +
    inner +
    '</div><p style="text-align:center;color:#8a8780;font-size:12px;margin:14px 0 0">' + esc_(SETTINGS.BRAND_NAME) + ' · Bangalore · ' +
    '<a href="' + SETTINGS.SITE_URL + '" style="color:#8a8780">' + esc_(SETTINGS.SITE_URL.replace(/^https?:\/\//, '')) + '</a></p></div>';
}

// ---------------------------------------------------------------- helpers
function clean_(v) {
  if (v === undefined || v === null) return '';
  return String(v).replace(/\u0000/g, '').trim().slice(0, SETTINGS.MAX_FIELD_LENGTH);
}
// Stop spreadsheet formula injection (values starting with = + - @)
function safeCell_(v) {
  v = v || '';
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function esc_(s) {
  return String(s === undefined || s === null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the editor (Run ▸ testSetup) to grant permissions and see a sample row + emails.
function testSetup() {
  doPost({ parameter: {
    formType: 'Enquiry', name: 'Test Person', email: Session.getEffectiveUser().getEmail(),
    phone: '+91 90000 00000', enquiryType: 'General Enquiry', venture: '', message: 'Test message from testSetup().',
    consent: 'Yes', pageUrl: 'testSetup'
  } });
}
