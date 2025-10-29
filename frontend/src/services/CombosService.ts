import Service from "@/services/baseService.ts";
import {BASE_API_URL} from "@/config/app-query-client.ts";
import {ProductsReq} from "@/utils/interfaces/services.ts";

class CombosService extends Service {

    constructor() {
        super(BASE_API_URL || '', {})
    }

    async getCombos(token: string, nameFilter?: string): Promise<Response> {
        const params = nameFilter ? `?name=${encodeURIComponent(nameFilter)}` : "";
        return this.request("GET", `/combos${params}`, token);
    }

    async createCombo(token: string, body: ProductsReq) {
        return this.request("POST", "/combos", token, body)
    }

    async deleteCombo(token: string, id: number) {
        return this.request("DELETE", `/combos/${id}` , token)
    }

    async editCombo(token: string, id: number, product: ProductsReq) {
        return this.request("PATCH", `/combos/${id}` , token, product)
    }

    async addProduct(token: string, id: string, comboId: number) {
        const body = {
            quantity: 5,
            comboId: comboId,
            productId: id,
        }
        return this.request("POST", `/combos-products`, token, body);
    }

    async getProductsOf(token: string, comboId: number) {
        return this.request("GET", `/combos-products/by-combo/${comboId}`, token);
    }

    async addProductsTo(token: string, id: number, products: any) {
        const body = {
            comboId: id,
            products: products,
        };
        return this.request("POST", `/combos-products/batch`, token, body);
    }
}

export const combosService = new CombosService();