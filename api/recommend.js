'use strict';
/*
 * POST /api/recommend
 * Тело: { category, area_m2, budget_kzt, region, climate, priorities[], lang }
 * Ответ: { mode: "ai" | "fallback", model, ai, ranking, materials, data_source, reason }
 */
const { loadMaterials } = require('../lib/data');
const { rank, CATEGORIES, CLIMATES, CRITERIA } = require('../lib/engine');
const { askGemini } = require('../lib/gemini');

const MAX_CANDIDATES = 6;

function bad(res, msg) { res.status(400).json({ error: msg }); }

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch (e) { return null; } }
  return null;
}

function cleanText(o, max) {
  const s = v => (typeof v === 'string' ? v.trim().slice(0, max || 1200) : '');
  if (!o || typeof o !== 'object') return { ru: '', kk: '' };
  return { ru: s(o.ru), kk: s(o.kk) };
}

function sanitizeAI(ai, candidateIds) {
  if (!ai || !Array.isArray(ai.recommendations)) throw new Error('AI JSON: no recommendations');
  const seen = new Set();
  const recs = [];
  for (const r of ai.recommendations) {
    if (!r || candidateIds.indexOf(r.id) === -1 || seen.has(r.id)) continue;
    seen.add(r.id);
    const list = (arr, n) => (Array.isArray(arr) ? arr.slice(0, n).map(x => cleanText(x, 400)).filter(x => x.ru || x.kk) : []);
    let fit = Number(r.fit_score);
    if (!Number.isFinite(fit)) fit = null; else fit = Math.max(0, Math.min(100, Math.round(fit)));
    recs.push({ id: r.id, rank: recs.length + 1, fit_score: fit, why: cleanText(r.why), pros: list(r.pros, 4), cons: list(r.cons, 3), budget_note: cleanText(r.budget_note, 400) });
    if (recs.length === 3) break;
  }
  const need = Math.min(2, candidateIds.length);
  if (recs.length < need) throw new Error('AI JSON: fewer than ' + need + ' valid recommendations');
  let finalId = ai.final && ai.final.id;
  if (!recs.some(r => r.id === finalId)) finalId = recs[0].id;
  return {
    summary: cleanText(ai.summary),
    recommendations: recs,
    final: { id: finalId, text: cleanText(ai.final && ai.final.text, 2000) },
    data_gaps: cleanText(ai.data_gaps, 800)
  };
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Use POST' }); }

  const b = readBody(req);
  if (!b) return bad(res, 'Invalid JSON body');
  const category = String(b.category || '');
  const climate = String(b.climate || 'moderate');
  const area = Number(b.area_m2);
  const budget = b.budget_kzt === null || b.budget_kzt === '' || b.budget_kzt === undefined ? null : Number(b.budget_kzt);
  const priorities = Array.isArray(b.priorities) ? [...new Set(b.priorities.filter(p => CRITERIA.indexOf(p) !== -1))].slice(0, 3) : [];
  const region = String(b.region || '').slice(0, 60);

  if (CATEGORIES.indexOf(category) === -1) return bad(res, 'Unknown category');
  if (CLIMATES.indexOf(climate) === -1) return bad(res, 'Unknown climate');
  if (!Number.isFinite(area) || area < 1 || area > 100000) return bad(res, 'area_m2 must be 1..100000');
  if (budget !== null && (!Number.isFinite(budget) || budget < 0 || budget > 1e11)) return bad(res, 'budget_kzt is invalid');
  if (!priorities.length) return bad(res, 'Choose at least one priority');

  const input = { category, area_m2: area, budget_kzt: budget, region, climate, priorities };

  let db;
  try { db = await loadMaterials(); } catch (e) { return res.status(500).json({ error: 'Materials load failed' }); }

  const ranking = rank(db.materials, input);
  const top = ranking.results.slice(0, MAX_CANDIDATES);
  const byId = {};
  db.materials.forEach(m => { byId[m.id] = m; });
  const materials = top.map(r => byId[r.id]);

  if (!materials.length) return res.status(200).json({ mode: 'fallback', reason: 'no_materials', ranking, materials: [], data_source: db.source });

  // Кандидаты для ИИ: полная запись + арифметика стоимости (без баллов движка — анализ делает ИИ)
  const candidates = top.map(r => Object.assign({}, byId[r.id], {
    cost_per_m2_kzt: r.cost_per_m2, total_cost_kzt: r.total_cost, budget_status: r.budget_status
  }));

  const ai = await askGemini(input, candidates);
  if (ai.ok) {
    try {
      const clean = sanitizeAI(ai.data, top.map(r => r.id));
      return res.status(200).json({ mode: 'ai', model: ai.model, ai: clean, ranking, materials, data_source: db.source, data_note: db.note });
    } catch (e) {
      console.error('AI validation failed:', e.message);
      return res.status(200).json({ mode: 'fallback', reason: 'ai_invalid_output', ranking, materials, data_source: db.source, data_note: db.note });
    }
  }
  console.error('Gemini unavailable:', ai.error, JSON.stringify(ai.tried));
  return res.status(200).json({ mode: 'fallback', reason: ai.error === 'GEMINI_API_KEY is not set' ? 'no_api_key' : 'ai_unavailable', ranking, materials, data_source: db.source, data_note: db.note });
};

module.exports.sanitizeAI = sanitizeAI;
