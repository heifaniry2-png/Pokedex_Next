CREATE TABLE pokemon (
  id         SERIAL PRIMARY KEY,
  pokeapi_id INTEGER NOT NULL UNIQUE,
  name       VARCHAR(100) NOT NULL,
  height     NUMERIC(5,2),
  weight     NUMERIC(6,2),
  image_url  TEXT,
  type       VARCHAR(100)
);

CREATE TABLE favorite (
  id         SERIAL PRIMARY KEY,
  pokemon_id INTEGER NOT NULL UNIQUE REFERENCES pokemon(id) ON DELETE CASCADE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
