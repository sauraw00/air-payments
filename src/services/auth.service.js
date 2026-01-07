import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { ENV } from '../config/env.js';
import dotenv from 'dotenv';
dotenv.config();

export const loginMerchantService = async ({ merchantId, password }) => {
  // Find merchant
  const user = await User.findOne({ merchantId, isActive: true });

  if (!user) {
    throw new Error('Invalid merchantId or password');
  }

  // Compare password using schema method
  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    throw new Error('Invalid merchantId or password');
  }

  // Generate JWT
  if (!ENV.JWT_SECRET) {
    throw new Error('JWT secret not configured');
  }

  const token = jwt.sign(
    {
      userId: user._id,
      merchantId: user.merchantId,
      gatewayProvider: user.gatewayProvider
    },
    ENV.JWT_SECRET,
    { expiresIn: '1d' }
  );

  return {
    token,
    merchant: {
      merchantId: user.merchantId,
    // apiKey: user.apiKey,
      gatewayProvider: user.gatewayProvider,
      callbackUrl: user.callbackUrl,
      netBalance: user.netBalance
    }
  };
};


/**
 * Get logged-in merchant details
 * @param {String} userId - ID of the logged-in user
 * @returns {Object} merchant details
 */
export const getLoggedInMerchantService = async (userId) => {
  if (!userId) throw new Error("User ID is required");

  // Fetch user but exclude sensitive fields
  const user = await User.findById(userId).select("-password -secretKey -plain_password");

  if (!user) throw new Error("Merchant not found");

  return user;
};

/**
 * Update merchant callback URL
 * @param {String} merchantId - Merchant unique ID
 * @param {String} newUrl - New callback URL
 * @returns Updated merchant document
 */
export const updateCallbackUrlService = async (merchantId, newUrl) => {
  if (!newUrl) {
    throw new Error("Callback URL cannot be empty");
  }

  // Validate URL format
  const urlPattern = /^https?:\/\//;
  if (!urlPattern.test(newUrl)) {
    throw new Error("Invalid URL format. Must start with http:// or https://");
  }

  const updatedMerchant = await User.findOneAndUpdate(
    { merchantId },
    { callbackUrl: newUrl },
    { new: true, runValidators: true } // return updated doc & enforce schema validation
  );

  if (!updatedMerchant) {
    throw new Error("Merchant not found");
  }

  return updatedMerchant;
};