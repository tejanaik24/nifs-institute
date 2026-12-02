CREATE TABLE IF NOT EXISTS nifs.lead_whatsapp (
  id serial PRIMARY KEY,
  source text NOT NULL CHECK (source IN ('callback', 'free-course', 'international', 'placement', 'job', 'centre')),
  source_id integer NOT NULL,
  phone text NOT NULL CHECK (phone ~ '^\+[1-9][0-9]{6,14}$'),
  name text NOT NULL,
  course text NOT NULL,
  opted_in_at timestamptz NOT NULL DEFAULT now(),
  state text NOT NULL DEFAULT 'pending' CHECK (state IN ('pending', 'uncertain', 'sent', 'skipped')),
  attempted_at timestamptz,
  message_id text,
  UNIQUE (source, source_id)
);

ALTER TABLE nifs.lead_whatsapp ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS lead_whatsapp_pending_idx ON nifs.lead_whatsapp (opted_in_at, id)
  WHERE state = 'pending';
CREATE INDEX IF NOT EXISTS lead_whatsapp_attempt_idx ON nifs.lead_whatsapp (phone, attempted_at)
  WHERE attempted_at IS NOT NULL;
