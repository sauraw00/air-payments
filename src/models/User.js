import mongoose from 'mongoose';
import moment from 'moment-timezone';
import crypto from 'crypto';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
  // ========== IDENTIFICATION & AUTHENTICATION ==========
  merchantId: {
    type: String,
    required: true,
    unique: true,
    index: true,
    trim: true
  },
  
  password: {
    type: String,
    required: true
    // Hashed using bcrypt
  },
  
  plain_password: {
    type: String,
    required: false,
    select: false // Never include in queries by default for security
    // Plain text password stored for recovery/debugging purposes
    // NOT returned in API responses for security
  },
  
  // ========== API CREDENTIALS ==========
  apiKey: {
    type: String,
    required: true,
    unique: true,
    index: true
    // MD5 hash of secretKey
  },
  
  secretKey: {
    type: String,
    required: true,
    length: 32 // Exactly 32 characters for encryption
  },
  
  // ========== CLIENT CONFIGURATION ==========
  callbackUrl: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^https?:\/\//.test(v);
      },
      message: 'Callback URL must be a valid HTTP/HTTPS URL'
    }
  },
  
  // ========== WHITELISTING ==========
  allowedIpAddresses: {
    type: [String],
    default: []
  },
  
  allowedUrls: {
    type: [String],
    default: []
  },
  
  // ========== BALANCE MANAGEMENT ==========
  netBalance: {
    type: Number,
    default: 0,
    min: 0
  },
  
  initiatedAmount: {
    type: Number,
    default: 0,
    min: 0
  },
  
  successAmount: {
    type: Number,
    default: 0,
    min: 0
  },
  
  // ========== TRANSACTION LIMITS ==========
  minimumBalance: {
    type: Number,
    default: 0,
    min: 0
  },
  
  maximumBalance: {
    type: Number,
    default: 0,
    min: 0
  },
  
  // ========== CHARGE CONFIGURATION ==========
  chargePercentage: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  
  totalCharges: {
    type: Number,
    default: 0,
    min: 0
  },
  
  // ========== GATEWAY ASSIGNMENT ==========
  gatewayIdentifier: {
    type: String,
    required: true,
    index: true,
    validate: {
      validator: function(v) {
        // Format: "provider-id" e.g., "airpay-1", "88mids-1", "911pay-1"
        // Allow alphanumeric provider names (e.g., "911pay", "88mids")
        return /^[a-z0-9]+-\d+$/.test(v);
      },
      message: 'gatewayIdentifier must be in format "provider-id" (e.g., "airpay-1", "911pay-1")'
    }
  },
  
  gatewayProvider: {
    type: String,
    required: true,
    enum: ["airpay", "88mids", "911pay", "indiape", "payforme"],
    index: true
  },
  
  // DEPRECATED: Keep for backward compatibility during migration
  // Will be removed in future version
  airpayIdentifier: {
    type: String,
    required: false, // Changed to optional
    index: true
  },
  
  // ========== STATUS ==========
  isActive: {
    type: Boolean,
    default: true,
    index: true
  },
  
  // ========== TIMESTAMPS ==========
  createdAt: {
    type: String,
    default: () => moment().tz("Asia/Kolkata").format()
  },
  
  updatedAt: {
    type: String,
    default: () => moment().tz("Asia/Kolkata").format()
  }
});

// Pre-save hook to update updatedAt and extract gatewayProvider
userSchema.pre("save", function (next) {
  this.updatedAt = moment().tz("Asia/Kolkata").format();
  
  // Auto-extract gatewayProvider from gatewayIdentifier if not set
  if (this.gatewayIdentifier && !this.gatewayProvider) {
    const parts = this.gatewayIdentifier.split('-');
    if (parts.length >= 2) {
      this.gatewayProvider = parts[0].toLowerCase();
    }
  }
  
  // Backward compatibility: If airpayIdentifier exists but gatewayIdentifier doesn't, migrate
  if (this.airpayIdentifier && !this.gatewayIdentifier) {
    this.gatewayIdentifier = `airpay-${this.airpayIdentifier}`;
    this.gatewayProvider = 'airpay';
  }
  
  next();
});

// Generate API key from secretKey (MD5 hash)
userSchema.methods.generateApiKey = function() {
  return crypto.createHash("md5").update(this.secretKey, 'utf8').digest("hex");
};

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  
  try {
    // Store plain password before hashing (for recovery/debugging)
    if (this.isNew || this.isModified("password")) {
      this.plain_password = this.password;
    }
    
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Indexes
userSchema.index({ merchantId: 1 });
userSchema.index({ apiKey: 1 });
userSchema.index({ gatewayIdentifier: 1 });
userSchema.index({ gatewayProvider: 1 });
userSchema.index({ airpayIdentifier: 1 }); // Keep for backward compatibility
userSchema.index({ isActive: 1 });

const User = mongoose.model("User", userSchema);

export default User;

