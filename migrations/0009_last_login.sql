-- When each account last logged in, so the Live tab can show who has not logged in yet.
ALTER TABLE users ADD COLUMN last_login INTEGER;
UPDATE users SET last_login = (SELECT MAX(s.expires_at) - 2592000000 FROM sessions s WHERE s.username = users.username) WHERE EXISTS (SELECT 1 FROM sessions s WHERE s.username = users.username);
