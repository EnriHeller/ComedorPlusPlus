import Service from "@/services/baseService.ts";
import {BASE_API_URL} from "@/config/app-query-client.ts";

class PasswordService extends Service {

    constructor() {
        super(BASE_API_URL || '', {})
    }

    async forgotPassword(email: string): Promise<Response> {
        console.log("BASE_API_URL =", BASE_API_URL);

        const body = {
            email: email,
            frontendBaseUrl: BASE_API_URL
        };
        console.log("body enviado:", body);
        return this.request("POST", `/email/forgot-password`,"", body);
    }

    async resetPassword(token: string, newPassword: string): Promise<Response> {
    return this.request("POST", `/email/reset-password?token=${token}&newPassword=${newPassword}`, "");
}
}

export const passwordsService = new PasswordService();