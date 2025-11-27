/**
 * Interfaces para servicios de productos
 */

export interface PromoProduct {
  name: string;
  isExpired: boolean;
}

export interface ProductsResponse {
  id: number;
  name: string;
  description: string;
  price: number;
  photo: string;
  type: string;
  photoUrl?: string;
  itemType: string;
  promotions: PromoProduct[];
}

export interface ProductsReq {
  name: string;
  description: string;
  brandId?: number;
}

export interface ProductIngredientResponse {
  productId: number;
  ingredientId: number;
  quantity: number;
  ingredientName: string;
}
