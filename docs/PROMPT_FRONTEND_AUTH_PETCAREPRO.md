# Prompt de implementação — Front-end PetCarePro (autenticação e shell da aplicação)

> **Âmbito completo (clientes, pets, contratos, UI):** ver **[`PROMPT_FRONTEND_PETCAREPRO_COMPLETO.md`](./PROMPT_FRONTEND_PETCAREPRO_COMPLETO.md)** — documento mestre para o sistema inteiro.

**Versão do contrato backend referenciada:** Spring Boot 4, API sob `/api/v1`. Qualquer alteração em DTOs, caminhos ou códigos HTTP no Java **obriga** atualização deste prompt e dos tipos TypeScript em lockstep (**zero divergência**).

---

## 1. Papel e resultado esperado

Atua como **desenvolvedor(a) front-end sénior**. Implementa o **módulo de autenticação e navegação protegida** da aplicação PetCarePro, consumindo exclusivamente a API REST existente, com **stack fixa**, **tratamento de erros RFC 7807** alinhado ao `GlobalExceptionHandler` do backend, e **validações de formulário** (React Hook Form + Zod) coerentes com as regras abaixo.

**Resultado entregável:** rotas e telas separadas para cadastro e login, fluxo de token JWT, guards de rota, cliente HTTP configurável por ambiente, e associação explícita dos dados da sessão ao utilizador autenticado (identidade disponível para TanStack Query / contexto).

---

## 2. Stack obrigatória (padrão produto)

| Área | Tecnologia |
|------|------------|
| UI | React + **TypeScript** |
| Estilo | **Tailwind CSS** |
| Componentes | **Shadcn/ui** |
| Dados remotos | **TanStack Query** (`@tanstack/react-query`) |
| HTTP | **Axios** |
| Formulários | **React Hook Form** |
| Schema / validação cliente | **Zod** |

Sem substituir por bibliotecas equivalentes salvo decisão explícita de arquitetura documentada.

---

## 3. Contrato da API (fonte de verdade — não inventar campos)

### 3.1 Base URL

- Configurável por variável de ambiente (ex.: `VITE_API_BASE_URL` ou equivalente), **sem** barra final.
- Prefixo global dos recursos: **`/api/v1`**.

### 3.2 Login (existente no backend)

| Item | Valor |
|------|--------|
| Método e caminho | `POST /api/v1/auth/login` |
| Auth | Nenhuma |
| Corpo JSON (**obrigatório**) | `{ "username": string, "password": string }` |

**Regra de não divergência:** o backend usa **`username`**, não `email`. O formulário na UI pode ter um único campo etiquetado “E-mail” ou “E-mail ou utilizador”, mas o payload Axios deve enviar **`username`** com o valor introduzido (string). Não enviar `email` no JSON deste endpoint.

**Resposta 200** (`TokenResponse`): conforme backend atual:

```json
{
  "accessToken": "<jwt>",
  "tokenType": "Bearer",
  "expiresIn": 86400000
}
```

Armazenar o token de forma consistente com a estratégia escolhida (ver secção 7) e enviar nas chamadas protegidas:

`Authorization: Bearer <accessToken>`

### 3.3 Registo de novo utilizador (cadastro com nome, e-mail, senha)

**Estado do backend na referência atual:** não existe endpoint público documentado equivalente a “sign-up” (apenas seed/admin no servidor). Para manter **zero divergência**:

1. **Antes de codar chamadas reais:** confirmar no OpenAPI (`GET /v3/api-docs`) ou no código Java se já existe `POST` de registo (ex.: `/api/v1/auth/register`).
2. Se **ainda não existir**:
   - Implementar as **telas e formulários** (nome, e-mail, senha), validação Zod e UX de sucesso/erro **sem** inventar URL ou formato de payload.
   - Extrair tipos TypeScript e função `register()` como **stub** ou detrás de **feature flag**, até o backend publicar o contrato final — altura em que se atualiza **uma única fonte** (`openapi.json` ou este doc + tipos gerados).
3. Quando o backend existir, o corpo e o caminho devem ser **copiados literalmente** da especificação; qualquer mudança no Java replica-se aqui no mesmo PR.

(Não assumir que `username` = e-mail no registo até o contrato o dizer.)

### 3.4 Rotas protegidas do domínio (clientes, pets, …)

Todas exceto login/registo/swagger seguem o mesmo padrão: cabeçalho `Authorization: Bearer …`. Atualizar TanStack Query ao mudar tokens ou logout.

---

## 4. Erros — RFC 7807 (`application/problem+json`)

O backend devolve **`ProblemDetail`** (Spring). O cliente Axios deve:

1. Aceitar `Content-Type` `application/problem+json` (ou JSON compatível).
2. Mapear para um tipo TypeScript com pelo menos: `type` (URI), `title` (opcional no Spring), `status`, `detail`, `instance` (opcional), **e extensões**.

Casos concretos já observados no backend:

| Situação | HTTP | `type` (exemplo) | Notas |
|----------|------|------------------|--------|
| Credenciais inválidas | 401 | `https://petcarepro.com/errors/unauthorized` | `detail` ex.: "Credenciais inválidas" |
| Validação Bean Validation | 400 | `https://petcarepro.com/errors/validation` | Extensão **`erros`**: mapa `campo → mensagem` |
| Conflito (ex.: cliente duplicado) | 409 | `https://petcarepro.com/errors/conflict` | — |
| Não encontrado | 404 | `https://petcarepro.com/errors/not-found` | — |
| Regra de negócio | 422 | `https://petcarepro.com/errors/business-rule-violation` | — |
| Argumento inválido | 400 | `https://petcarepro.com/errors/invalid-argument` | — |

**Implementação obrigatória:**

- Interceptor ou wrapper Axios que, em `error.response`, se existir `data` com `detail`, propaga um **`AppError`** (ou nome equivalente) utilizável nas telas.
- Para `status === 400` e `type` de validação, **priorizar mensagens por campo** vindas de `erros` para ligar ao React Hook Form (`setError` por campo quando o nome do campo coincidir).
- Mensagem global (toast ou alert Shadcn): `detail` ou mensagem genérica se o corpo não for Problem JSON.

Se o backend alterar URIs `type` ou nomes de extensões, **atualizar o parser** no mesmo PR que mudar o Java.

---

## 5. Telas e rotas (separadas)

Implementar **rotas distintas** (ex.: React Router v6+):

| Rota sugerida | Finalidade |
|---------------|------------|
| `/login` | Formulário **login**: credenciais alinhadas ao `LoginRequest` (UI pode mostrar “e-mail ou utilizador” → envia `username`). |
| `/cadastro` | Formulário **cadastro** de utilizador: nome, e-mail, senha — conforme contrato quando existir no backend (ver 3.3). |
| `/` ou `/app/...` | Área autenticada (dashboard placeholder ou home). |

### 5.1 Guardas de navegação (regra de produto)

Interpretação correta do requisito de segurança de navegação:

- **Utilizador não autenticado** que tenta aceder a rotas privadas → **redirecionar para `/login`**, preservando URL de retorno se fizer sentido (`state` ou query `redirect`).
- **Utilizador autenticado** que tenta aceder a `/login` ou `/cadastro` → **redirecionar para a área autenticada** (ex.: home), para não expor fluxos de entrada redundantes.

(A frase “apenas autenticados redirecionados para o login” é ambígua; a política acima é a standard — aplicar esta.)

### 5.2 Associação dos dados do sistema ao utilizador autenticado

- Disponibilizar **contexto de autenticação** (React Context ou store mínimo) com: token (ou referência), `expiresIn` / expiração calculada, e **identidade** derivada do JWT **se** fizer decode seguro no cliente (claims como `sub`/username) **apenas para UI**, sem duplicar regras de autorização no servidor.
- Todas as queries TanStack que chamam `/api/v1/clientes`, `/api/v1/pets`, etc., devem usar o cliente Axios que injeta `Authorization` automaticamente.
- Logout: limpar estado, invalidar queries (`queryClient.clear()` ou equivalente) e remover token do armazenamento.

---

## 6. Validações de formulário (Zod + feedback visual)

Aplicar **no cliente** (além do que o servidor validar):

| Campo / contexto | Regra |
|------------------|--------|
| E-mail (quando existir no formulário) | Formato válido (regex ou `z.string().email()`). |
| Senha | **Mínimo 6 caracteres** (`z.string().min(6, …)`). |
| Campos obrigatórios | Coerentes com o DTO backend quando existir endpoint. |

**Feedback visual:**

- Shadcn: `Form`, `FormField`, mensagens de erro por campo.
- Toasts (Shadcn Sonner ou equivalente) para sucesso global (login ok, cadastro ok) e erros não mapeados por campo.
- Estados de loading nos botões durante mutações TanStack Query.

**Nota:** o login no backend exige `username` e `password` não vazios; a política de senha mínima de 6 caracteres é **front-only** até o backend passar a validar o mesmo — não contradizer mensagens de erro do servidor (RFC 7807 tem prioridade para `detail`/`erros`).

---

## 7. Axios + TanStack Query (padrões)

- **Instância Axios** base com `baseURL`, timeout razoável, headers `Accept: application/json`, `Content-Type: application/json`.
- **Request interceptor:** anexar `Authorization` quando houver sessão.
- **Response interceptor:** normalizar falhas para RFC 7807.
- **TanStack Query:** `useMutation` para login (e registo quando existir); `useQuery` para dados do domínio com `enabled: !!isAuthenticated` quando aplicável.
- Chave de query namespaced por recurso (`['clientes']`, `['pets', clienteId]`).

---

## 8. Checklist de aceitação (QA)

- [ ] Login envia exatamente `{ username, password }` para `POST /api/v1/auth/login`.
- [ ] Resposta de sucesso lê `accessToken`, `tokenType`, `expiresIn` conforme `TokenResponse`.
- [ ] Requisições subsequentes usam `Authorization: Bearer …`.
- [ ] Erro 401 login mostra mensagem a partir de `detail` do Problem JSON.
- [ ] Erro 400 validação reparte `erros` por campo quando possível.
- [ ] Rotas privadas redirecionam não autenticados para `/login`; autenticados não ficam presos em `/login`.
- [ ] Cadastro: UI completa; chamada real só após contrato backend ou stub documentado.
- [ ] Nenhum tipo TypeScript contradiz o JSON real dos DTOs Java atuais.

---

## 9. Instrução final ao executor (IA ou humano)

Segue este documento como **contrato**. Qualquer dúvida de formato abre o **OpenAPI** em `/v3/api-docs` contra o ambiente real ou o repositório Java. Não antecipar campos de registo até existirem no backend — mantém **zero divergência** entre wire format e tipos TypeScript.

---

*Documento gerado para alinhamento Front-end PetCarePro × API REST existente.*
