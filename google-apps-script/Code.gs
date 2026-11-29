/**
 * SmartBuild AI — приём отзывов в Google Таблицу.
 * Вставьте этот код в: Google Таблица → Расширения → Apps Script.
 * Затем: Начать развертывание → Новое развертывание → Веб-приложение,
 * «Выполнять от имени: Я», «Доступ: Все». Скопируйте URL веб-приложения
 * в переменную FEEDBACK_WEBHOOK_URL в Vercel.
 */
var SECRET = 'smartbuild-2026';   // то же значение укажите в Vercel как FEEDBACK_SECRET
var SHEET_NAME = 'Feedback';

var COLUMNS = ['timestamp', 'rating', 'comment', 'lang', 'category', 'region', 'climate',
  'area_m2', 'budget_kzt', 'priorities', 'recommended', 'final_choice', 'mode', 'model'];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    if (SECRET && data.secret !== SECRET) return json_({ ok: false, error: 'bad secret' });
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(COLUMNS);
    sh.appendRow(COLUMNS.map(function (c) { return data[c] !== undefined ? data[c] : ''; }));
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json_({ ok: true, service: 'SmartBuild AI feedback' });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
