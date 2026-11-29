'use strict';
/*
 * POST /api/feedback — пересылает отзыв в Google Таблицу через Google Apps Script.
 * Адрес веб-приложения Apps Script хранится в переменной окружения FEEDBACK_WEBHOOK_URL.
 */
function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch (e) { return null; } }
  return null;
}
const s = (v, n) => String(v === undefined || v === null ? '' : v).slice(0, n || 200);

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Use POST' }); }
  const b = readBody(req);
  if (!b || (b.rating !== 'useful' && b.rating !== 'not_useful')) return res.status(400).json({ error: 'rating must be useful | not_useful' });

  const row = {
    timestamp: new Date().toISOString(),
    rating: b.rating,
    comment: s(b.comment, 1000),
    lang: s(b.lang, 5),
    category: s(b.category, 30),
    region: s(b.region, 60),
    climate: s(b.climate, 20),
    area_m2: s(b.area_m2, 20),
    budget_kzt: s(b.budget_kzt, 20),
    priorities: Array.isArray(b.priorities) ? b.priorities.slice(0, 3).map(x => s(x, 20)).join(' > ') : '',
    recommended: Array.isArray(b.recommended) ? b.recommended.slice(0, 3).map(x => s(x, 60)).join(', ') : '',
    final_choice: s(b.final_choice, 60),
    mode: s(b.mode, 10),
    model: s(b.model, 40)
  };

  const url = process.env.FEEDBACK_WEBHOOK_URL;
  if (!url) return res.status(503).json({ stored: false, error: 'FEEDBACK_WEBHOOK_URL is not set' });

  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    const r = await fetch(url, {
      method: 'POST', signal: ctrl.signal, redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ secret: process.env.FEEDBACK_SECRET || '' }, row))
    });
    clearTimeout(t);
    const text = await r.text();
    let ok = r.ok;
    try { const j = JSON.parse(text); ok = ok && j.ok === true; } catch (e) { ok = false; }
    if (!ok) return res.status(502).json({ stored: false, error: 'Apps Script did not confirm' });
    return res.status(200).json({ stored: true });
  } catch (e) {
    return res.status(502).json({ stored: false, error: 'Apps Script unreachable' });
  }
};
