'use strict';
/*
 * Вызов Google Gemini API (REST, без сторонних библиотек).
 * Ключ берётся ТОЛЬКО из переменной окружения GEMINI_API_KEY (настраивается в Vercel).
 * Модель — GEMINI_MODEL; если она недоступна, пробуем резервные модели по порядку.
 */
const { SYSTEM_PROMPT, buildUserMessage } = require('./prompt');

const DEFAULT_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-3.8-flash', 'gemini-2.5-flash'];
const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/';

function modelList() {
  const primary = (process.env.GEMINI_MODEL || '').trim();
  const list = primary ? [primary].concat(DEFAULT_MODELS.filter(m => m !== primary)) : DEFAULT_MODELS.slice();
  return list;
}

function extractJSON(text) {
  if (!text) throw new Error('empty response');
  let t = String(text).trim();
  t = t.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '');
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a === -1 || b === -1) throw new Error('no JSON object in response');
  return JSON.parse(t.slice(a, b + 1));
}

async function callModel(model, apiKey, userMessage, timeoutMs) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(ENDPOINT + encodeURIComponent(model) + ':generateContent', {
      method: 'POST',
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: 'user', parts: [{ text: userMessage }] }],
        generationConfig: { temperature: 0.2, responseMimeType: 'application/json', maxOutputTokens: 4096 }
      })
    });
    const raw = await res.text();
    if (!res.ok) {
      const err = new Error('Gemini HTTP ' + res.status + ': ' + raw.slice(0, 300));
      err.status = res.status;
      throw err;
    }
    const data = JSON.parse(raw);
    const cand = data.candidates && data.candidates[0];
    const text = cand && cand.content && cand.content.parts && cand.content.parts.map(p => p.text || '').join('');
    if (!text) throw new Error('Gemini returned no text (finishReason: ' + (cand && cand.finishReason) + ')');
    return extractJSON(text);
  } finally {
    clearTimeout(timer);
  }
}

/** Возвращает { ok, model, data } или { ok:false, error, tried } */
async function askGemini(input, candidates) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return { ok: false, error: 'GEMINI_API_KEY is not set', tried: [] };
  const userMessage = buildUserMessage(input, candidates);
  const started = Date.now();
  const tried = [];
  for (const model of modelList()) {
    const left = 26000 - (Date.now() - started);
    if (left < 4000) break;
    try {
      const data = await callModel(model, apiKey, userMessage, Math.min(20000, left));
      return { ok: true, model, data, tried };
    } catch (e) {
      tried.push({ model, error: String(e.message || e).slice(0, 200) });
      // 400/401/403 — проблема ключа или запроса: другие модели не помогут, кроме 400 из-за модели
      if (e.status === 401 || e.status === 403) break;
    }
  }
  return { ok: false, error: tried.length ? tried[tried.length - 1].error : 'timeout', tried };
}

module.exports = { askGemini, modelList, extractJSON };
