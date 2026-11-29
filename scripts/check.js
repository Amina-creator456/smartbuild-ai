/* Самопроверка проекта: данные, CSV туда-обратно, движок, проверка ответа ИИ. */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const materials = require('../materials.json');
const { parseCSV, rowsToMaterials, toCSV, FIELDS } = require('../lib/data');
const { rank, CATEGORIES, CRITERIA, costPerM2 } = require('../lib/engine');
const { sanitizeAI } = require('../api/recommend');

let ok = 0;
const pass = m => { ok++; console.log('  ✓ ' + m); };

// 1. Данные
const ids = new Set();
for (const m of materials) {
  assert(m.id && !ids.has(m.id), 'duplicate/empty id ' + m.id); ids.add(m.id);
  assert(CATEGORIES.includes(m.category), 'bad category ' + m.id);
  assert(m.source_url && /^https?:\/\//.test(m.source_url), 'no source ' + m.id);
  assert(m.checked_date, 'no checked_date ' + m.id);
  assert(m.limitations_ru && m.limitations_kk, 'no limitations ' + m.id);
  assert(m.name_ru && m.name_kk, 'no name ' + m.id);
  assert(['m2', 'm3', 'pcs', 'sheet', 'pack', 'kg'].includes(m.price_unit), 'bad unit ' + m.id);
  if (m.price_kzt !== null) assert(m.price_source_url && m.price_checked, 'price without source ' + m.id);
  assert.deepStrictEqual(Object.keys(m), FIELDS, 'field order ' + m.id);
}
pass(materials.length + ' материалов: id, категории, источники, даты, ограничения, единицы — ок');
CATEGORIES.forEach(c => assert(materials.filter(m => m.category === c).length >= 2, 'need >=2 in ' + c));
pass('в каждой категории не меньше 2 материалов');

// 2. CSV туда-обратно
const back = rowsToMaterials(parseCSV(toCSV(materials)));
assert.strictEqual(back.length, materials.length);
back.forEach((m, i) => FIELDS.forEach(f => assert.deepStrictEqual(m[f], materials[i][f], 'csv mismatch ' + m.id + '.' + f)));
pass('CSV → JSON совпадает с materials.json');
const csvFile = fs.readFileSync(path.join(__dirname, '..', 'materials.csv'), 'utf8');
assert.strictEqual(rowsToMaterials(parseCSV(csvFile)).length, materials.length);
pass('materials.csv читается и содержит все записи');

// 3. Движок
assert.strictEqual(costPerM2({ price_kzt: 1548, price_unit: 'pcs', units_per_m2: 6.67 }), 1548 * 6.67);
assert.strictEqual(costPerM2({ price_kzt: 1000, price_unit: 'm3', layer_thickness_m: 0.3 }), 300);
assert.strictEqual(costPerM2({ price_kzt: null, price_unit: 'm2' }), null);
pass('стоимость за м² для шт / м³ / пустой цены');
for (const c of CATEGORIES) {
  const r = rank(materials, { category: c, area_m2: 100, budget_kzt: 1000000, climate: 'cold', priorities: ['price', 'thermal', 'durability'] });
  assert(r.results.length >= 2);
  r.results.forEach(x => assert(x.score >= 0 && x.score <= 100));
}
pass('ранжирование работает во всех категориях');
const a = rank(materials, { category: 'walls', area_m2: 100, budget_kzt: null, climate: 'cold', priorities: ['thermal'] }).results[0].id;
const b = rank(materials, { category: 'walls', area_m2: 100, budget_kzt: null, climate: 'moderate', priorities: ['strength'] }).results[0].id;
assert.notStrictEqual(a, b, 'priorities must change result');
pass('смена приоритетов меняет результат (' + a + ' → ' + b + ')');
const within = rank(materials, { category: 'walls', area_m2: 100, budget_kzt: 5000000, climate: 'cold', priorities: ['price'] }).results.find(x => x.id === 'walls_aac_d500');
const over = rank(materials, { category: 'walls', area_m2: 100, budget_kzt: 100000, climate: 'cold', priorities: ['price'] }).results.find(x => x.id === 'walls_aac_d500');
assert.strictEqual(within.budget_status, 'within'); assert.strictEqual(over.budget_status, 'over');
pass('бюджет: within / over считаются верно (D500: ' + within.total_cost + ' ₸ на 100 м²)');

// 4. Проверка ответа ИИ
const cand = ['walls_aac_d500', 'walls_aac_d600', 'walls_brick_m150'];
const clean = sanitizeAI({ summary: { ru: 'a', kk: 'b' }, recommendations: [
  { id: 'walls_aac_d500', rank: 1, fit_score: 120, why: { ru: 'x', kk: 'y' }, pros: [{ ru: 'p', kk: 'p' }], cons: [], budget_note: {} },
  { id: 'fake_id', rank: 2 },
  { id: 'walls_brick_m150', rank: 3, fit_score: 50, why: { ru: 'x', kk: 'y' }, pros: [], cons: [{ ru: 'c', kk: 'c' }] }
], final: { id: 'nope', text: { ru: 'f', kk: 'f' } } }, cand);
assert.strictEqual(clean.recommendations.length, 2);
assert.strictEqual(clean.recommendations[0].fit_score, 100);
assert.strictEqual(clean.final.id, 'walls_aac_d500');
pass('ответ ИИ: выдуманные id отбрасываются, баллы ограничены 0–100, итог только из рекомендаций');
assert.throws(() => sanitizeAI({ recommendations: [{ id: 'fake' }] }, cand));
pass('ответ ИИ без валидных материалов → резервный режим');

console.log('\nВсе проверки пройдены: ' + ok);
