import { BASE_API_URL } from "@/config/app-query-client.ts";
import Service from "@/services/baseService.ts";
import type {
  OrderComboCreate,
  OrderCreateRequest,
  OrderProductCreate,
  OrdersReq,
} from "@/utils/interfaces/services/order";

class OrderService extends Service {
  constructor() {
    super(BASE_API_URL || "", {});
  }

  async getOrders(token: string): Promise<Response> {
    return this.request("GET", "/orders", token);
  }

  async createOrder(token: string, order: OrderCreateRequest) {
    const body = {
      name: order.name,
      price: order.price,
      userId: order.userId,
    };
    return this.request("POST", "/orders", token, body);
  }

  async deleteOrder(token: string, id: string) {
    return this.request("DELETE", `/orders/${id}`, token);
  }

  async editOrder(token: string, id: number, Order: OrdersReq) {
    return this.request("PATCH", `/orders/${id}`, token, Order);
  }

  async getProducts(token: string, orderId: string) {
    return this.request("GET", `/orders-products/by-order/${orderId}`, token);
  }

  async getCombos(token: string, orderId: string) {
    return this.request("GET", `/orders-combos/by-order/${orderId}`, token);
  }

  async addProductsToOrder(token: string, orderId: string, products: OrderProductCreate[]) {
    const body = {
      products: products,
    };
    return this.request("POST", `/orders-products/bulk/${orderId}`, token, body);
  }

  async addCombosToOrder(token: string, orderId: string, products: OrderComboCreate[]) {
    const body = {
      combos: products,
    };
    return this.request("POST", `/orders-combos/bulk/${orderId}`, token, body);
  }

  async getReadyOrders(token: string) {
    return this.request("GET", "/orders/ready", token);
  }

  async getMyReadyOrders(token: string, userId: string) {
    return this.request("GET", `/orders/ready?userId=${userId}`, token);
  }

  async getMyOrders(token: string, userId: string) {
    return this.request("GET", `/orders?name=${userId}`, token);
  }

  async payOrder(token: string, orderId: string) {
    return this.request("PATCH", `/orders/${orderId}/pay`, token);
  }

  async cancelOrder(token: string, orderId: string) {
    return this.request("PATCH", `/orders/${orderId}/cancel`, token);
  }

  async markReady(token: string, orderId: string) {
    return this.request("PATCH", `/orders/${orderId}/mark-ready`, token);
  }

  async completeOrder(token: string, orderId: string) {
    return this.request("PATCH", `/orders/${orderId}/complete`, token);
  }
}

export const ordersService = new OrderService();
