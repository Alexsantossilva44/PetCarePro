export function formatDatePt(dateValue: string | null | undefined): string {
  if (!dateValue) return "—";

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("pt-PT");
}
