/**
 * Theo Bampoe Market — owner backend (Google Apps Script)
 *
 * What it does
 *  - Anyone (customers) can SEND: orders, free-mock leads, enquiries and partner applications.
 *    They land in a Google Sheet in your Drive and you get an email for each new order.
 *  - Anyone can READ the published catalog (products, categories, public settings).
 *  - Only a request carrying your OWNER KEY can publish a new catalog, read the inbox
 *    or change a status. The key lives in this script's properties, never in the app's code.
 *
 * One-time setup (about 5 minutes) — see README.md, "Owner backend":
 *  1. script.google.com → New project → paste this file → Save.
 *  2. Run the function `setup` once and allow the permissions it asks for.
 *     It creates the "Theo Bampoe Market Inbox" sheet and prints your OWNER KEY in the log.
 *  3. Deploy → New deployment → type "Web app" → Execute as: Me → Who has access: Anyone → Deploy.
 *  4. Copy the Web app URL into the app: Operator console → Settings → Owner backend URL.
 *  5. On each of your devices: Operator console → Connect this device → paste the OWNER KEY.
 *
 * After changing this file: Deploy → Manage deployments → Edit → Version: New version → Deploy
 * (the URL stays the same).
 */

const KINDS = { order: 'Orders', mock_lead: 'Leads', enquiry: 'Enquiries', partner_application: 'Partners' };
const MAX_RECORD_CHARS = 20000;
const MAX_CATALOG_CHARS = 5000000;

function setup() {
  const props = PropertiesService.getScriptProperties();
  let key = props.getProperty('OWNER_KEY');
  if (!key) {
    key = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 16);
    props.setProperty('OWNER_KEY', key);
  }
  let ssId = props.getProperty('SHEET_ID');
  if (!ssId) {
    const ss = SpreadsheetApp.create('Theo Bampoe Market Inbox');
    ssId = ss.getId();
    props.setProperty('SHEET_ID', ssId);
  }
  const ss = SpreadsheetApp.openById(ssId);
  Object.values(KINDS).forEach(name => {
    const sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sh.getLastRow() === 0) sh.appendRow(['Ref', 'Date', 'Name', 'Contact', 'Summary', 'Status', 'Record (JSON)']);
  });
  const first = ss.getSheets()[0];
  if (first.getName() === 'Sheet1' && first.getLastRow() === 0) ss.deleteSheet(first);
  if (!props.getProperty('NOTIFY_EMAIL')) props.setProperty('NOTIFY_EMAIL', Session.getEffectiveUser().getEmail());
  Logger.log('OWNER KEY (keep it secret, paste it into the app on your devices): ' + key);
  Logger.log('Inbox sheet: ' + ss.getUrl());
}

/** Run this if your key ever leaks. Then reconnect your devices with the new key. */
function rotateOwnerKey() {
  const key = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 16);
  PropertiesService.getScriptProperties().setProperty('OWNER_KEY', key);
  Logger.log('NEW OWNER KEY: ' + key);
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'catalog';
  if (action === 'catalog') return json_({ ok: true, catalog: readCatalog_() });
  if (action === 'ping') return json_({ ok: true, app: 'Theo Bampoe Market backend' });
  return json_({ ok: false, error: 'Unknown action' });
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'Bad request' }); }
  const action = body.action;

  if (action === 'submit') return submit_(body);

  // Everything below needs the owner key.
  if (!isOwner_(body.key)) return json_({ ok: false, error: 'Owner key is missing or wrong' });
  if (action === 'verify') return json_({ ok: true });
  if (action === 'publishCatalog') return publishCatalog_(body.catalog);
  if (action === 'inbox') return json_({ ok: true, inbox: readInbox_() });
  if (action === 'setStatus') return setStatus_(body.kind, body.ref, body.status);
  return json_({ ok: false, error: 'Unknown action' });
}

/* ---------- public intake ---------- */
function submit_(body) {
  const sheetName = KINDS[body.kind];
  if (!sheetName) return json_({ ok: false, error: 'Unknown kind' });
  if (body.website) return json_({ ok: true }); // honeypot filled by a bot: pretend success, store nothing
  const rec = body.record || {};
  const raw = JSON.stringify(rec);
  if (raw.length > MAX_RECORD_CHARS) return json_({ ok: false, error: 'Too large' });
  const ref = String(rec.ref || '').slice(0, 40);
  if (!/^[A-Z]{3,4}-[A-Z0-9]{4,12}$/.test(ref)) return json_({ ok: false, error: 'Bad reference' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet_(sheetName);
    if (findRow_(sh, ref)) return json_({ ok: true, duplicate: true });
    const name = clean_(rec.biz || rec.name);
    const contact = clean_([rec.phone, rec.email].filter(String).join(' · '));
    const summary = summary_(body.kind, rec);
    const status = clean_(rec.status || 'New');
    sh.appendRow([ref, new Date(rec.date || Date.now()), name, contact, summary, status, raw]);
  } finally { lock.releaseLock(); }

  if (body.kind === 'order') notify_('New order ' + ref, summary_(body.kind, rec) + '\n\nOpen your Operator console → Orders to confirm payment.');
  if (body.kind === 'partner_application') notify_('New partner application ' + ref, summary_(body.kind, rec));
  return json_({ ok: true });
}

function summary_(kind, r) {
  if (kind === 'order') return clean_((r.items || []).map(i => i.title).join(', ') + ' — total ' + r.total + ' — paid via ' + (r.method || '') + ' (' + (r.tx || '') + ')');
  if (kind === 'mock_lead') return clean_('Step 1 mock ' + r.pct + '% · weakest: ' + (r.weak || '-') + ' · preparing for ' + (r.step || ''));
  if (kind === 'enquiry') return clean_((r.kindLabel || '') + ': ' + (r.msg || ''));
  if (kind === 'partner_application') return clean_((r.tier || '') + ' plan · ' + (r.products || ''));
  return '';
}

/* ---------- owner actions ---------- */
function publishCatalog_(catalog) {
  if (!catalog || !Array.isArray(catalog.products) || !Array.isArray(catalog.categories)) return json_({ ok: false, error: 'Catalog is incomplete' });
  const props = PropertiesService.getScriptProperties();
  const version = Number(props.getProperty('CATALOG_VERSION') || 0) + 1;
  catalog.version = version;
  catalog.updated = new Date().toISOString();
  const text = JSON.stringify(catalog);
  if (text.length > MAX_CATALOG_CHARS) return json_({ ok: false, error: 'Catalog is too large' });
  const fileId = props.getProperty('CATALOG_FILE_ID');
  if (fileId) DriveApp.getFileById(fileId).setContent(text);
  else props.setProperty('CATALOG_FILE_ID', DriveApp.createFile('theo-bampoe-market-catalog.json', text, 'application/json').getId());
  props.setProperty('CATALOG_VERSION', String(version));
  CacheService.getScriptCache().remove('catalog');
  return json_({ ok: true, version: version, updated: catalog.updated });
}

function readCatalog_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('catalog');
  if (hit) return JSON.parse(hit);
  const fileId = PropertiesService.getScriptProperties().getProperty('CATALOG_FILE_ID');
  if (!fileId) return null;
  const text = DriveApp.getFileById(fileId).getBlob().getDataAsString();
  if (text.length < 95000) cache.put('catalog', text, 300);
  return JSON.parse(text);
}

function readInbox_() {
  const out = {};
  Object.entries(KINDS).forEach(([kind, name]) => {
    const sh = sheet_(name);
    const n = sh.getLastRow();
    out[kind] = n < 2 ? [] : sh.getRange(2, 1, n - 1, 7).getValues().map(row => {
      let rec = {};
      try { rec = JSON.parse(row[6]); } catch (err) {}
      rec.ref = row[0]; rec.status = row[5];
      return rec;
    });
  });
  return out;
}

function setStatus_(kind, ref, status) {
  const sheetName = KINDS[kind];
  if (!sheetName) return json_({ ok: false, error: 'Unknown kind' });
  const sh = sheet_(sheetName);
  const row = findRow_(sh, ref);
  if (!row) return json_({ ok: false, error: 'Not found' });
  sh.getRange(row, 6).setValue(clean_(status));
  return json_({ ok: true });
}

/* ---------- helpers ---------- */
function isOwner_(key) {
  const real = PropertiesService.getScriptProperties().getProperty('OWNER_KEY');
  if (!real || typeof key !== 'string' || key.length !== real.length) return false;
  let diff = 0;
  for (let i = 0; i < real.length; i++) diff |= real.charCodeAt(i) ^ key.charCodeAt(i);
  return diff === 0;
}
function sheet_(name) {
  const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
  return ss.getSheetByName(name) || ss.insertSheet(name);
}
function findRow_(sh, ref) {
  const n = sh.getLastRow();
  if (n < 2) return 0;
  const refs = sh.getRange(2, 1, n - 1, 1).getValues();
  for (let i = 0; i < refs.length; i++) if (refs[i][0] === ref) return i + 2;
  return 0;
}
function clean_(v) {
  // Text only, short, and never starting with a spreadsheet formula character.
  const s = String(v == null ? '' : v).slice(0, 2000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function notify_(subject, text) {
  const to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL');
  if (to) try { MailApp.sendEmail(to, 'Theo Bampoe Market: ' + subject, text); } catch (err) {}
}
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
