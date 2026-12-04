ALTER TABLE nifs.lead_whatsapp
  ADD COLUMN attempts integer NOT NULL DEFAULT 0 CHECK (attempts BETWEEN 0 AND 5),
  DROP CONSTRAINT lead_whatsapp_state_check,
  ADD CONSTRAINT lead_whatsapp_state_check
    CHECK (state IN ('pending', 'uncertain', 'sent', 'skipped', 'failed'));
