import 
       { getTodaysTotalTransactionService , 
         getTransactionsService,
         getHourlySuccessAmountService,
         getTransactionByIdService 
         }
 from "../services/transaction.service.js";

export const getTodaysTotalTransaction = async (req, res) => {
  try {
    const merchantId = req.query.merchantId; // optional filter by merchant
    const data = await getTodaysTotalTransactionService(merchantId);

    return res.status(200).json({
      success: true,
      message: "Today's total transaction amount fetched successfully",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const getTransactions = async (req, res) => {
  try {
    const merchantId = req.user.merchantId; // from auth middleware

    const result = await getTransactionsService({
      merchantId,
      ...req.query
    });

    return res.status(200).json({
      success: true,
      message: "Transactions fetched successfully",
      ...result
    });
  } catch (error) {
    console.error(error);
    return res.status(401).json({
      success: false,
      message: "Failed to fetch transactions"
    });
  }
}; 

export const hourlySuccessAmountController = async (req, res) => {
  try {
    const merchantId = req.user?.merchantId || req.query.merchantId;
    const { date } = req.query;

    if (!merchantId) {
      return res.status(400).json({
        success: false,
        message: "MerchantId is required"
      });
    }

    const result = await getHourlySuccessAmountService({
      merchantId,
      date
    });

    return res.status(200).json({
      success: true,
      ...result
    });

  } catch (error) {
    console.error("Hourly success amount controller error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch hourly success data"
    });
  }
};

export const getTransactionByIdController = async (req, res) => {
  try {
    const merchantId = req.user.merchantId; // from auth middleware
    const transactionId = req.params.id;

    const transaction = await getTransactionByIdService(merchantId, transactionId);

    res.status(200).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};