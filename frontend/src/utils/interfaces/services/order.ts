/**
 * Interfaces para servicios de órdenes y pedidos
 */

export interface OrdersResponse {
  id: string;
  name: string;
  price: number | null;
  status: "PENDING" | "PROCESSING" | "READY" | "COMPLETED" | "CANCELED";
  userId: number;
}

export interface OrderCreateRequest {
  name: string;
  price: number;
  userId: number;
}

export interface OrdersCreate {
  name: string;
  price: number | null;
}

export interface OrdersReq {
  name: string;
  price: number;
  notes?: string;
  items: {
    id: string;
    name: string;
    quantity: number;
    price: number;
  }[];
}

export interface OrderProductCreate {
  quantity: number;
  productId: string;
}

export interface OrderComboCreate {
  quantity: number;
  comboId: string;
}

export interface OrderItem {
  itemId: string;
  quantity: number;
  name: string;
}
