export const PRODUCT_TYPE = {
  PREPARED: "Elaborado",
  READY: "Listo",
} as const;

export type ProductType = keyof typeof PRODUCT_TYPE;

export enum ModalType {
  CREATE,
  EDIT,
}

export enum ComponentType {
  ORDER,
  COMBO,
  PRODUCT,
  INGREDIENT,
}
