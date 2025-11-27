/**
 * Interfaces para servicios de ingredientes
 */

export interface IngredientsResponse {
  id: string;
  name: string;
  quantity: number | null;
}

export interface IngredientsReq {
  name: string;
  quantity: number | null;
}
