// D4: a mesa vem da URL que o QR code abre (`?mesa=12`). Spec 002 US1.1, US1.2, US1.4.
export const MESA_PADRAO = 7;

export function lerMesa(valor: string | null | undefined): number {
  if (valor == null || !/^\d{1,2}$/.test(valor.trim())) return MESA_PADRAO;
  const n = Number(valor.trim());
  return n >= 1 && n <= 99 ? n : MESA_PADRAO;
}
