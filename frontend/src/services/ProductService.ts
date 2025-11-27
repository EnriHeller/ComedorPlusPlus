import { BASE_API_URL } from "@/config/app-query-client.ts";
import Service from "@/services/baseService.ts";
import type { ProductsReq } from "@/utils/interfaces/services/product";

class ProductService extends Service {
  constructor() {
    super(BASE_API_URL || "", {});
  }

  async getProducts(token: string, params: string = ""): Promise<Response> {
    return this.request("GET", `/products${params}`, token);
  }

  async createProduct(token: string, body: ProductsReq) {
    return this.request("POST", "/products", token, body);
  }

  async deleteProduct(token: string, id: string) {
    return this.request("DELETE", `/products/${id}`, token);
  }

  async editProduct(token: string, id: string, product: ProductsReq) {
    return this.request("PATCH", `/products/${id}`, token, product);
  }

  async addTag(token: string, id: string, idTag: string) {
    return this.request("PATCH", `/products/${id}/tags/${idTag}`, token);
  }
}

export const productsService = new ProductService();
