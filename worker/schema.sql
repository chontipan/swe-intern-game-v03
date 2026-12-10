-- SE Intern Game v0.4 research log (Cloudflare D1)
-- คอลัมน์ตรงกับ export CSV ของเกม (sessions.csv / choices.csv)
CREATE TABLE IF NOT EXISTS sessions (
  session_id TEXT PRIMARY KEY,
  pid TEXT, grp TEXT, attempt INTEGER, role TEXT, company TEXT, company_rerolls INTEGER,
  weeks_completed INTEGER, ending_badge TEXT, score_total INTEGER, score_max INTEGER,
  final_skill REAL, final_energy REAL, final_sanity REAL, final_karma REAL, final_money REAL,
  started_at TEXT, ended_at TEXT, partial INTEGER, tab_hidden_count INTEGER, research_modal_count INTEGER,
  game_version TEXT, log_version TEXT, user_agent TEXT, cond_shuffle TEXT, cond_company_lock TEXT,
  raw_json TEXT, received_at TEXT
);
CREATE TABLE IF NOT EXISTS choices (
  session_id TEXT NOT NULL, week INTEGER NOT NULL,
  pid TEXT, grp TEXT, attempt INTEGER, role TEXT, company TEXT,
  scenario_title TEXT, source_ref TEXT, choice_idx INTEGER, display_pos INTEGER, display_order TEXT,
  choice_text TEXT, rubric_score INTEGER, rt_ms INTEGER, feedback_ms INTEGER, input TEXT,
  skill_before REAL, energy_before REAL, sanity_before REAL, karma_before REAL, money_before REAL,
  skill_after REAL, energy_after REAL, sanity_after REAL, karma_after REAL, money_after REAL,
  net_money REAL, timestamp TEXT,
  PRIMARY KEY (session_id, week)
);
CREATE INDEX IF NOT EXISTS idx_sessions_pid ON sessions(pid);
