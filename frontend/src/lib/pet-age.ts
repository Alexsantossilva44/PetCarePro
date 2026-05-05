function pluralize(value: number, singular: string, plural: string): string {
  return value === 1 ? singular : plural;
}

export function formatPetAge(dataNascimento: string | null | undefined, idadeAnosFallback?: number): string {
  if (dataNascimento) {
    const nascimento = new Date(dataNascimento);
    if (!Number.isNaN(nascimento.getTime())) {
      const agora = new Date();

      let totalMeses =
        (agora.getFullYear() - nascimento.getFullYear()) * 12 +
        (agora.getMonth() - nascimento.getMonth());

      if (agora.getDate() < nascimento.getDate()) {
        totalMeses -= 1;
      }

      if (totalMeses >= 0 && totalMeses < 12) {
        return `${totalMeses} ${pluralize(totalMeses, "mês", "meses")}`;
      }

      if (totalMeses >= 12) {
        const anos = Math.floor(totalMeses / 12);
        return `${anos} ${pluralize(anos, "ano", "anos")}`;
      }
    }
  }

  if (typeof idadeAnosFallback === "number" && idadeAnosFallback >= 0) {
    return `${idadeAnosFallback} ${pluralize(idadeAnosFallback, "ano", "anos")}`;
  }

  return "—";
}
