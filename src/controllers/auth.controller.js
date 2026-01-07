import { loginMerchantService, getLoggedInMerchantService, updateCallbackUrlService  } from '../services/auth.service.js';

export const loginMerchant = async (req, res) => {
  try {
    const { merchantId, password } = req.body;

    if (!merchantId || !password) {
      return res.status(400).json({
        success: false,
        message: 'merchantId and password are required'
      });
    }

    const result = await loginMerchantService({ merchantId, password });

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message
    });
  }
};

export const getLoggedInMerchantController = async (req, res) => {
  try {
    const userId = req.user.userId; // Set by auth middleware

    const merchant = await getLoggedInMerchantService(userId);

    return res.status(200).json({
      success: true,
      data: merchant
    });
  } catch (error) {
    console.error("Error fetching logged-in merchant details:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Something went wrong"
    });
  }
};

export const updateCallbackUrlController = async (req, res) => {
  try {
    const merchantId = req.user.merchantId; // from JWT middleware
    const { callbackUrl } = req.body;

    const updatedMerchant = await updateCallbackUrlService(merchantId, callbackUrl);

    res.status(200).json({
      success: true,
      message: "Callback URL updated successfully",
      data: updatedMerchant
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};