/**
 * Art Book Fair Database — receives Submit forms and writes each one as a row.
 * Paste this into Extensions > Apps Script of your Google Sheet, then deploy
 * as a Web app (Execute as: Me, Who has access: Anyone). See LEIA-ME.md.
 */

const SHEET_NAME = 'Submissions';
const NOTIFY = 'hello@lagosta.press'; // leave '' to skip the e-mail alert

const FIELDS = ['created', 'name', 'start', 'end', 'city', 'country', 'map',
                'website', 'social', 'about', 'contact', 'status', 'page'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    data.status = 'new';
    const sheet = getSheet_();
    const row = FIELDS.map(function (k) {
      return String(data[k] == null ? '' : data[k]).slice(0, 2000);
    });
    sheet.appendRow(row);
    if (NOTIFY) {
      MailApp.sendEmail(NOTIFY, 'New fair submitted: ' + (data.name || 'untitled'),
        FIELDS.map(function (k, i) { return k + ': ' + row[i]; }).join('\n'));
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(FIELDS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}
