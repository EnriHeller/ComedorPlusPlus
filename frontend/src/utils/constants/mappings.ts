export const PRODUCT_TYPE = {
  PREPARED: "Elaborado",
  READY: "Listo",
} as const;

export type ProductType = keyof typeof PRODUCT_TYPE;
