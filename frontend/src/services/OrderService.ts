import Service from "@/services/baseService.ts";
import {BASE_API_URL} from "@/config/app-query-client.ts";
import { OrdersReq } from "@/utils/interfaces/services";

class OrderService extends Service {

    constructor() {
        super(BASE_API_URL || '', {})
    }

    async getOrders(token: string): Promise<Response> {
        return this.request("GET", "/orders", token);
    }

    async createOrder(token: string, order: OrdersReq) {
        const body = {
          name: order.name,
          price: order.price,
          notes: order.notes,
          items: order.items,
        };
        return this.request("POST", "/orders", token, body);
      }

    async deleteOrder(token: string, id: number) {
        return this.request("DELETE", `/orders/${id}` , token)
    }

    async editOrder(token: string, id: number, Order: OrdersReq) {
        return this.request("PATCH", `/orders/${id}` , token, Order)
    }
}

export const ordersService = new OrderService();