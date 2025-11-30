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

export enum PromoType {
    DISCOUNT = "DISCOUNT",
    GIFT = "GIFT",
    NXM = "NXM",
    ORDER_TOTAL_DISCOUNT = "ORDER_TOTAL_DISCOUNT",
    FIUBADISCOUNT = "FIUBADISCOUNT"
}

export enum ExpType {
    DATE = "DATE",
    DAY = "DAY",
    HOUR = "HOUR"
}

export enum ItemType {
    PRODUCT = "PRODUCT",
    COMBO = "COMBO",
    TAG = "TAG"
}

export const ORDER_STATUS = {
    COMPLETED: { key: "COMPLETED", label: "Completado" },
    READY: { key: "READY", label: "Listo para retirar" },
    PROCESSING: { key: "PROCESSING", label: "En proceso" },
    PENDING: { key: "PENDING", label: "Pendiente" },
    CANCELED: { key: "CANCELED", label: "Cancelado" },
}