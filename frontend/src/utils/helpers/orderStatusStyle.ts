type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "READY"
  | "COMPLETED"
  | "CANCELED";

type ChipStyle = {
  background: string;
  color: string;
  border: string;
};

const STATUS_STYLES: Record<OrderStatus, ChipStyle> = {
  PENDING: {
    background: "#FFF3CD",
    color: "#856404",
    border: "1px solid #FFEEBA",
  },
  PROCESSING: {
    background: "#CCE5FF",
    color: "#004085",
    border: "1px solid #B8DAFF",
  },
  READY: {
    background: "#D4EDDA",
    color: "#155724",
    border: "1px solid #C3E6CB",
  },
  COMPLETED: {
    background: "#E2E3E5",
    color: "#41464B",
    border: "1px solid #D6D8DB",
  },
  CANCELED: {
    background: "#F8D7DA",
    color: "#721C24",
    border: "1px solid #F5C6CB",
  },
};

export const getStatusChipStyle = (status: string): ChipStyle => {
  return STATUS_STYLES[status as OrderStatus] ?? STATUS_STYLES.PENDING;
};
