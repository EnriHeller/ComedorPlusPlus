import { BASE_API_URL } from "@/config/app-query-client.ts";
import Service from "@/services/baseService.ts";

class ItemsService extends Service {
  constructor() {
    super(BASE_API_URL || "", {});
  }

  async getItems(token: string, params: string = ""): Promise<Response> {
    return this.request("GET", `/items${params}`, token);
  }

}

export const itemsService = new ItemsService();
