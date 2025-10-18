import Service from "@/services/baseService.ts";
import {BASE_API_URL} from "@/config/app-query-client.ts";
import {ProductsResponse} from "@/utils/interfaces/services.ts";

class ProductService extends Service {

    constructor() {
        super(BASE_API_URL || '', {})
    }

    async getProducts(token: string): Promise<ProductsResponse> {
        // const body = {
        //     filter: {
        //         name: name || ""
        //     }
        // }
        return this.request("GET", "/products", token);
    }
}

export const productsService = new ProductService();