import {
  CardSaveRequestSchema,
  InvoiceRequestSchema,
  TopupRequestSchema,
  TransferRequestSchema,
} from "../lib/schemas";
import type {
  CardSaveRequest,
  CardSaveResponse,
  InvoiceRequest,
  InvoiceResponse,
  TopupRequest,
  TopupResponse,
  TransferRequest,
  TransferResponse,
  WalletByIdResponse,
  WalletsResponse,
} from "../lib/types";
import type { RequestClient } from "../utils/request";

export class PayriffV2Client {
  constructor(
    private client: RequestClient,
    private merchantId?: string,
  ) {}

  /**
   * Create an invoice (V2)
   */
  async createInvoice(data: InvoiceRequest): Promise<InvoiceResponse> {
    if (!this.merchantId) {
      throw new Error("merchantId is required for V2 invoice operations");
    }
    const validated = InvoiceRequestSchema.parse(data);
    const payload = this.client.createV2Request(this.merchantId, validated);
    return this.client.request<InvoiceResponse>("/v2/invoices", "POST", payload);
  }

  /**
   * Get invoice details (V2)
   */
  async getInvoice(uuid: string): Promise<InvoiceResponse> {
    if (!this.merchantId) {
      throw new Error("merchantId is required for V2 invoice operations");
    }
    const payload = this.client.createV2Request(this.merchantId, { uuid });
    return this.client.request<InvoiceResponse>("/v2/get-invoice", "POST", payload);
  }

  /**
   * Transfer funds (V2)
   */
  async transfer(data: TransferRequest): Promise<TransferResponse> {
    if (!this.merchantId) {
      throw new Error("merchantId is required for V2 operations");
    }
    const validated = TransferRequestSchema.parse(data);
    const payload = this.client.createV2Request(this.merchantId, validated);
    return this.client.request<TransferResponse>("/v2/transfer", "POST", payload);
  }

  /**
   * Topup via MPAY (V2)
   */
  async topup(data: TopupRequest): Promise<TopupResponse> {
    if (!this.merchantId) {
      throw new Error("merchantId is required for V2 operations");
    }
    const validated = TopupRequestSchema.parse(data);
    const payload = this.client.createV2Request(this.merchantId, validated);
    return this.client.request<TopupResponse>("/v2/topup", "POST", payload);
  }

  /**
   * Save a card for future use (V2)
   */
  async cardSave(data: CardSaveRequest): Promise<CardSaveResponse> {
    if (!this.merchantId) {
      throw new Error("merchantId is required for cardSave");
    }
    const validated = CardSaveRequestSchema.parse(data);
    const payload = this.client.createV2Request(this.merchantId, validated);
    return this.client.request<CardSaveResponse>("/v2/cardSave", "POST", payload);
  }

  /**
   * Get Wallets (V2)
   */
  async getWallets(): Promise<WalletsResponse> {
    return this.client.request<WalletsResponse>("/v2/wallet", "GET");
  }

  /**
   * Get Wallet By ID (V2)
   */
  async getWalletById(id: number): Promise<WalletByIdResponse> {
    return this.client.request<WalletByIdResponse>(`/v2/wallet/${id}`, "GET");
  }
}
