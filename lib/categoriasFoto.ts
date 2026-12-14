export const CATEGORIAS_FOTO = [
  { id: "eventos", label: "Eventos" },
  { id: "personalidades", label: "Personalidades" },
] as const;

export type CategoriaFoto = (typeof CATEGORIAS_FOTO)[number]["id"];

export function ehCategoriaFoto(valor: unknown): valor is CategoriaFoto {
  return CATEGORIAS_FOTO.some((c) => c.id === valor);
}
