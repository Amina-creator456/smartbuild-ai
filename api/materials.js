'use strict';
/* GET /api/materials — база материалов (из Google Sheets или резервная копия). */
const { loadMaterials } = require('../lib/data');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).json({ error: 'Use GET' }); }
  try {
    const db = await loadMaterials();
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    res.status(200).json({ source: db.source, note: db.note, count: db.materials.length, materials: db.materials });
  } catch (e) {
    res.status(500).json({ error: 'Materials load failed' });
  }
};
