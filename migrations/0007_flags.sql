-- QA flags: colleagues (reviewer logins) or the teacher flag a problem with an upgrade question, with the fix written out.
-- Reviewers are ordinary logins with no class, listed here; they can only review upgrades and flag questions.
CREATE TABLE IF NOT EXISTS reviewers (username TEXT PRIMARY KEY REFERENCES users(username) ON DELETE CASCADE, created_at TEXT NOT NULL DEFAULT (datetime('now')));
-- where: 'q:K' practice question K (0-14), 'exam' the exam step, 's:K' shadow question K, 'sexam' shadow exam-style, 'all' the whole upgrade
CREATE TABLE IF NOT EXISTS flags (id INTEGER PRIMARY KEY AUTOINCREMENT, exam_id INTEGER NOT NULL, q TEXT NOT NULL, place TEXT NOT NULL DEFAULT 'all', text TEXT NOT NULL, by_user TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','fixed','nochange')), note TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT (datetime('now')), resolved_at TEXT);
CREATE INDEX IF NOT EXISTS idx_flags_up ON flags(exam_id, q);
CREATE INDEX IF NOT EXISTS idx_flags_status ON flags(status);
