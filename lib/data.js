/*
 * Загрузка базы материалов.
 * 1) Если задан MATERIALS_CSV_URL (опубликованная Google Таблица в формате CSV) — берём оттуда.
 * 2) Иначе или при ошибке — локальная резервная копия materials.json.
 */
'use strict';

const LOCAL = require('../materials.json');
const { CATEGORIES } = require('./engine');

const NUMERIC = ['price_kzt', 'units_per_m2', 'layer_thickness_m', 'lambda_w_mk', 'strength_mpa',
  'frost_cycles', 'water_absorption', 'density_kg_m3', 'warranty_years', 'service_life_years', 'thickness_mm'];
const FIELDS = Object.keys(LOCAL[0]);

let cache = null; // { at, data }
const TTL_MS = 5 * 60 * 1000;

function parseCSV(text) {
  const rows = [];
  let row = [], field = '', i = 0, inQ = false;
  text = text.replace(/^﻿/, '');
  while (i < text.length) {
    const ch = text[i];
    if (inQ) {
      if (ch === '"') {
        if (text[i + 1] === '"') { field += '"'; i += 2; continue; }
        inQ = false; i++; continue;
      }
      field += ch; i++; continue;
    }
    if (ch === '"') { inQ = true; i++; continue; }
    if (ch === ',') { row.push(field); field = ''; i++; continue; }
    if (ch === '\r') { i++; continue; }
    if (ch === '\n') { row.push(field); rows.push(row); row = []; field = ''; i++; continue; }
    field += ch; i++;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => r.some(c => String(c).trim() !== ''));
}

function toNumber(v) {
  if (v === null || v === undefined) return null;
  const s = String(v).trim().replace(/\s/g, '').replace(',', '.');
  if (s === '') return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

function rowsToMaterials(rows) {
  const header = rows[0].map(h => String(h).trim());
  const out = [];
  for (const r of rows.slice(1)) {
    const m = {};
    header.forEach((h, idx) => { if (h) m[h] = r[idx] !== undefined ? String(r[idx]).trim() : ''; });
    if (!m.id || CATEGORIES.indexOf(m.category) === -1) continue;
    NUMERIC.forEach(k => { m[k] = toNumber(m[k]); });
    FIELDS.forEach(k => { if (m[k] === undefined) m[k] = NUMERIC.includes(k) ? null : ''; });
    out.push(m);
  }
  return out;
}

function toCSV(materials) {
  const esc = v => {
    if (v === null || v === undefined) return '';
    const s = String(v);
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  return [FIELDS.join(',')].concat(materials.map(m => FIELDS.map(f => esc(m[f])).join(','))).join('\n') + '\n';
}

async function loadMaterials() {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.data;
  const url = process.env.MATERIALS_CSV_URL;
  let data = { source: 'local', materials: LOCAL, note: url ? '' : 'MATERIALS_CSV_URL not set' };
  if (url) {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 5000);
      const res = await fetch(url, { signal: ctrl.signal, redirect: 'follow' });
      clearTimeout(t);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const text = await res.text();
      const materials = rowsToMaterials(parseCSV(text));
      if (materials.length < 3) throw new Error('too few valid rows: ' + materials.length);
      data = { source: 'sheets', materials, note: '' };
    } catch (e) {
      data = { source: 'local', materials: LOCAL, note: 'Google Sheets error: ' + e.message };
    }
  }
  cache = { at: Date.now(), data };
  return data;
}

module.exports = { loadMaterials, parseCSV, rowsToMaterials, toCSV, FIELDS };
