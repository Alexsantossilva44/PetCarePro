# PetCarePro — Front-end

SPA **React + TypeScript** alinhada ao contrato descrito em `../docs/PROMPT_FRONTEND_PETCAREPRO_COMPLETO.md`.

## Requisitos

- Node.js 20+
- Back-end PetCarePro a correr (por defeito `http://localhost:8080`)

## Configuração

Copie `.env.example` para `.env`:

```env
VITE_API_BASE_URL=
```

- **Vazio:** em desenvolvimento o Vite faz **proxy** de `/api` → `http://localhost:8080` (ver `vite.config.ts`).
- **Preenchido:** URL absoluta do servidor (ex.: `http://localhost:8080`), sem barra final.

**CORS:** no back-end, defina `app.cors.allowed-origins` com `http://localhost:5173` (ou a porta do `npm run dev`) se não usar só o proxy.

## Instalação e desenvolvimento

```bash
npm install
npm run dev
```

Abrir `http://localhost:5173`. Login seed documentado no README do back-end: `admin` / `petcare123`.

## Testes E2E (Playwright)

Os testes estão em `tests/e2e/` e usam o navegador contra o front-end (proxy `/api` → back-end).

### Pré-requisitos

1. **PostgreSQL** com base `petcarepro` e migrações Flyway aplicadas (arranque normal do Spring).
2. **Back-end** na raiz do repositório: `./mvnw.cmd spring-boot:run` (porta **8080**).
3. Utilizador seed **`admin`** / **`petcare123`** disponível (comportamento por defeito com `APP_SEED_ADMIN`).

O Playwright **arranca o Vite** automaticamente (`npm run dev`) através de `playwright.config.ts`, salvo em CI ou se já existir um servidor em `localhost:5173` (`reuseExistingServer`).

### Primeira instalação dos browsers

Após `npm install`:

```bash
npx playwright install chromium
```

### Variáveis opcionais

Ver `.env.e2e.example`. Pode copiar para `.env.e2e` e carregar manualmente, ou exportar:

| Variável | Significado |
|----------|-------------|
| `E2E_BASE_URL` | URL do front (por defeito `http://localhost:5173`) |
| `E2E_USER` | Utilizador de teste (por defeito `admin`) |
| `E2E_PASSWORD` | Senha (por defeito `petcare123`) |

### Comandos

| Comando | Descrição |
|---------|-----------|
| `npm run test:e2e` | Executa todos os testes E2E |
| `npm run test:e2e:ui` | Modo interativo (Playwright UI) |
| `npm run test:e2e:headed` | Com janela do browser visível |

Relatório HTML: pasta `playwright-report/` após a execução.

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção em `dist/` |
| `npm run preview` | Pré-visualizar o build |
| `npm run lint` | ESLint |
| `npm run test:e2e` | Playwright (ver secção acima) |

## Estrutura (resumo)

- `src/api/` — Axios, tipos espelhados do Java, chamadas REST
- `src/schemas/` — Zod + mensagens alinhadas ao backend
- `src/pages/` — Ecrãs (login, cadastro stub, clientes, pets)
- `src/components/` — Layout e UI (estilo Shadcn/Tailwind)
- `tests/e2e/` — Testes Playwright (`auth.spec.ts`, `smoke.spec.ts`)
