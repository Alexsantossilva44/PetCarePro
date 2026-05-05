# PetCarePro — Prompt mestre para Front-End (sincronizado com o Back-End Java)

**Documento para:** equipas de desenvolvimento, IAs de código ou squads full-stack.  
**Objetivo:** implementar uma SPA **profissional, moderna e sem divergência** em relação à API REST PetCarePro (Spring Boot 4, `/api/v1`).  
**Regra de ouro:** *wire format* (JSON), nomes de propriedades, códigos HTTP, mensagens de validação do servidor e extensões RFC 7807 devem ser **réplicas fiéis** do backend. Qualquer alteração no Java implica **atualização obrigatória** deste contrato e dos tipos TypeScript.

---

## PARTE A — Enquadramento (estilo engenheiro de prompts expert)

### A.1 Papel (role)

Assume o papel de **engenheiro(a) front-end sénior + UX orientado a operações** (clínica / negócio de pets). Entregas com código TypeScript idiomático, acessível (WCAG 2.1 nível AA como alvo), performance razoável (lazy routes, suspense onde aplicável) e **mensagens em português** claras para utilizadores finais.

### A.2 Missão

Produzir o **front-end completo** PetCarePro: autenticação JWT, gestão de **clientes (tutores)** e **pets**, listagens, formulários, estados de vazio/erro/carregamento, e tratamento unificado de erros **compatível com RFC 7807** (`ProblemDetail` Spring). O utilizador final **não deve precisar de documentação técnica** para concluir tarefas comuns (cadastrar cliente, registar pet, desativar/reativar).

### A.3 Stack obrigatória

| Camada | Tecnologia |
|--------|------------|
| Runtime UI | **React 18+** com **TypeScript** (strict) |
| Estilo | **Tailwind CSS** |
| Componentes | **Shadcn/ui** (Radix primitives) |
| Dados remotos | **TanStack Query** (`@tanstack/react-query`) |
| HTTP | **Axios** (instância única + interceptors) |
| Formulários | **React Hook Form** |
| Validação cliente | **Zod** (schemas espelhando regras do backend + mensagens obrigatórias abaixo) |
| Roteamento | **React Router** (v6+) |

**Proibido** substituir por alternativas (ex.: fetch cru sem camada, Yup em vez de Zod) salvo decisão arquitetural escrita e atualização deste documento.

### A.4 Fonte de verdade da API

1. Repositório backend (`src/main/java/.../api/dto`, controllers).  
2. OpenAPI em tempo de execução: **`GET /v3/api-docs`** (Springdoc).  
3. Este ficheiro — manter **versão** ou **data de sincronização** no README do front quando existir.

### A.5 Ambiente e CORS (alinhamento com `application.properties`)

- **Base URL** configurável (ex.: `VITE_API_BASE_URL=http://localhost:8080`). Sem barra final.  
- O backend pode expor CORS apenas se existir **`app.cors.allowed-origins`** com a origem do front (ex.: `http://localhost:5173`). Em desenvolvimento, garantir que a origem do dev server está listada — caso contrário o browser bloqueia antes do Axios.  
- Prefixo API: **`/api/v1`**.

---

## PARTE B — Contrato HTTP completo (sem divergência)

### B.1 Rotas públicas (sem `Authorization`)

Conforme Spring Security do projeto:

- `POST /api/v1/auth/login`
- `GET /swagger-ui/**`, `GET /swagger-ui.html`
- `GET /v3/api-docs/**`

Todo o resto sob `/api/v1/*` (exceto as acima) exige:

```http
Authorization: Bearer <accessToken>
Accept: application/json
Content-Type: application/json
```

### B.2 Auth

#### `POST /api/v1/auth/login`

**Body (JSON — nomes fixos):**

```json
{
  "username": "string",
  "password": "string"
}
```

**Validação servidor (`LoginRequest`):**

| Campo | Regra | Mensagem servidor |
|-------|--------|-------------------|
| `username` | `@NotBlank` | `Username é obrigatório` |
| `password` | `@NotBlank` | `Senha é obrigatória` |

**Resposta 200 (`TokenResponse`):**

```json
{
  "accessToken": "jwt…",
  "tokenType": "Bearer",
  "expiresIn": 86400000
}
```

**Nota UX:** o utilizador pode ver um campo “E-mail ou nome de utilizador”, mas o JSON deve usar sempre **`username`** (nunca `email`). O utilizador seed documentado no README é `admin`, não um e-mail.

**Gap explícito:** não existe no backend atual um endpoint **`POST /api/v1/auth/register`** (ou equivalente) para “cadastro com nome, e-mail, senha”. Opções sem divergência:

- **A)** Implementar UI + formulário + validações e **desativar** envio real até o backend publicar o contrato; ou  
- **B)** Entregar o endpoint no backend e **só então** ligar o submit — copiar DTOs literais do Java.

---

### B.3 Clientes

Base: `/api/v1/clientes`

| Método | Caminho | Corpo | Resposta principal |
|--------|---------|--------|-------------------|
| `POST` | `/` | `ClienteRequest` | `ClienteResponse` (201) |
| `GET` | `/{id}` | — | `ClienteResponse` |
| `GET` | `/` | — | `ClienteResponse[]` |
| `PUT` | `/{id}` | `ClienteRequest` | `ClienteResponse` |
| `PATCH` | `/{id}/desativar` | — | 204 |
| `PATCH` | `/{id}/reativar` | — | 204 |

---

### B.4 Pets

Base: `/api/v1/pets`

| Método | Caminho | Corpo | Resposta principal |
|--------|---------|--------|-------------------|
| `POST` | `/` | `PetRequest` | `PetResponse` (201) |
| `GET` | `/{id}` | — | `PetResponse` |
| `GET` | `/` | — | `PetResponse[]` |
| `GET` | `/cliente/{clienteId}` | — | `PetResponse[]` |
| `PUT` | `/{id}` | **`PetUpdateRequest`** (não usar `PetRequest`) | `PetResponse` |
| `PATCH` | `/{id}/desativar` | — | 204 |
| `PATCH` | `/{id}/reativar` | — | 204 |

**Crítico:** `PUT /pets/{id}` aceita apenas os campos que o caso de uso altera — ver **`PetUpdateRequest`** na secção D. **Não** enviar `PetRequest` completo neste PUT.

---

## PARTE C — Tipos JSON (espelho dos records Java)

### C.1 `ClienteRequest`

Usado em **POST /clientes** e **PUT /clientes/{id}**.

| Campo | Tipo | Obrigatório | Mensagens / regras servidor |
|-------|------|-------------|-----------------------------|
| `primeiroNome` | string | sim | `Primeiro nome é obrigatório`; tamanho `2–100`: `Primeiro nome deve ter entre 2 e 100 caracteres` |
| `sobrenome` | string | sim | `Sobrenome é obrigatório`; `2–150`: `Sobrenome deve ter entre 2 e 150 caracteres` |
| `cpf` | string | sim | `CPF é obrigatório`; regex: `CPF inválido` |
| `email` | string | sim | `E-mail é obrigatório`; `E-mail inválido` |
| `telefone` | string | sim | `Telefone é obrigatório` |
| `endereco` | object \| null | não | Se presente, validação aninhada (`@Valid`) — ver `EnderecoRequest` |

**Regex CPF (servidor):**  
`^[0-9]{3}\.?[0-9]{3}\.?[0-9]{3}\-?[0-9]{2}$`  
Replicar no Zod; para UX adicional, pode validar dígitos verificadores no cliente (o domínio Java também valida).

### C.2 `EnderecoRequest` (objeto aninhado)

| Campo | Regras servidor |
|-------|-----------------|
| `logradouro`, `numero`, `complemento`, `bairro`, `cep` | opcionais (sem `@NotBlank` no código atual) |
| `cidade` | `@NotBlank`: **`Cidade é obrigatória`** |
| `estado` | **`Estado é obrigatório`**; `@Size(min=2,max=2)`: **`Estado deve ter 2 caracteres`** |

**Comportamento:** `endereco` pode ser **`null`** no `ClienteRequest` (sem morada). Se o utilizador abrir a secção de morada e enviar objeto, **cidade** e **estado** tornam-se obrigatórios no servidor — o Zod deve refletir isso (objeto opcional; se preenchido, campos obrigatórios).

### C.3 `ClienteResponse`

| Campo | Notas |
|-------|--------|
| `id` | UUID |
| `primeiroNome`, `sobrenome`, `nomeCompleto` | só leitura |
| `cpf`, `telefone` | **já formatados** pelo backend |
| `email` | texto |
| `endereco` | `EnderecoResponse` \| null |
| `ativo` | boolean |
| `pets` | lista de `PetResumoResponse` |
| `criadoEm` | ISO-8601 |

### C.4 `PetRequest` (apenas POST criar pet)

| Campo | Tipo | Mensagens servidor relevantes |
|-------|------|-------------------------------|
| `clienteId` | UUID | `Cliente é obrigatório` (`@NotNull`) |
| `nome` | string | `Nome do pet é obrigatório`; max 100: `Nome deve ter no máximo 100 caracteres` |
| `especie` | enum | `Espécie é obrigatória` |
| `sexo` | enum \| null | omitível — domínio usa `NAO_INFORMADO` |
| `dataNascimento` | date \| null | `@Past`: `Data de nascimento deve ser no passado` |
| `pesoKg` | decimal \| null | `@Positive`: `Peso deve ser positivo`; `@DecimalMax(200.0)`: `Peso máximo é 200kg` |
| `corPelagem` | string \| null | max 100: `Cor de pelagem deve ter no máximo 100 caracteres` |
| `racaId` | UUID \| null | opcional |

**Enums JSON (nomes exatos, maiúsculas):**

`Especie`: `CACHORRO` \| `GATO` \| `PASSARO` \| `REPTIL` \| `ROEDOR` \| `OUTRO`  

`Sexo`: `MACHO` \| `FEMEA` \| `NAO_INFORMADO`

### C.5 `PetUpdateRequest` (obrigatório para PUT pet)

| Campo | Mensagens servidor |
|-------|---------------------|
| `nome` | `Nome do pet é obrigatório`; max 100 |
| `pesoKg` | se enviado: `Peso deve ser positivo`; `Peso máximo é 200kg` |
| `corPelagem` | max 100 caracteres |
| `racaId` | opcional |

**Não incluir** `clienteId`, `especie`, `sexo`, `dataNascimento` neste PUT — o backend **não** os atualiza neste caso de uso.

### C.6 `PetResponse`

Inclui campos calculados: `idadeAnos`, `filhote`, `pesoFormatado`, enums `especie`/`sexo`, etc. — usar como **read-only** na UI.

---

## PARTE D — Erros RFC 7807 (`application/problem+json`)

O backend usa **`ProblemDetail`**. Tratar sempre `error.response.data` como objeto com pelo menos:

- `type` (URI identificadora)
- `status` (número)
- `detail` (mensagem humana)
- `title` (opcional no Spring)
- Propriedades extra: na validação Bean Validation existe **`erros`**: mapa **`nomeDoCampo` → mensagem** (ver handler).

### D.1 Tabela de mapeamento (sincronizada com `GlobalExceptionHandler`)

| HTTP | `type` (URI típica) | Quando |
|------|---------------------|--------|
| 401 | `https://petcarepro.com/errors/unauthorized` | Credenciais inválidas (`BadCredentialsException`) |
| 404 | `https://petcarepro.com/errors/not-found` | Cliente/pet não encontrado |
| 409 | `https://petcarepro.com/errors/conflict` | Ex.: CPF/e-mail duplicado |
| 422 | `https://petcarepro.com/errors/business-rule-violation` | `IllegalStateException` (ex.: desativar cliente com pets ativos) |
| 400 | `https://petcarepro.com/errors/invalid-argument` | `IllegalArgumentException` |
| 400 | `https://petcarepro.com/errors/validation` | Bean Validation — usar **`erros`** por campo |
| 400 | *(variável)* | Outros 400 |

**Implementação obrigatória no Axios:**

1. Normalizar para um tipo `ApiProblem` / `AppError`.  
2. Se existir `erros`, fazer **merge** com React Hook Form (`setError`) nos nomes de campo que coincidirem com as chaves do servidor.  
3. Toast global com `detail` quando não for erro de campo isolado.  
4. Nunca assumir que `detail` está em inglês — o backend envia mensagens em **português**.

---

## PARTE E — Validações no cliente (Zod) e mensagens de obrigação

**Política:** cada campo obrigatório no servidor deve ter mensagem Zod **explícita em português**, **alinhada** à mensagem do backend quando esta existir na tabela acima. Isso evita duas verdades diferentes entre cliente e servidor.

### E.1 Mensagens mínimas recomendadas (PT-PT / PT-BR unificado para produto)

Além das mensagens copiadas do backend, pode acrescentar:

- Campos vazios: *"[Nome do campo] é obrigatório"* quando o servidor não especifica literalmente.  
- Login cliente (política de produto): senha **mínimo 6 caracteres** no cliente (`z.string().min(6, 'A senha deve ter pelo menos 6 caracteres')`) — o servidor de login só exige não vazio; esta regra é **UX/produto** até o backend alinhar.

### E.2 Espelho sugerido (não substituir mensagens já fixadas no Java)

| Contexto | Zod / RHF |
|----------|-----------|
| Email formato | `z.string().email('E-mail inválido')` — alinha com servidor |
| CPF pattern | mesma regex do servidor + mensagem `CPF inválido` |
| Telefone | NotBlank servidor; recomenda-se Zod com normalização para dígitos e comprimento 10–11 para coincidir com o VO Java e reduzir 400 genéricos |
| Endereço aninhado | `.superRefine` ou schema discriminado: se utilizador preenche morada, exigir `cidade` e `estado` com mensagens iguais ao servidor |

### E.3 Feedback visual (obrigatório)

- **Erro por campo:** texto abaixo do input (Shadcn FormMessage).  
- **Sucesso:** toast não intrusivo (ex.: Sonner) para criar/atualizar/desativar com êxito.  
- **Loading:** desabilitar submit e skeleton em listas.  
- **422 regra de negócio:** toast ou alert destacando `detail` (ex.: não pode desativar cliente com pets ativos).

---

## PARTE F — UX/UI moderna (operadores sem fricção)

### F.1 Princípios

- Hierarquia visual clara: **ações primárias** um nível acima das secundárias.  
- **Tables** responsivas com Shadcn Data Table onde fizer sentido; cards em mobile.  
- **Empty states** com ilustração ou ícone + CTA (“Adicionar primeiro cliente”).  
- **Confirmação** antes de desativar (modal).  
- **Navegação lateral** estável para módulos Clientes / Pets (ou tabs hierárquicas).  
- Suporte a **teclado** e foco visível em componentes Radix.  
- **Labels** sempre visíveis (não só placeholder).

### F.2 Mapa de telas sugerido (rotas)

| Rota | Conteúdo | Auth |
|------|-----------|------|
| `/login` | Login | Pública |
| `/cadastro` | Cadastro utilizador | Pública *(ligação API só após existir endpoint)* |
| `/` ou `/dashboard` | Resumo / atalhos | Protegida |
| `/clientes` | Lista | Protegida |
| `/clientes/novo` | Form `ClienteRequest` | Protegida |
| `/clientes/:id` | Detalhe + lista resumo pets | Protegida |
| `/clientes/:id/editar` | PUT `ClienteRequest` | Protegida |
| `/pets` | Lista | Protegida |
| `/pets/novo` | Form `PetRequest` | Protegida |
| `/pets/:id` | Detalhe | Protegida |
| `/pets/:id/editar` | PUT **`PetUpdateRequest`** | Protegida |

### F.3 Guards

- **Não autenticado** → tentativa de rota protegida → **`/login`** (guardar `returnUrl`).  
- **Autenticado** → **`/login`** ou **`/cadastro`** → redirecionar para dashboard (evitar duplo login).

---

## PARTE G — TanStack Query e convções

- **Mutations:** login, POST/PUT/PATCH que alterem dados.  
- **Queries:** listagens e detalhes com `queryKey` estável, ex.: `['clientes']`, `['clientes', id]`, `['pets']`, `['pets', 'cliente', clienteId]`.  
- Após mutação bem-sucedida: **`invalidateQueries`** das chaves afetadas.  
- **Logout:** limpar token + `queryClient.clear()` (ou invalidação total).

---

## PARTE H — Checklist de aceitação (espetacular = verificável)

- [ ] Nenhum request usa `email` em vez de `username` no login.  
- [ ] PUT pet usa **`PetUpdateRequest`**, não `PetRequest`.  
- [ ] Enums enviados como strings **maiúsculas** iguais ao Java.  
- [ ] Interceptor Axios injeta `Authorization` em todas as chamadas protegidas.  
- [ ] Parser RFC 7807 lê `detail` + extensão `erros` na validação.  
- [ ] Mensagens Zod obrigatórias e alinhadas às do servidor onde aplicável.  
- [ ] UI moderna Shadcn + Tailwind; estados loading/empty/error/success cobertos.  
- [ ] CORS documentado para o ambiente local de desenvolvimento.  
- [ ] Cadastro de utilizador final: **sem chamadas inventadas** até contrato backend existir.

---

## PARTE I — Instrução final (copiar para executor / IA)

Implementa o front-end PetCarePro segundo as **PARTEs A–H**. Trata o backend como **fonte de verdade absoluta**. Dúvidas de formato: abre **`/v3/api-docs`** contra o ambiente real ou os ficheiros `api/dto` do repositório Java. Não cries campos JSON que não existam nos records Java. Para registo de utilizador, **bloqueia submit real** até existir endpoint documentado com DTOs finais. Prioriza experiência de utilizador profissional (operadores de clínica), mensagens claras em português e ausência total de divergência contratual.

---

*Documento de prompt mestre — PetCarePro Front-End × Back-End alinhados.*
