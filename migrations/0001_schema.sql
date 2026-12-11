-- St James Exam Tracker: full schema. Applied to the live database on 11 Dec 2026.
CREATE TABLE classes (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE users (username TEXT PRIMARY KEY, pw_hash TEXT NOT NULL, salt TEXT NOT NULL, role TEXT NOT NULL CHECK (role IN ('student','teacher')), class_id INTEGER REFERENCES classes(id), created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE INDEX idx_users_class ON users(class_id);
CREATE TABLE sessions (token TEXT PRIMARY KEY, username TEXT NOT NULL REFERENCES users(username) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
CREATE TABLE exams (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, date TEXT NOT NULL DEFAULT '', tier TEXT NOT NULL DEFAULT '', boundaries TEXT NOT NULL DEFAULT '{}', questions TEXT NOT NULL DEFAULT '[]', meta TEXT NOT NULL DEFAULT '{}', created_at TEXT NOT NULL DEFAULT (datetime('now')));
-- Which classes an exam is set to, and whether that class's students may enter their own marks.
CREATE TABLE exam_classes (exam_id INTEGER NOT NULL REFERENCES exams(id) ON DELETE CASCADE, class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE, self_entry INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (exam_id, class_id));
CREATE TABLE exam_results (exam_id INTEGER NOT NULL REFERENCES exams(id) ON DELETE CASCADE, username TEXT NOT NULL REFERENCES users(username) ON DELETE CASCADE, marks TEXT NOT NULL, entered_by TEXT NOT NULL DEFAULT 'teacher', PRIMARY KEY (exam_id, username));
CREATE TABLE exam_qimages (exam_id INTEGER NOT NULL REFERENCES exams(id) ON DELETE CASCADE, q TEXT NOT NULL, mime TEXT NOT NULL, data TEXT NOT NULL, PRIMARY KEY (exam_id, q));
