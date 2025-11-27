import { BASE_API_URL } from "@/config/app-query-client.ts";
import Service from "@/services/baseService.ts";
import type { IngredientsReq, IngredientsResponse } from "@/utils/interfaces/services/ingredient";

class IngredientService extends Service {
  constructor() {
    super(BASE_API_URL || "", {});
  }

  async getIngredients(token: string): Promise<Response> {
    return this.request("GET", "/ingredients", token);
  }

  async createIngredient(token: string, ingredient: IngredientsResponse) {
    const body = {
      name: ingredient.name,
      quantity: ingredient.quantity,
    };
    return this.request("POST", "/ingredients", token, body);
  }

  async deleteIngredient(token: string, id: string) {
    return this.request("DELETE", `/ingredients/${id}`, token);
  }

  async editIngredient(token: string, id: string, ingredient: IngredientsReq) {
    return this.request("PATCH", `/ingredients/${id}`, token, ingredient);
  }

  async getIngredientsOf(token: string, id: string) {
    return this.request("GET", `/products-ingredients/by-product/${id}`, token);
  }

  async addIngredientsTo(token: string, id: number, ingredients: any) {
    const body = {
      productId: id,
      ingredients: ingredients,
    };
    return this.request("POST", `/products-ingredients/batch`, token, body);
  }
}

export const ingredientsService = new IngredientService();
