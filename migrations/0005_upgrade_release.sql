-- Each upgrade, for each class: 'off' (hidden), 'on' (available) or 'set' (set by the teacher, shown first).
-- Upgrades with no row are off, so new ones are released one at a time.
CREATE TABLE IF NOT EXISTS upgrade_classes (
  exam_id INTEGER NOT NULL,
  q TEXT NOT NULL,
  class_id INTEGER NOT NULL,
  state TEXT NOT NULL DEFAULT 'off',
  PRIMARY KEY (exam_id, q, class_id)
);
-- Upgrades that exist already stay visible: mark them set for every class the paper is set to.
INSERT OR IGNORE INTO upgrade_classes (exam_id, q, class_id, state)
  SELECT f.exam_id, f.q, ec.class_id, 'set' FROM fixups f JOIN exam_classes ec ON ec.exam_id = f.exam_id;
