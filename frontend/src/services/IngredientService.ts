import Service from "@/services/baseService.ts";
import {BASE_API_URL} from "@/config/app-query-client.ts";
import {IngredientsResponse} from "@/utils/interfaces/services.ts";

class IngredientService extends Service {

    constructor() {
        super(BASE_API_URL || '', {})
    }

    async getIngredients(token: string): Promise<IngredientsResponse[]> {
        return this.request("GET", "/ingredients", token);
    }
}

export const ingredientsService = new IngredientService();