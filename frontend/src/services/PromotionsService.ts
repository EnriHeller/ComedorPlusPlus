import { BASE_API_URL } from "@/config/app-query-client.ts";
import Service from "@/services/baseService.ts";
import type { PromotionReq } from "@/utils/interfaces/services/promotion";

class PromotionService extends Service {
  constructor() {
    super(BASE_API_URL || "", {});
  }

  async getPromotions(token: string): Promise<Response> {
    return this.request("GET", "/promotions", token);
  }

  async createPromotion(token: string, promo: PromotionReq) {
    return this.request("POST", "/promotions", token, promo);
  }

  async deletePromotion(token: string, id: string) {
    return this.request("DELETE", `/promotions/${id}`, token);
  }

  async editPromotion(token: string, id: number, promo: PromotionReq) {
    return this.request("PATCH", `/promotions/${id}`, token, promo);
  }
}

export const promotionService = new PromotionService();
