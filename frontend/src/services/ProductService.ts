import Service from "@/services/baseService.ts";
import {BASE_API_URL} from "@/config/app-query-client.ts";
import {ProductsReq, ProductsResponse} from "@/utils/interfaces/services.ts";

class ProductService extends Service {

    constructor() {
        super(BASE_API_URL || '', {})
    }

    async getProducts(token: string): Promise<ProductsResponse[]> {
        return this.request("GET", "/products", token);
    }

    async createProduct(token: string, body: ProductsReq) {
        return this.request("POST", "/products", token, body)
    }

    async deleteProduct(token: string, id: number) {
        return this.request("DELETE", `/products/${id}` , token)
    }

    async editProduct(token: string, id: number, product: ProductsReq) {
        return this.request("PATCH", `/products/${id}` , token, product)
    }
}

export const productsService = new ProductService();