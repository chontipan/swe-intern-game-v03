// SE Intern Game v0.4 — research log receiver (Cloudflare Worker + D1)
// POST /            รับ session จากเกม (JSON, Content-Type: text/plain) แล้ว upsert ตาม session_id
// GET  /export/sessions.csv | /export/choices.csv | /export/raw.json   ต้องมี ?token=EXPORT_TOKEN
// GET  /health      ตรวจว่า worker ทำงาน

const STATS = ['skill', 'energy', 'sanity', 'karma', 'money'];
const SESSION_COLS = ['session_id', 'pid', 'grp', 'attempt', 'role', 'company', 'company_rerolls', 'weeks_completed', 'ending_badge', 'score_total', 'score_max',
  ...STATS.map(k => 'final_' + k), 'started_at', 'ended_at', 'partial', 'tab_hidden_count', 'research_modal_count',
  'game_version', 'log_version', 'user_agent', 'cond_shuffle', 'cond_company_lock', 'raw_json', 'received_at'];
const CHOICE_COLS = ['session_id', 'week', 'pid', 'grp', 'attempt', 'role', 'company', 'scenario_title', 'source_ref', 'choice_idx', 'display_pos', 'display_order',
  'choice_text', 'rubric_score', 'rt_ms', 'feedback_ms', 'input', ...STATS.map(k => k + '_before'), ...STATS.map(k => k + '_after'), 'net_money', 'timestamp'];
const MAX_BODY = 512 * 1024;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
const text = (body, status = 200, headers = {}) => new Response(body, { status, headers: { ...cors, 'Content-Type': 'text/plain; charset=utf-8', ...headers } });

const str = (v, max = 2000) => (v == null ? null : String(v).slice(0, max));
const num = v => (v == null || v === '' || !Number.isFinite(Number(v)) ? null : Number(v));
const int = v => { const n = num(v); return n == null ? null : Math.round(n); };

function sessionRow(s, now) {
  const fs = s.final_stats || (s.choices.length ? s.choices[s.choices.length - 1].after || {} : {});
  const events = Array.isArray(s.events) ? s.events : [];
  return [
    s.session_id, str(s.pid, 100), str(s.group, 100), int(s.attempt), str(s.role, 50), str(s.company, 50), int(s.company_rerolls),
    int(s.weeks_completed), str(s.ending_badge || 'INCOMPLETE', 50), int(s.score_total), int(s.score_max),
    ...STATS.map(k => num(fs[k])), str(s.started_at, 40), str(s.ended_at, 40), s.partial ? 1 : 0,
    events.filter(e => e && e.type === 'tab_hidden').length, events.filter(e => e && e.type === 'research_modal').length,
    str(s.game_version, 20), str(s.log_version, 20), str(s.user_agent, 400), str(s.cond_shuffle, 10), str(s.cond_company_lock, 30),
    JSON.stringify(s).slice(0, MAX_BODY), now
  ];
}
function choiceRow(s, c) {
  const b = c.before || {}, a = c.after || {};
  return [
    s.session_id, int(c.week), str(s.pid, 100), str(s.group, 100), int(s.attempt), str(c.role, 50), str(c.company, 50),
    str(c.scenario_title, 500), str(c.source_ref, 500), c.choice_idx == null ? null : int(c.choice_idx) + 1,
    c.display_pos == null ? null : int(c.display_pos) + 1, str(c.display_order, 20), str(c.choice_text, 1000),
    int(c.rubric_score), int(c.rt_ms), int(c.feedback_ms), str(c.input, 10),
    ...STATS.map(k => num(b[k])), ...STATS.map(k => num(a[k])), num(c.net_money), str(c.t, 40)
  ];
}

async function ingest(request, env) {
  const origins = (env.ALLOWED_ORIGINS || '').split(',').map(x => x.trim()).filter(Boolean);
  const origin = request.headers.get('Origin');
  if (origins.length && origin && !origins.includes(origin)) return text('origin not allowed', 403);
  const raw = await request.text();
  if (raw.length > MAX_BODY) return text('too large', 413);
  let s;
  try { s = JSON.parse(raw); } catch (e) { return text('bad json', 400); }
  if (!s || typeof s !== 'object' || !UUID.test(String(s.session_id || ''))) return text('bad session_id', 400);
  s.choices = Array.isArray(s.choices) ? s.choices.filter(c => c && Number.isInteger(c.week) && c.week >= 1 && c.week <= 16).slice(0, 16) : [];

  const now = new Date().toISOString();
  const ph = n => Array(n).fill('?').join(',');
  const updates = SESSION_COLS.filter(c => c !== 'session_id').map(c => `${c}=excluded.${c}`).join(',');
  // ข้อมูลบางส่วน (partial) ที่มาถึงทีหลังจะไม่ทับ session ที่จบแล้ว
  const upsert = env.DB.prepare(`INSERT INTO sessions (${SESSION_COLS.join(',')}) VALUES (${ph(SESSION_COLS.length)})
    ON CONFLICT(session_id) DO UPDATE SET ${updates} WHERE sessions.partial = 1 OR excluded.partial = 0`).bind(...sessionRow(s, now));
  const stmts = [upsert];
  if (!s.partial) stmts.push(env.DB.prepare('DELETE FROM choices WHERE session_id = ?').bind(s.session_id));
  for (const c of s.choices) {
    stmts.push(env.DB.prepare(`INSERT INTO choices (${CHOICE_COLS.join(',')}) VALUES (${ph(CHOICE_COLS.length)})
      ON CONFLICT(session_id, week) DO UPDATE SET ${CHOICE_COLS.slice(2).map(k => `${k}=excluded.${k}`).join(',')}`).bind(...choiceRow(s, c)));
  }
  await env.DB.batch(stmts);
  return text('ok');
}

const esc = v => { v = v == null ? '' : String(v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
function toCSV(cols, rows, rename = {}) {
  return '﻿' + [cols.map(c => rename[c] || c).join(','), ...rows.map(r => cols.map(c => esc(r[c])).join(','))].join('\n');
}
function authorized(url, request, env) {
  const t = url.searchParams.get('token') || (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  return !!env.EXPORT_TOKEN && t.length === env.EXPORT_TOKEN.length && t === env.EXPORT_TOKEN;
}

async function exportData(url, request, env) {
  if (!authorized(url, request, env)) return text('unauthorized', 401);
  const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
  const file = (name, body, type) => new Response(body, { headers: { ...cors, 'Content-Type': type, 'Content-Disposition': `attachment; filename="${name}"` } });
  if (url.pathname === '/export/sessions.csv') {
    const { results } = await env.DB.prepare('SELECT * FROM sessions ORDER BY started_at').all();
    return file(`swe-intern-v04-sessions_${stamp}.csv`, toCSV(SESSION_COLS.filter(c => c !== 'raw_json'), results, { grp: 'group' }), 'text/csv; charset=utf-8');
  }
  if (url.pathname === '/export/choices.csv') {
    const { results } = await env.DB.prepare('SELECT * FROM choices ORDER BY session_id, week').all();
    return file(`swe-intern-v04-choices_${stamp}.csv`, toCSV(CHOICE_COLS, results, { grp: 'group' }), 'text/csv; charset=utf-8');
  }
  if (url.pathname === '/export/raw.json') {
    const { results } = await env.DB.prepare('SELECT raw_json FROM sessions ORDER BY started_at').all();
    return file(`swe-intern-v04-raw_${stamp}.json`, '[' + results.map(r => r.raw_json).join(',\n') + ']', 'application/json; charset=utf-8');
  }
  return text('not found', 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
      if (request.method === 'POST' && url.pathname === '/') return await ingest(request, env);
      if (request.method === 'GET' && url.pathname === '/health') return text('ok');
      if (request.method === 'GET' && url.pathname.startsWith('/export/')) return await exportData(url, request, env);
      return text('not found', 404);
    } catch (e) {
      return text('error', 500);
    }
  }
};
