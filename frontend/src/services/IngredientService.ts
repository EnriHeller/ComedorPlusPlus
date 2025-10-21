import Service from "@/services/baseService.ts";
import {BASE_API_URL} from "@/config/app-query-client.ts";
import { IngredientsReq, IngredientsResponse } from "@/utils/interfaces/services";

class IngredientService extends Service {

    constructor() {
        super(BASE_API_URL || '', {})
    }

    async getIngredients(token: string): Promise<Response> {
        return this.request("GET", "/ingredients", token);
    }

    async createIngredient(token: string, ingredient: IngredientsResponse) {
        const body = {
            name: ingredient.name,
            quantity: ingredient.quantity,
        }
        return this.request("POST", "/ingredients", token, body)
    }

    async deleteIngredient(token: string, id: number) {
        return this.request("DELETE", `/ingredients/${id}` , token)
    }
    
    async editIngredient(token: string, id: number, ingredient: IngredientsReq) {
        return this.request("PATCH", `/ingredients/${id}` , token, ingredient)
    }
}

export const ingredientsService = new IngredientService();