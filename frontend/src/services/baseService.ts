class Service {
    baseUrl: string;
    options: object;

    constructor(baseUrl: string, options: object = {}) {
        this.baseUrl = baseUrl;
        this.options = options;
    }

    async request(
        method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
        endpoint: string,
        token: string,
        body?: any,
        headers: Record<string, string> = {},
    ): Promise<any> {
        const url = `${this.baseUrl}${endpoint}`;

        const defaultHeaders: Record<string, string> = {
            ...(body && { 'Content-Type': 'application/json' }),
            ...(token && { Authorization: `Bearer ${token}` }),
        };

        const requestOptions: RequestInit = {
            method,
            headers: { ...defaultHeaders, ...headers },
            body: body ? JSON.stringify(body) : undefined,
        };

        const response = await fetch(url, requestOptions);

        //if (!response.ok) {
        //    const errorBody = await response.text();
        //    const error = new Error(`HTTP Error: ${response.status}`);

        //    (error as any).status = response.status;
        //    (error as any).body = errorBody;
        //    throw error;
        //}

        return response;
    }
}

export default Service;