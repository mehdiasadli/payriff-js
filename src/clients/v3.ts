import {
  AutoPayRequestSchema,
  CompleteOrderRequestSchema,
  CreateOrderRequestSchema,
  RefundRequestSchema,
} from "../lib/schemas";
import type {
  AutoPayRequest,
  AutoPayResponse,
  CompleteOrderRequest,
  CompleteOrderResponse,
  CreateOrderRequest,
  CreateOrderResponse,
  GetOrderResponse,
  RefundRequest,
  RefundResponse,
} from "../lib/types";
import type { RequestClient } from "../utils/request";

export class PayriffV3Client {
  constructor(private client: RequestClient) {}

  /**
   * Create a new order (V3)
   */
  async createOrder(data: CreateOrderRequest): Promise<CreateOrderResponse> {
    const validated = CreateOrderRequestSchema.parse(data);
    return this.client.request<CreateOrderResponse>("/v3/orders", "POST", validated);
  }

  /**
   * Get order details (V3)
   */
  async getOrder(orderId: string): Promise<GetOrderResponse> {
    if (!orderId) throw new Error("Order ID is required");
    return this.client.request<GetOrderResponse>(`/v3/orders/${orderId}`, "GET");
  }

  /**
   * Refund an order (V3)
   */
  async refund(data: RefundRequest): Promise<RefundResponse> {
    const validated = RefundRequestSchema.parse(data);
    return this.client.request<RefundResponse>("/v3/refund", "POST", validated);
  }

  /**
   * Complete a pre-authorized order (V3)
   */
  async completeOrder(data: CompleteOrderRequest): Promise<CompleteOrderResponse> {
    const validated = CompleteOrderRequestSchema.parse(data);
    return this.client.request<CompleteOrderResponse>("/v3/complete", "POST", validated);
  }

  /**
   * Pay with a saved card (V3)
   */
  async autoPay(data: AutoPayRequest): Promise<AutoPayResponse> {
    const validated = AutoPayRequestSchema.parse(data);
    return this.client.request<AutoPayResponse>("/v3/autoPay", "POST", validated);
  }
}
