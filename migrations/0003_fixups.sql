-- Fix-ups: practice questions linked to an exam question, then the exam question again.
-- NOT yet applied to the live database (waits for PUSH).
CREATE TABLE fixups (exam_id INTEGER NOT NULL REFERENCES exams(id) ON DELETE CASCADE, q TEXT NOT NULL, title TEXT NOT NULL, content TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')), PRIMARY KEY (exam_id, q));
CREATE TABLE fix_progress (username TEXT NOT NULL REFERENCES users(username) ON DELETE CASCADE, exam_id INTEGER NOT NULL REFERENCES exams(id) ON DELETE CASCADE, q TEXT NOT NULL, data TEXT NOT NULL, fixed INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL DEFAULT (datetime('now')), PRIMARY KEY (username, exam_id, q));
