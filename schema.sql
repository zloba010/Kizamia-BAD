-- ============================================================
-- «Кизамия Бюро Абсурдных Документов» — схема БД.
-- Готово к подключению Supabase, когда решим добавить профили.
-- ============================================================

CREATE TABLE IF NOT EXISTS documents (
    id            SERIAL PRIMARY KEY,
    doc_type      VARCHAR(20)  NOT NULL,  -- 'complaint' | 'excuse' | 'cat_doc'
    doc_number    VARCHAR(20)  NOT NULL UNIQUE,
    author_name   VARCHAR(100),
    payload       TEXT         NOT NULL,
    legal_force   SMALLINT     NOT NULL DEFAULT 0,  -- навсегда 0, это фича
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS absurd_ratings (
    id          SERIAL PRIMARY KEY,
    document_id INTEGER REFERENCES documents(id) ON DELETE CASCADE,
    score       SMALLINT NOT NULL CHECK (score BETWEEN 1 AND 10),
    comment     TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_documents_type ON documents(doc_type);
