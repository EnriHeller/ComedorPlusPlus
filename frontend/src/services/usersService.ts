import { BASE_API_URL } from "@/config/app-query-client.ts";
import Service from "@/services/baseService.ts";

class UserService extends Service {
    constructor() {
        super(BASE_API_URL || "", {});
    }

    async getUsers(token: string): Promise<Response> {
        return this.request("GET", "/users", token);
    }

    async getUsersById(token: string, id: string): Promise<Response> {
        return this.request("GET", `/users/${id}`, token);
    }

}

export const userService = new UserService();