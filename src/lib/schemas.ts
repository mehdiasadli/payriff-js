import { z } from "zod";

// ==========================================
// Enums & Common
// ==========================================

export const CurrencySchema = z.enum(["AZN", "USD", "EUR"]);
export const LanguageSchema = z.enum(["AZ", "EN", "RU"]);
export const OperationTypeSchema = z.enum(["PURCHASE", "PRE_AUTH"]);

export const PayriffConfigSchema = z.object({
  secretKey: z.string().min(1, "Secret key is required"),
  merchantId: z.string().optional(),
  baseUrl: z.url().optional(),
});

export const BaseResponseSchema = <T extends z.ZodTypeAny>(payloadSchema: T) =>
  z.object({
    code: z.string(),
    message: z.string(),
    route: z.string(),
    internalMessage: z.string().nullable(),
    responseId: z.string().optional(),
    payload: payloadSchema,
  });

// ==========================================
// V3: Card Save
// ==========================================

export const CardSaveRequestSchema = z.object({
  amount: z.number(),
  approveURL: z.url(),
  cancelURL: z.url(),
  declineURL: z.url(),
  currencyType: CurrencySchema,
  description: z.string(),
  directPay: z.boolean().optional(),
  language: LanguageSchema.optional(),
});

export const CardSaveResponsePayloadSchema = z.object({
  orderId: z.string(),
  paymentUrl: z.string(),
  sessionId: z.string(),
});

// ==========================================
// V3: Orders
// ==========================================

export const CreateOrderRequestSchema = z.object({
  amount: z.number(),
  language: LanguageSchema.optional(),
  currency: CurrencySchema.optional(),
  description: z.string().optional(),
  callbackUrl: z.url(),
  cardSave: z.boolean().optional(),
  operation: OperationTypeSchema.optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export const CreateOrderResponsePayloadSchema = z.object({
  orderId: z.string(),
  paymentUrl: z.string(),
  transactionId: z.number(),
});

// ==========================================
// V3: Order Info & Transactions
// ==========================================

export const TransactionSchema = z.object({
  uuid: z.string(),
  createdDate: z.string(),
  status: z.string(),
  channel: z.string(),
  channelType: z.string(),
  requestRrn: z.string().optional(),
  responseRrn: z.string().nullable().optional(),
  pan: z.string().optional(),
  paymentWay: z.string().optional(),
  cardDetails: z
    .object({
      maskedPan: z.string().optional(),
      brand: z.string().optional(),
      cardHolderName: z.string().optional(),
    })
    .optional(),
  merchantCategory: z.string().optional(),
  installment: z
    .object({
      type: z.string().nullable().optional(),
      period: z.string().nullable().optional(), // Period can be string like "PERIOD_6" or null
    })
    .optional(),
  deliveryAddress: z.record(z.string(), z.unknown()).optional(),
});

export const OrderInfoPayloadSchema = z.object({
  orderId: z.string(),
  amount: z.number(),
  currencyType: CurrencySchema,
  merchantName: z.string().optional(),
  operationType: z.string(),
  paymentStatus: z.string(),
  auto: z.boolean(),
  createdDate: z.string(),
  description: z.string(),
  transactions: z.array(TransactionSchema).optional(),
});

// ==========================================
// V3: Refund
// ==========================================

export const RefundRequestSchema = z.object({
  amount: z.number(),
  orderId: z.string(),
});

export const RefundResponsePayloadSchema = z
  .object({
    orderId: z.string().optional(),
  })
  .optional();

// ==========================================
// V3: Complete Order
// ==========================================

export const CompleteOrderRequestSchema = z.object({
  amount: z.number(),
  orderId: z.string(),
});

// ==========================================
// V3: AutoPay
// ==========================================

export const AutoPayRequestSchema = z.object({
  cardUuid: z.string(),
  amount: z.number(),
  currency: CurrencySchema,
  description: z.string(),
  callbackUrl: z.url(),
  operation: z.string().optional(),
});

export const AutoPayResponsePayloadSchema = z.object({
  orderId: z.string(),
  description: z.string().optional(),
  amount: z.number(),
  auto: z.boolean(),
  operationType: z.string(),
  paymentStatus: z.string(),
  createdDate: z.string(),
  currencyType: CurrencySchema,
  transactions: z.array(TransactionSchema).optional(),
});

// ==========================================
// V2: Invoices
// ==========================================

export const InvoiceRequestSchema = z.object({
  amount: z.number(),
  approveURL: z.url(),
  cancelURL: z.url(),
  declineURL: z.url(),
  currencyType: CurrencySchema,
  description: z.string().optional(),
  languageType: LanguageSchema.optional(),
  email: z.email().optional(),
  fullName: z.string().optional(),
  phoneNumber: z.string().optional(),
  sendSms: z.boolean().optional(),
  sendWhatsapp: z.boolean().optional(),
  sendEmail: z.boolean().optional(),
  amountDynamic: z.boolean().optional(),
  directPay: z.boolean().optional(),
  installmentPeriod: z.number().optional(),
  installmentProductType: z.string().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
  customMessage: z.string().optional(),
  expireDate: z.string().optional(), // ISO string
});

export const InvoiceResponsePayloadSchema = z.object({
  id: z.number(),
  merchantId: z.string(),
  amount: z.number(),
  fullName: z.string().optional(),
  email: z.string().optional(),
  phoneNumber: z.string().optional(),
  currencyType: CurrencySchema,
  languageType: LanguageSchema,
  paymentType: z.string().optional(),
  active: z.boolean(),
  description: z.string().optional(),
  approveURL: z.string(),
  cancelURL: z.string(),
  declineURL: z.string(),
  uuid: z.string(),
  invoiceUuid: z.string(),
  invoiceCode: z.string().optional(), // Docs show "1042729" string/number ambiguity, safer as string/number union or coercing? Docs example shows string "1042729"
  invoiceStatus: z.string(),
  createdDate: z.string(),
  paymentUrl: z.string(),
  sendSms: z.boolean().optional(),
});

export const GetInvoiceRequestSchema = z.object({
  uuid: z.string(),
});

// ==========================================
// V2: Transfer
// ==========================================

export const TransferRequestSchema = z.object({
  toMerchant: z.string(),
  amount: z.number(),
  description: z.string(),
});

export const TransferResponsePayloadSchema = z.literal("APPROVED");

// ==========================================
// V2: Topup
// ==========================================

export const TopupRequestSchema = z.object({
  phoneNumber: z.string(),
  amount: z.number(),
  description: z.string(),
});

export const TopupResponsePayloadSchema = z.object({
  phoneNumber: z.string(),
  amount: z.number(),
  description: z.string(),
});

// ==========================================
// V2: Wallets
// ==========================================

export const WalletHistorySchema = z.object({
  id: z.number(),
  active: z.boolean(),
  balance: z.number(),
  amount: z.number(),
  operation: z.string(),
});

export const WalletsResponsePayloadSchema = z.object({
  historyResponse: z.array(WalletHistorySchema),
  totalBalance: z.number(),
});

export const WalletByIdResponseSchema = z.object({
  id: z.number(),
  active: z.boolean(),
  balance: z.number(),
  appId: z.number(),
  userId: z.number(),
  applicationStatus: z.string(),
});
