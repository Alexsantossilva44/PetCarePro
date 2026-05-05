# PetCarePro

API REST para gestão de **clientes** (tutores) e **pets** de uma clínica ou negócio de cuidados animais. O backend segue **Java 21**, **Spring Boot 4**, **domínio rico (DDD)**, **value objects em `record`**, **PostgreSQL** com **Flyway**, e **autenticação JWT**.

Este documento foi escrito para que **qualquer pessoa** (ou **ferramenta de IA**) consiga **reproduzir o ambiente**, **arrancar o sistema** e **chamar a API** com o mínimo de ambiguidade.

---

## 1. O que o sistema faz (em uma frase)

Expõe endpoints JSON sob `/api/v1` para cadastrar e consultar **clientes** e **pets**, com regras de negócio no domínio, persistência em PostgreSQL, e acesso à API protegido por **JWT** após login.

---

## 2. Stack técnica

| Camada | Tecnologia |
|--------|------------|
| Linguagem | Java 21 |
| Framework | Spring Boot 4.0.x |
| Web | Spring Web MVC |
| Persistência | Spring Data JPA + Hibernate |
| Base de dados | PostgreSQL |
| Migrações | Flyway (`spring-boot-starter-flyway` — obrigatório no Boot 4) |
| Segurança | Spring Security + JWT (JJWT 0.12) |
| Documentação API | Springdoc OpenAPI / Swagger UI |
| Build | Maven (`mvnw`) |

---

## 3. Requisitos antes de começar

| Requisito | Notas |
|-----------|--------|
| **JDK 21** | `java -version` deve mostrar 21 |
| **PostgreSQL** | Acessível em `localhost` (ou ajuste `DB_URL`) |
| **Base de dados** | Criar a base `petcarepro` (o utilizador precisa de permissão `CREATE` nas migrações) |
| **Docker** (opcional) | Só se quiser subir PostgreSQL com `docker compose` ou ativar `spring-boot-docker-compose` |

**Criar a base (exemplo, `psql` como `postgres`):**

```sql
CREATE DATABASE petcarepro;
```

**Credenciais por defeito no código** (pode alterar com variáveis de ambiente — ver secção 5):

- Utilizador: `postgres`  
- Senha: `postgres`  
- URL: `jdbc:postgresql://localhost:5432/petcarepro`

---

## 4. Estrutura do projeto (visão de módulos)

```
PetCarePro/
├── frontend/            # SPA React + TypeScript (UI PetCarePro — ver frontend/README.md)
├── src/main/java/pt...  # Back-end Java (estrutura por camadas abaixo)

pt.com.petcarepro
├── api/                 # Controllers REST, DTOs, exceções HTTP
├── application/         # Casos de uso (services) e portas (interfaces)
├── domain/              # Entidades de domínio, VOs, exceções de negócio
└── infrastructure/      # JPA, mappers, segurança JWT, config
```

- **Domínio rico:** `Cliente` e `Pet` concentram regras (ex.: desativar cliente só sem pets ativos).
- **Portas:** `ClienteRepositoryPort`, `PetRepositoryPort` — implementadas na infraestrutura (adaptadores JPA).
- **Mapeamento:** `ClienteDtoMapper` / `PetDtoMapper` (`api.mapper`) ligam DTO ↔ domínio; `ClientePersistenceMapper` / `PetPersistenceMapper` (`infrastructure.persistence.mapper`) ligam domínio ↔ entidades JPA.

---

## 5. Configuração (variáveis de ambiente)

Todas são **opcionais**; se não existirem, usam-se os valores por defeito em `application.properties`.

| Variável | Função | Exemplo |
|----------|--------|---------|
| `DB_URL` | JDBC URL | `jdbc:postgresql://localhost:5432/petcarepro` |
| `DB_USER` | Utilizador PostgreSQL | `postgres` |
| `DB_PASSWORD` | Senha PostgreSQL | `postgres` |
| `SECURITY_JWT_SECRET` | Segredo HMAC do JWT (≥ 32 caracteres em produção) | *(definir em prod)* |
| `SECURITY_JWT_EXPIRATION_MS` | Validade do token em ms | `86400000` (24 h) |
| `SPRING_DOCKER_COMPOSE_ENABLED` | `true` para o Spring subir o `docker-compose.yml` automaticamente (Docker tem de estar a correr) | `false` (padrão) |
| `APP_SEED_ADMIN` | `false` para não criar o utilizador seed `admin` ao arranque | `true` (padrão) |

**Opcional (SPA / browser):** em `application.properties`, definir `app.cors.allowed-origins` com uma ou mais origens separadas por vírgula (ex.: `http://localhost:3000`). Se não existir, CORS não é configurado.

**Ficheiro principal:** `src/main/resources/application.properties`.

---

## 6. Como subir o sistema (passo a passo)

### 6.1 Garantir PostgreSQL e a base `petcarepro`

1. Serviço PostgreSQL a escuta (porto típico **5432**).  
2. Base `petcarepro` criada.  
3. Utilizador com permissões sobre essa base.

### 6.2 Compilar e correr

Na raiz do repositório:

```bash
./mvnw.cmd clean compile    # Windows
./mvnw clean compile        # Linux/macOS
```

Arrancar a aplicação:

```bash
./mvnw.cmd spring-boot:run
```

**Sinal de sucesso nos logs:** linha contendo `Started PetCareProApplication` e, antes disso, mensagens do **Flyway** a aplicar migrações na primeira execução.

**Porta HTTP:** `8080` (alterável com `server.port`).

### 6.3 PostgreSQL só com Docker (opcional)

Na raiz existe `docker-compose.yml` (Postgres 16, utilizador/senha `postgres`/`postgres`, base `petcarepro`).

```bash
docker compose up -d
```

Depois arranque a aplicação como em 6.2 (com `DB_*` alinhados ou por defeito).

### 6.4 Integração Spring + Docker Compose (opcional)

Se quiser que o **Spring Boot** lance o Compose ao iniciar:

1. **Docker Desktop** (ou daemon Docker) a correr.  
2. Definir `SPRING_DOCKER_COMPOSE_ENABLED=true`.  

Por defeito está **desligado** para não falhar quando o Docker não está disponível.

---

## 7. Autenticação JWT (fluxo que o utilizador final segue)

1. **Login (sem token):**  
   `POST /api/v1/auth/login`  
   Corpo JSON: `{"username":"admin","password":"petcare123"}`  

2. **Resposta:** JSON com `accessToken`, `tokenType` (`Bearer`), `expiresIn`.

3. **Chamadas seguintes:** cabeçalho  
   `Authorization: Bearer <accessToken>`

4. **Utilizador seed** (criado na primeira execução se não existir na tabela `usuarios`):

   - Username: `admin`  
   - Password: `petcare123`  

   **Altere estas credenciais em produção** e use segredo JWT forte (`SECURITY_JWT_SECRET`).

---

## 8. Endpoints principais (resumo)

Prefixo base: **`http://localhost:8080`**

| Área | Métodos | Caminho (prefixo `/api/v1`) |
|------|---------|-----------------------------|
| Auth | POST | `/auth/login` |
| Clientes | POST, GET, PUT, PATCH | `/clientes`, `/clientes/{id}`, `/clientes/{id}/desativar`, `/clientes/{id}/reativar` |
| Pets | POST, GET, PUT, PATCH | `/pets`, `/pets/{id}` (PUT com corpo `PetUpdateRequest`), `/pets/cliente/{clienteId}`, `/pets/{id}/desativar`, `/pets/{id}/reativar` |

Rotas **públicas** (sem JWT): login, Swagger e OpenAPI.

Rotas **protegidas**: restantes — enviar `Authorization: Bearer …`.

**Exploração interativa:** abrir no browser:

- Swagger UI: `http://localhost:8080/swagger-ui.html`  
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

---

## 9. Base de dados e migrações

- Scripts Flyway em `src/main/resources/db/migration/` (`V1__…`, `V2__…`, `V3__…`).
- **`spring.jpa.hibernate.ddl-auto=validate`** — o Hibernate **não** cria tabelas; quem materializa o schema é o **Flyway**.
- Tabela de controlo: `flyway_schema_history`.

No **Spring Boot 4** é necessário o artefacto **`spring-boot-starter-flyway`** para a auto-configuração do Flyway (além do driver PostgreSQL e `flyway-database-postgresql`).

---

## 10. Testes automatizados

```bash
./mvnw.cmd test
```

Os testes usam **H2 em memória** e configuração em `src/test/resources/application.properties` (sem PostgreSQL, Flyway desligado, `ddl-auto=create-drop`).

**Testes E2E (Playwright)** na pasta `frontend/`: exercitam o browser contra o Vite com proxy para o Spring em `localhost:8080`. É necessário **PostgreSQL + back-end a correr** antes de `npm run test:e2e`. Ver [frontend/README.md](frontend/README.md).

---

## 11. Problemas frequentes (troubleshooting)

| Sintoma | Causa provável | O que fazer |
|---------|----------------|-------------|
| `password authentication failed` | Utilizador/senha ou `pg_hba.conf` | Ajustar `DB_USER` / `DB_PASSWORD` ou criar utilizador em PostgreSQL |
| `missing table [clientes]` | Flyway não correu | Confirmar dependência `spring-boot-starter-flyway`; ver logs Flyway ao arranque |
| Erro ao ligar ao Docker / pipe | Docker Compose automático sem Docker | Manter `SPRING_DOCKER_COMPOSE_ENABLED=false` ou iniciar Docker Desktop |
| Porta 5432 em uso | Outro Postgres ou outro serviço | Parar o serviço conflituoso ou mudar porta no Compose / `DB_URL` |
| 401 nas APIs | Falta ou token inválido | Fazer login e enviar `Authorization: Bearer …` |

---

## 12. Guia para engenharia de prompts (IA e automação)

Use esta secção como **contrato** ao pedir a uma IA para operar ou estender o projeto.

### 12.1 Objetivo do sistema (para incluir em prompts)

> API REST PetCarePro em Spring Boot 4 + Java 21; PostgreSQL + Flyway; JWT; domínio em `pt.com.petcarepro.domain`; API versionada em `/api/v1`.

### 12.2 Ordem mínima de execução (checklist)

1. JDK 21 instalado.  
2. PostgreSQL com base `petcarepro`.  
3. Variáveis `DB_*` se não usar `postgres`/`postgres`.  
4. `mvnw spring-boot:run` na raiz.  
5. `POST /api/v1/auth/login` → obter `accessToken`.  
6. Chamadas com `Authorization: Bearer <token>`.

### 12.3 Inputs nomeados (para prompts estruturados)

- **Base URL:** `http://localhost:8080`  
- **Credenciais DB por defeito:** `DB_USER=postgres`, `DB_PASSWORD=postgres`, `DB_URL=jdbc:postgresql://localhost:5432/petcarepro`  
- **Login API:** `username` + `password` no JSON do `/api/v1/auth/login`  
- **Segurança:** cabeçalho `Authorization: Bearer <jwt>` para endpoints protegidos  

### 12.4 Saídas esperadas

- Logs: `Started PetCareProApplication`.  
- Login: JSON com `accessToken`, `tokenType`, `expiresIn`.  
- Erros de negócio/validação: frequentemente **RFC 7807** (`application/problem+json`) via `GlobalExceptionHandler`.

### 12.5 Restrições úteis para não “alucinar” código

- Pacote raiz: **`pt.com.petcarepro`**.  
- Não remover **`spring-boot-starter-flyway`** no Boot 4 se quiser migrações ao arranque.  
- Não expor segredos reais no Git; usar env em produção.

---

## 13. Licença e projeto Maven

- **groupId:** `pt.com.projeto`  
- **artifactId:** `PetCarePro`  
- **version:** `0.0.1-SNAPSHOT`  

---

*Última atualização alinhada ao estado do repositório (Spring Boot 4, Flyway starter, JWT, PostgreSQL).*
