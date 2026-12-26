
-- Enable pgvector for storing and searching article embeddings.
CREATE EXTENSION IF NOT EXISTS vector;


-- ==========================================
-- 1. USERS
-- Stores administrator and editor accounts.
-- ==========================================

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'editor'
        CHECK (role IN ('admin', 'editor')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ==========================================
-- 2. CATEGORIES
-- Groups related Help Center articles.
-- ==========================================

CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    slug VARCHAR(150) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ==========================================
-- 3. ARTICLES
-- Stores the actual Help Center content.
-- ==========================================

CREATE TABLE IF NOT EXISTS articles (
    id SERIAL PRIMARY KEY,
    category_id INTEGER REFERENCES categories(id)
        ON DELETE RESTRICT,
    author_id INTEGER REFERENCES users(id)
        ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(280) NOT NULL UNIQUE,
    description TEXT,
    content TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'published')),
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ==========================================
-- 4. ARTICLE CHUNKS
-- Stores article sections and their embeddings.
-- Used by the AI assistant for retrieval.
-- ==========================================

CREATE TABLE IF NOT EXISTS article_chunks (
    id SERIAL PRIMARY KEY,
    article_id INTEGER NOT NULL REFERENCES articles(id)
        ON DELETE CASCADE,
    chunk_index INTEGER NOT NULL,
    content TEXT NOT NULL,
    embedding VECTOR(384) NOT NULL,
    embedding_model VARCHAR(150) NOT NULL
        DEFAULT 'Xenova/all-MiniLM-L6-v2',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (article_id, chunk_index)
);


-- ==========================================
-- 5. ARTICLE FEEDBACK
-- Stores visitor feedback on articles.
-- ==========================================

CREATE TABLE IF NOT EXISTS article_feedback (
    id SERIAL PRIMARY KEY,
    article_id INTEGER NOT NULL REFERENCES articles(id)
        ON DELETE CASCADE,
    is_helpful BOOLEAN NOT NULL,
    comment TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- ==========================================
-- 6. INDEXES
-- Improve frequently used database queries.
-- ==========================================

CREATE INDEX IF NOT EXISTS idx_articles_category
    ON articles(category_id);

CREATE INDEX IF NOT EXISTS idx_articles_status
    ON articles(status);

CREATE INDEX IF NOT EXISTS idx_articles_published
    ON articles(published_at DESC);

CREATE INDEX IF NOT EXISTS idx_article_chunks_article
    ON article_chunks(article_id);

CREATE INDEX IF NOT EXISTS idx_article_feedback_article
    ON article_feedback(article_id);

-- Supports cosine similarity searches over article chunks.
CREATE INDEX IF NOT EXISTS idx_article_chunks_embedding
    ON article_chunks
    USING hnsw (embedding vector_cosine_ops);
