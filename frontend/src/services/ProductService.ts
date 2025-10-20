import Service from "@/services/baseService.ts";
import {BASE_API_URL} from "@/config/app-query-client.ts";
import {ProductsResponse} from "@/utils/interfaces/services.ts";

class ProductService extends Service {

    constructor() {
        super(BASE_API_URL || '', {})
    }

    async getProducts(token: string): Promise<ProductsResponse[]> {
        return this.request("GET", "/products", token);
    }

    async createProduct(token: string, product: ProductsResponse) {
        const body = {
            id: product.id,
            name: product.name,
            description: product.description,
        }
        return this.request("POST", "/products", token, body)
    }
}

export const productsService = new ProductService();