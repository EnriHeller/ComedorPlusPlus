export interface Ingredient {
  id: number;
  name: string;
  quantity: string;
}

export interface ProductIngredientResponse {
  productId: number;
  ingredientId: number;
  quantity: number;
  ingredientName: string;
}
