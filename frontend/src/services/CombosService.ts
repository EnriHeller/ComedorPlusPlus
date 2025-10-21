import Service from "@/services/baseService.ts";
import {BASE_API_URL} from "@/config/app-query-client.ts";
import {ProductsResponse} from "@/utils/interfaces/services.ts";

class CombosService extends Service {

    constructor() {
        super(BASE_API_URL || '', {})
    }

    async getCombos(token: string): Promise<ProductsResponse[]> {
        return this.request("GET", "/combos", token);
    }
}

export const combosService = new CombosService();