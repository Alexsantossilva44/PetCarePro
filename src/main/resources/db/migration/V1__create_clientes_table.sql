-- ═══════════════════════════════════════════════════════════════════════════
-- V1 · Tabela de clientes
-- ═══════════════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS clientes (
    id              UUID            NOT NULL,
    primeiro_nome   VARCHAR(100)    NOT NULL,
    sobrenome       VARCHAR(150)    NOT NULL,
    cpf             VARCHAR(11)     NOT NULL,
    email           VARCHAR(255)    NOT NULL,
    telefone        VARCHAR(11)     NOT NULL,

    -- Endereço (Embedded — todos nullable, endereço é opcional)
    logradouro      VARCHAR(255),
    numero          VARCHAR(20),
    complemento     VARCHAR(100),
    bairro          VARCHAR(100),
    cidade          VARCHAR(100),
    estado          VARCHAR(2),
    cep             VARCHAR(9),

    ativo           BOOLEAN         NOT NULL DEFAULT TRUE,
    criado_em       TIMESTAMP       NOT NULL DEFAULT NOW(),

    CONSTRAINT pk_clientes      PRIMARY KEY (id),
    CONSTRAINT uq_cliente_cpf   UNIQUE (cpf),
    CONSTRAINT uq_cliente_email UNIQUE (email)
);

CREATE INDEX IF NOT EXISTS idx_cliente_nome ON clientes (primeiro_nome, sobrenome);
