-- QA flags: a teacher flags a problem with an upgrade question, with the fix written out, to be reviewed and fixed.
-- place: 'q:K' practice question K (0-14), 'exam' the exam step, 's:K' shadow question K, 'sexam' shadow exam-style, 'all' the whole upgrade
CREATE TABLE IF NOT EXISTS flags (id INTEGER PRIMARY KEY AUTOINCREMENT, exam_id INTEGER NOT NULL, q TEXT NOT NULL, place TEXT NOT NULL DEFAULT 'all', text TEXT NOT NULL, by_user TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','fixed','nochange')), note TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT (datetime('now')), resolved_at TEXT);
CREATE INDEX IF NOT EXISTS idx_flags_up ON flags(exam_id, q);
CREATE INDEX IF NOT EXISTS idx_flags_status ON flags(status);
