import { BASE_API_URL } from "@/config/app-query-client.ts";
import Service from "@/services/baseService.ts";

class UserManagementService extends Service {
  constructor() {
    super(BASE_API_URL || "", {});
  }

  async getUsers(token: string): Promise<Response> {
    return this.request("GET", "/users", token);
  }

  async getUserById(token: string, id: string): Promise<Response> {
    return this.request("GET", `/users/${id}`, token);
  }

  async updateUser(token: string, id: string, body: any): Promise<Response> {
    return this.request("PATCH", `/users/${id}`, token, body);
  }

  async updateUserRole(token: string, id: string, role: string): Promise<Response> {
    return this.request("PATCH", `/users/${id}/role`, token, { role });
  }
}

export const userManagementService = new UserManagementService();
