import { isAxiosError } from "axios";
import type { ApiProblem } from "@/api/types";

export type ParsedApiError = {
  message: string;
  fieldErrors: Record<string, string>;
  status?: number;
  type?: string;
};

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

function isApiProblem(data: unknown): data is ApiProblem {
  if (!isRecord(data)) return false;
  return (
    typeof data.detail === "string" ||
    typeof data.status === "number" ||
    typeof data.type === "string"
  );
}

/** Extrai mensagem e erros por campo a partir de RFC 7807 / ProblemDetail Spring */
export function parseApiError(error: unknown): ParsedApiError {
  const fallback: ParsedApiError = {
    message: "Ocorreu um erro inesperado.",
    fieldErrors: {},
  };

  if (!isAxiosError(error)) {
    if (error instanceof Error) return { ...fallback, message: error.message };
    return fallback;
  }

  const status = error.response?.status;
  const data = error.response?.data;

  if (isApiProblem(data)) {
    const fieldErrors: Record<string, string> = {};
    if (data.erros && isRecord(data.erros)) {
      for (const [k, v] of Object.entries(data.erros)) {
        if (typeof v === "string") fieldErrors[k] = v;
      }
    }
    return {
      message: data.detail ?? error.message ?? fallback.message,
      fieldErrors,
      status: data.status ?? status,
      type: data.type,
    };
  }

  if (typeof data === "string" && data.length > 0) {
    return { ...fallback, message: data, status };
  }

  return {
    ...fallback,
    message: error.message || fallback.message,
    status,
  };
}
