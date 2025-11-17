import { BASE_API_URL } from "@/config/app-query-client.ts";
import Service from "@/services/baseService.ts";
import {CartCombo, CartProduct} from "@/utils/interfaces/services.ts";

class CartService extends Service {
    constructor() {
        super(BASE_API_URL || "", {});
    }

    async getOrCreateCart(token: string, userId: string): Promise<Response> {
        console.log("entré a getOrCreateCart", { token, userId });
        const response = await this.request("GET", `/cart/${userId}`, token);

        if (response.status === 200) {
            console.log("halle carrito")
            return response;
        }

        if (response.status === 404) {
            console.log("no halle carrito")
            return this.request("POST", "/cart", token, { userId });
        }

        throw new Error(`Error al obtener carrito: ${response.status} ${response.statusText}`);
    }

    // async getCart(token: string, userId: string): Promise<Response> {
    //     return this.request("POST", "/cart", token, { userId });
    // }

    async addProduct(token: string, productCart: CartProduct) {
        try {
            return this.request("POST", "/cart/cart-product", token, productCart)

        } catch (error) {
            console.log("fallo: ", error)
        }
    }

    async addCombo(token: string, comboCart: CartCombo) {
        return this.request("POST", "/cart/cart-combo", token, comboCart)

    }

    async updateProduct(token: string, productCart: CartProduct) {
        return this.request("PATCH", "/cart/cart-product", token, productCart)
    }

    async updateCombo(token: string, comboCart: CartCombo) {
        return this.request("PATCH", "/cart/cart-combo", token, comboCart)

    }

    async deleteProduct(token: string, productCart: CartProduct) {
        return this.request("DELETE", `/cart/cart-product`, token, productCart)
    }

    async deleteCombo(token: string, comboCart: CartCombo) {
        return this.request("DELETE", `/cart/cart-combo`, token, comboCart)

    }

    async deleteCart(token: string, cartId: string) {
        return this.request("DELETE", `/cart/${cartId}`, token)
    }

    async clearCart(token: string, cartId: string) {
        return this.request("DELETE", `/cart/${cartId}/items`, token)
    }

}

export const cartService = new CartService();
