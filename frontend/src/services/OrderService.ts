import { BASE_API_URL } from "@/config/app-query-client.ts";
import Service from "@/services/baseService.ts";
import { OrdersReq, OrderCreateRequest } from "@/utils/interfaces/services";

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

  async getReadyOrders(token: string) {
    return this.request("GET", "/orders/ready", token);
  }

}

export const ordersService = new OrderService();