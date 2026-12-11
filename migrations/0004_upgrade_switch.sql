-- Per class, per paper: are upgrades switched on? (on by default, as before)
-- NOT yet applied to the live database (waits for PUSH).
ALTER TABLE exam_classes ADD COLUMN upgrades INTEGER NOT NULL DEFAULT 1;
