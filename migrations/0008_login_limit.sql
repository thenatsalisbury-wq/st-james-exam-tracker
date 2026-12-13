-- Login attempt limit: wrong passwords counted per username ('u:<name>'). Not per network address: a school shares one.
-- 10 wrong tries on one username within 15 minutes locks it for 15 minutes (a teacher password reset unlocks it).
CREATE TABLE IF NOT EXISTS login_fails (k TEXT PRIMARY KEY, n INTEGER NOT NULL DEFAULT 0, first_at INTEGER NOT NULL, locked_until INTEGER NOT NULL DEFAULT 0);
