class Service {
  baseUrl: string;
  options: object;

  constructor(baseUrl: string, options: object = {}) {
    this.baseUrl = baseUrl;
    this.options = options;
  }

  async request(
    method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH",
    endpoint: string,
    token: string,
    body?: any,
    headers: Record<string, string> = {},
  ): Promise<any> {
    const url = `${this.baseUrl}${endpoint}`;

    const defaultHeaders: Record<string, string> = {
      ...(body && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
    };

    const requestOptions: RequestInit = {
      method,
      headers: { ...defaultHeaders, ...headers },
      body: body ? JSON.stringify(body) : undefined,
    };

    return await fetch(url, requestOptions);
  }
}

export default Service;
