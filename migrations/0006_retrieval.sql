-- Retrieval: a few days after a student upgrades, 3 quick questions check the topic has stuck.
-- When each upgrade was finished (the exam question right), and how many days later the retrieval comes (-1 = off).
ALTER TABLE fix_progress ADD COLUMN fixed_at TEXT;
UPDATE fix_progress SET fixed_at = updated_at WHERE fixed = 1;
ALTER TABLE upgrade_classes ADD COLUMN ret_days INTEGER NOT NULL DEFAULT 14;
