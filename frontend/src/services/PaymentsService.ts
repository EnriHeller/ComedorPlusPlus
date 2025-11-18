import Service from "@/services/baseService.ts";
import { BASE_API_URL } from "@/config/app-query-client.ts";

class PaymentsService extends Service {
  constructor() {
    super(BASE_API_URL || "", {});
  }

  async createPayment(token: string, paymentData: any) {
    return this.request("POST", "/payments", token, paymentData);
  }

  async getPayments(token: string) {
    return this.request("GET", "/payments", token);
  }

  async getPaymentByOrder(token: string, orderId: number) {
    return this.request("GET", `/payments/order/${orderId}`, token);
  }
}

export const paymentsService = new PaymentsService();
