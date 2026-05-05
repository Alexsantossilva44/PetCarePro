-- ═══════════════════════════════════════════════════════════════════════════
-- V2 · Tabela de pets  (depende de clientes)
-- ═══════════════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS pets (
    id              UUID            NOT NULL,
    cliente_id      UUID            NOT NULL,
    nome            VARCHAR(100)    NOT NULL,
    especie         VARCHAR(20)     NOT NULL,   -- CACHORRO, GATO, ...
    sexo            VARCHAR(15),                -- MACHO, FEMEA, NAO_INFORMADO
    data_nascimento DATE,
    peso_kg         NUMERIC(5, 2),
    cor_pelagem     VARCHAR(100),
    observacoes     TEXT,
    raca_id         UUID,
    ativo           BOOLEAN         NOT NULL DEFAULT TRUE,
    criado_em       TIMESTAMP       NOT NULL DEFAULT NOW(),

    CONSTRAINT pk_pets          PRIMARY KEY (id),
    CONSTRAINT fk_pet_cliente   FOREIGN KEY (cliente_id)
                                    REFERENCES clientes (id)
                                    ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_pet_cliente_id ON pets (cliente_id);
CREATE INDEX IF NOT EXISTS idx_pet_especie    ON pets (especie);
