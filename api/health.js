'use strict';
/* GET /api/health — проверка настроек. Ключи НЕ показываются, только «задан / не задан». */
const { modelList } = require('../lib/gemini');
const { loadMaterials } = require('../lib/data');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const db = await loadMaterials();
  res.status(200).json({
    ok: true,
    gemini_key_set: Boolean(process.env.GEMINI_API_KEY),
    gemini_models_order: modelList(),
    materials_source: db.source,
    materials_count: db.materials.length,
    materials_note: db.note,
    feedback_webhook_set: Boolean(process.env.FEEDBACK_WEBHOOK_URL)
  });
};
