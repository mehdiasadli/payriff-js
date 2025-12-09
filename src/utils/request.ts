import type { PayriffConfig } from "../lib/types";

export class RequestClient {
  private secretKey: string;
  private baseUrl: string;

  constructor(config: PayriffConfig) {
    this.secretKey = config.secretKey;
    this.baseUrl = config.baseUrl || "https://api.payriff.com/api";
  }

  async request<T>(endpoint: string, method: string, body?: any): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Authorization: this.secretKey,
    };

    const config: RequestInit = {
      method,
      headers,
    };

    if (body) {
      config.body = JSON.stringify(body);
    }

    const response = await fetch(url, config);

    if (!response.ok) {
      // Try to parse error response
      let errorData: unknown;
      try {
        errorData = await response.json();
      } catch {
        errorData = { message: response.statusText };
      }
      throw new Error(`Payriff API Error: ${response.status} - ${JSON.stringify(errorData)}`);
    }

    return response.json() as Promise<T>;
  }

  // Helper for internal use to structure the V2 body with merchant
  createV2Request(merchantId: string, body: any) {
    return {
      merchant: merchantId,
      body: body,
    };
  }
}
