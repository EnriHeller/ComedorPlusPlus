export interface ProductsResponse {
    id: number,
    name: string,
    description: string,
    price: number;
}

export interface ProductsReq {
    name: string,
    description: string,
    brandId?: number,
}

export interface IngredientsResponse {
    id: string,
    name: string,
    quantity: number | null,
}

export interface IngredientsReq {
    name: string,
    quantity: number | null,
}