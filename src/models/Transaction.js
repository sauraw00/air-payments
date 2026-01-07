import mongoose from 'mongoose';
import moment from 'moment-timezone';

const transactionSchema = new mongoose.Schema({
  // ========== USER REFERENCE ==========
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false, // Optional for test transactions
    index: true,
    default: null
  },
  
  merchantId: {
    type: String,
    required: false, // Optional for test transactions
    index: true,
    default: 'TEST'
  },
  
  // ========== TRANSACTION IDENTIFIERS ==========
  platformTransactionId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  
  gatewayTransactionId: {
    type: String,
    default: null,
    index: true
  },
  
  // ========== GATEWAY INFORMATION ==========
  gatewayName: {
    type: String,
    required: true,
    enum: ["airpay", "88mids", "911pay", "indiape", "payforme"],
    index: true
  },
  
  gatewayProvider: {
    type: String,
    required: false, // Will be derived from gatewayName
    enum: ["airpay", "88mids", "911pay", "indiape", "payforme"],
    index: true
  },
  
  gatewayOrderId: {
    type: String,
    default: null
  },
  
  // ========== TRANSACTION DETAILS ==========
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  
  currency: {
    type: String,
    enum: ["INR", "USDT"],
    default: "INR"
  },
  
  // ========== CHARGE INFORMATION ==========
  chargePercentage: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  
  chargeAmount: {
    type: Number,
    default: 0,
    min: 0
  },
  
  // ========== TRANSACTION STATUS ==========
  status: {
    type: String,
    enum: [
      "INITIATED",
      "PROCESSING",
      "PENDING",
      "SUCCESS",
      "FAILED",
      "REVERSED"
    ],
    default: "INITIATED",
    required: true,
    index: true
  },
  
  // ========== ADDITIONAL INFORMATION ==========
  requestOrigin: {
    type: String,
    enum: ["web", "apk", "api", "unknown"],
    default: "unknown"
  },
  
  referenceId: {
    type: String,
    default: null
  },
  
  orderId: {
    type: String,
    default: null,
    index: true
  },
  
  // ========== GATEWAY RESPONSE ==========
  gatewayResponse: {
    type: mongoose.Schema.Types.Mixed,
    default: null
  },
  
  paymentUrl: {
    type: String,
    default: null
  },
  
  qrCode: {
    type: String,
    default: null
  },
  
  qrCodeImage: {
    type: String,
    default: null
  },
  
  // ========== PAYMENT PAGE FIELDS ==========
  paymentPageId: {
    type: String,
    default: null
  },
  
  paymentUrlExpiresAt: {
    type: String,
    default: null
  },
  
  paymentUrlExpired: {
    type: Boolean,
    default: false
  },
  
  // ========== UTR FIELDS ==========
  utr: {
    type: String,
    default: null
  },
  
  utrSubmittedAt: {
    type: String,
    default: null
  },
  
  // ========== FAILURE INFORMATION ==========
  failedReason: {
    type: String,
    enum: [
      "pending",
      "user_cancelled",
      "timeout",
      "rejected_by_admin",
      "gateway_error",
      "insufficient_balance",
      "invalid_request",
      "network_error"
    ],
    required: false
    // No default - field will be undefined if not set, which is fine
  },
  
  errorMessage: {
    type: String,
    default: null
  },
  
  // ========== CALLBACK INFORMATION ==========
  callbackReceived: {
    type: Boolean,
    default: false
  },
  
  callbackData: {
    type: mongoose.Schema.Types.Mixed,
    default: null
  },
  
  callbackReceivedAt: {
    type: String,
    default: null
  },
  
  // ========== IDEMPOTENCY ==========
  idempotencyKey: {
    type: String,
    default: null,
    index: true
  },
  
  requestHash: {
    type: String,
    default: null
  },
  
  // ========== TIMESTAMPS ==========
  createdAt: {
    type: String,
    default: () => moment().tz("Asia/Kolkata").format(),
    index: true
  },
  
  updatedAt: {
    type: String,
    default: () => moment().tz("Asia/Kolkata").format()
  },
  
  // ========== STATUS TRANSITION TIMESTAMPS ==========
  initiatedAt: {
    type: String,
    default: () => moment().tz("Asia/Kolkata").format()
  },
  
  processingAt: {
    type: String,
    default: null
  },
  
  pendingAt: {
    type: String,
    default: null
  },
  
  successAt: {
    type: String,
    default: null
  },
  
  failedAt: {
    type: String,
    default: null
  },
  
  reversedAt: {
    type: String,
    default: null
  }
});

// Pre-save hook to update updatedAt and status timestamps
transactionSchema.pre("save", function (next) {
  this.updatedAt = moment().tz("Asia/Kolkata").format();
  
  // Update status-specific timestamp
  const now = moment().tz("Asia/Kolkata").format();
  if (this.isNew || this.isModified('status')) {
    switch (this.status) {
      case "INITIATED":
        if (!this.initiatedAt) this.initiatedAt = now;
        break;
      case "PROCESSING":
        if (!this.processingAt) this.processingAt = now;
        break;
      case "PENDING":
        if (!this.pendingAt) this.pendingAt = now;
        break;
      case "SUCCESS":
        if (!this.successAt) this.successAt = now;
        break;
      case "FAILED":
        if (!this.failedAt) this.failedAt = now;
        break;
      case "REVERSED":
        if (!this.reversedAt) this.reversedAt = now;
        break;
    }
  }
  
  next();
});

// Indexes
transactionSchema.index({ userId: 1 });
transactionSchema.index({ merchantId: 1 });
transactionSchema.index({ platformTransactionId: 1 });
transactionSchema.index({ gatewayTransactionId: 1 });
transactionSchema.index({ status: 1 });
transactionSchema.index({ createdAt: 1 });
transactionSchema.index({ idempotencyKey: 1 });
transactionSchema.index({ orderId: 1 });
transactionSchema.index({ gatewayName: 1 });

// Compound indexes
transactionSchema.index({ userId: 1, status: 1 });
transactionSchema.index({ merchantId: 1, status: 1 });
transactionSchema.index({ gatewayName: 1, status: 1 });

const Transaction = mongoose.model("Transaction", transactionSchema);

export default Transaction;

