export interface ProductsResponse {
    id: string,
    name: string,
    description: string,
    brandId?: number,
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
    price: number,
}