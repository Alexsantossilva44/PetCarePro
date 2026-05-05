/** RFC 7807 / Spring ProblemDetail */
export type ApiProblem = {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  /** Extensão Spring: mapa campo → mensagem (validação) */
  erros?: Record<string, string>;
};

export type TokenResponse = {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
};

export type LoginRequest = {
  username: string;
  password: string;
};

export type RegisterRequest = {
  nome: string;
  email: string;
  senha: string;
};

export type EnderecoRequest = {
  logradouro?: string | null;
  numero?: string | null;
  complemento?: string | null;
  bairro?: string | null;
  cidade: string;
  estado: string;
  cep?: string | null;
};

export type ClienteRequest = {
  primeiroNome: string;
  sobrenome: string;
  cpf: string;
  email: string;
  telefone: string;
  endereco: EnderecoRequest | null;
};

export type EnderecoResponse = {
  logradouro: string | null;
  numero: string | null;
  complemento: string | null;
  bairro: string | null;
  cidade: string | null;
  estado: string | null;
  cep: string | null;
};

export type PetResumoResponse = {
  id: string;
  nome: string;
  especie: Especie;
  sexo: Sexo;
  idadeAnos: number;
  ativo: boolean;
};

export type ClienteResponse = {
  id: string;
  primeiroNome: string;
  sobrenome: string;
  nomeCompleto: string;
  cpf: string;
  email: string;
  telefone: string;
  endereco: EnderecoResponse | null;
  ativo: boolean;
  pets: PetResumoResponse[];
  criadoEm: string;
};

export const ESPECIES = [
  "CACHORRO",
  "GATO",
  "PASSARO",
  "REPTIL",
  "ROEDOR",
  "OUTRO",
] as const;
export type Especie = (typeof ESPECIES)[number];

export const SEXOS = ["MACHO", "FEMEA", "NAO_INFORMADO"] as const;
export type Sexo = (typeof SEXOS)[number];

export type PetRequest = {
  clienteId: string;
  nome: string;
  especie: Especie;
  sexo: Sexo | null;
  dataNascimento: string | null;
  pesoKg: number | null;
  corPelagem: string | null;
  racaId: string | null;
};

export type PetUpdateRequest = {
  nome: string;
  pesoKg: number | null;
  corPelagem: string | null;
  racaId: string | null;
};

export type PetResponse = {
  id: string;
  clienteId: string;
  nome: string;
  especie: Especie;
  sexo: Sexo;
  dataNascimento: string | null;
  idadeAnos: number;
  filhote: boolean;
  pesoKg: number | string | null;
  pesoFormatado: string | null;
  racaId: string | null;
  corPelagem: string | null;
  ativo: boolean;
  criadoEm: string;
};
