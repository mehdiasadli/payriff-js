import type { z } from "zod";
import type * as schemas from "./schemas";

// Infer types from Zod schemas
export type Currency = z.infer<typeof schemas.CurrencySchema>;
export type Language = z.infer<typeof schemas.LanguageSchema>;
export type OperationType = z.infer<typeof schemas.OperationTypeSchema>;
export type PayriffConfig = z.infer<typeof schemas.PayriffConfigSchema>;

// Generic response type (kept for utility, though schemas technically also define structure)
export interface BaseResponse<T> {
  code: string;
  message: string;
  route: string;
  internalMessage: string | null;
  responseId?: string;
  payload: T;
}

// V3
export type CardSaveRequest = z.infer<typeof schemas.CardSaveRequestSchema>;
export type CardSaveResponse = BaseResponse<z.infer<typeof schemas.CardSaveResponsePayloadSchema>>;

export type CreateOrderRequest = z.infer<typeof schemas.CreateOrderRequestSchema>;
export type CreateOrderResponse = BaseResponse<
  z.infer<typeof schemas.CreateOrderResponsePayloadSchema>
>;

export type GetOrderResponse = BaseResponse<z.infer<typeof schemas.OrderInfoPayloadSchema>>;

export type RefundRequest = z.infer<typeof schemas.RefundRequestSchema>;
export type RefundResponse = BaseResponse<z.infer<typeof schemas.RefundResponsePayloadSchema>>;

export type CompleteOrderRequest = z.infer<typeof schemas.CompleteOrderRequestSchema>;
export type CompleteOrderResponse = BaseResponse<unknown>;

export type AutoPayRequest = z.infer<typeof schemas.AutoPayRequestSchema>;
export type AutoPayResponse = BaseResponse<z.infer<typeof schemas.AutoPayResponsePayloadSchema>>;

// V2
export type InvoiceRequest = z.infer<typeof schemas.InvoiceRequestSchema>;
export type InvoiceResponse = BaseResponse<z.infer<typeof schemas.InvoiceResponsePayloadSchema>>;

export type TransferRequest = z.infer<typeof schemas.TransferRequestSchema>;
export type TransferResponse = BaseResponse<z.infer<typeof schemas.TransferResponsePayloadSchema>>;

export type TopupRequest = z.infer<typeof schemas.TopupRequestSchema>;
export type TopupResponse = BaseResponse<z.infer<typeof schemas.TopupResponsePayloadSchema>>;

export type WalletsResponse = BaseResponse<z.infer<typeof schemas.WalletsResponsePayloadSchema>>;
export type WalletByIdResponse = z.infer<typeof schemas.WalletByIdResponseSchema>;
