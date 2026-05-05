-- ═══════════════════════════════════════════════════════════════════════════
-- V3 · Tabela de usuários (autenticação JWT)
-- ═══════════════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS usuarios (
    id          UUID            NOT NULL,
    username    VARCHAR(100)    NOT NULL,
    senha       VARCHAR(255)    NOT NULL,   -- BCrypt hash
    role        VARCHAR(50)     NOT NULL DEFAULT 'USER',
    ativo       BOOLEAN         NOT NULL DEFAULT TRUE,
    criado_em   TIMESTAMP       NOT NULL DEFAULT NOW(),

    CONSTRAINT pk_usuarios      PRIMARY KEY (id),
    CONSTRAINT uq_usuario_login UNIQUE (username)
);
