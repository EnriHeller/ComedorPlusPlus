export interface ProductsResponse {
    id: string,
    name: string,
    description: string,
}

export interface IngredientsResponse {
    id: string,
    name: string,
    quantity: number | null,
    price: number,
}