-- Exam sets (e.g. a 3-paper GCSE mock series). NOT yet applied to the live database (waits for PUSH).
CREATE TABLE sets (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, tier TEXT NOT NULL DEFAULT '', boundaries TEXT NOT NULL DEFAULT '{}', papers INTEGER NOT NULL DEFAULT 3, created_at TEXT NOT NULL DEFAULT (datetime('now')));
ALTER TABLE exams ADD COLUMN set_id INTEGER REFERENCES sets(id);
ALTER TABLE exams ADD COLUMN paper INTEGER NOT NULL DEFAULT 0;
