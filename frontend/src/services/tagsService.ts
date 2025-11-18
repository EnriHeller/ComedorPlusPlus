import { BASE_API_URL } from "@/config/app-query-client.ts";
import Service from "@/services/baseService.ts";

class TagsService extends Service {
  constructor() {
    super(BASE_API_URL || "", {});
  }

  async getTags(token: string): Promise<Response> {
    return this.request("GET", "/tags", token);
  }

  async createTag(token: string, name: string) {
    return this.request("POST", "/tags", token, {name});
  }

}

export const tagsService = new TagsService();
