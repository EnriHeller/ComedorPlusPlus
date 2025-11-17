import { BASE_API_URL } from "@/config/app-query-client.ts";
import Service from "@/services/baseService.ts";
import {OrderComboCreate, OrderProductCreate, OrdersCreate, OrdersReq} from "@/utils/interfaces/services";

class OrderService extends Service {
  constructor() {
    super(BASE_API_URL || "", {});
  }

  async getOrders(token: string): Promise<Response> {
    return this.request("GET", "/orders", token);
  }

  async createOrder(token: string, order: OrdersCreate) {
    return this.request("POST", "/orders", token, order);
  }

  async deleteOrder(token: string, id: string) {
    return this.request("DELETE", `/orders/${id}`, token);
  }

  async editOrder(token: string, id: number, Order: OrdersReq) {
    return this.request("PATCH", `/orders/${id}`, token, Order);
  }

  async addProductsToOrder(token: string, orderId: string, products: OrderProductCreate[]) {
      return this.request("POST", `/orders-products/bulk/${orderId}`, token, products)
  }

  async addCombosToOrder(token: string, orderId: string, products: OrderComboCreate[]) {
      return this.request("POST", `/orders-combos/bulk/${orderId}`, token, products)
  }
}

export const ordersService = new OrderService();