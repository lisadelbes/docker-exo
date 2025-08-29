CREATE TABLE IF NOT EXISTS todos (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  done BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO todos (title, done)
VALUES ('Découvrir Docker', false),
       ('Écrire un Dockerfile', false)
ON CONFLICT DO NOTHING;
