import Transaction from "../models/Transaction.js";
import moment from "moment-timezone";

/**
 * Get today's total transaction amount for a merchant
 * @param {String} merchantId - Optional: filter by merchant
 */
export const getTodaysTotalTransactionService = async (merchantId) => {
  // IST start & end of today
  const startOfDay = moment()
    .tz("Asia/Kolkata")
    .startOf("day")
    .toDate();

  const endOfDay = moment()
    .tz("Asia/Kolkata")
    .endOf("day")
    .toDate();

  const pipeline = [
    {
      $match: {
        status: "SUCCESS",
        ...(merchantId && { merchantId })
      }
    },

    // convert createdAt (string → Date)
    {
      $addFields: {
        createdDate: {
          $cond: [
            { $eq: [{ $type: "$createdAt" }, "string"] },
            { $toDate: "$createdAt" },
            "$createdAt"
          ]
        }
      }
    },

    // filter by today (IST)
    {
      $match: {
        createdDate: {
          $gte: startOfDay,
          $lte: endOfDay
        }
      }
    },

    // totals
    {
      $group: {
        _id: null,
        totalAmount: { $sum: "$amount" },
        totalTransactions: { $sum: 1 }
      }
    }
  ];

  const result = await Transaction.aggregate(pipeline);

  return {
    totalAmount: result[0]?.totalAmount || 0,
    totalTransactions: result[0]?.totalTransactions || 0
  };
};



export const getTransactionsService = async ({
  merchantId,
  page = 1,
  limit = 10,
  platformTransactionId,
  referenceId,
  utr,
  amount,
  status,
  date
}) => {
  const skip = (page - 1) * limit;

  // 🔐 Always restrict to logged-in merchant
  if (!merchantId) {
    throw new Error("Unauthorized: merchantId missing");
  }

  const filter = { merchantId };

  // 🔍 Search filters (ONLY if present)
  if (platformTransactionId) {
    filter.platformTransactionId = { $regex: platformTransactionId, $options: "i" };
  }

  if (referenceId) {
    filter.referenceId = { $regex: referenceId, $options: "i" };
  }

  if (utr) {
    filter.utr = { $regex: utr, $options: "i" };
  }

  if (amount) {
    filter.amount = Number(amount);
  }

  if (status) {
    filter.status = status;
  }

  // 📅 Date filter (ONLY if passed)
  if (date) {
    const start = moment.tz(date, "Asia/Kolkata").startOf("day").toDate();
    const end = moment.tz(date, "Asia/Kolkata").endOf("day").toDate();

    filter.createdAt = { $gte: start, $lte: end };
  }

  const [rows, total] = await Promise.all([
    Transaction.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .select(
        "userId platformTransactionId referenceId amount currency chargeAmount status utr createdAt"
      )
      .lean(),

    Transaction.countDocuments(filter)
  ]);

  return {
    data: rows,
    pagination: {
      totalRecords: total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
      limit: Number(limit)
    }
  };
};


export const getHourlySuccessAmountService = async ({
  merchantId,
  date
}) => {
  // Default: today (IST)
  const selectedDate = date
    ? moment.tz(date, "Asia/Kolkata")
    : moment.tz("Asia/Kolkata");

  const startOfDay = selectedDate.clone().startOf("day").toDate();
  const endOfDay = selectedDate.clone().endOf("day").toDate();

const aggregation = await Transaction.aggregate([
  {
    $match: {
      merchantId,
      status: "SUCCESS",
      successAt: { $ne: null }
    }
  },

  // Normalize successAt → Date (NO timezone here)
  {
    $addFields: {
      successDate: {
        $cond: [
          { $eq: [{ $type: "$successAt" }, "string"] },
          { $toDate: "$successAt" }, // <-- FIX
          "$successAt"
        ]
      }
    }
  },

  // Filter by IST date range (startOfDay/endOfDay must be IST-based)
  {
    $match: {
      successDate: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    }
  },

  // Group by IST hour (timezone ONLY here)
  {
    $group: {
      _id: {
        hour: {
          $hour: {
            date: "$successDate",
            timezone: "Asia/Kolkata"
          }
        }
      },
      totalAmount: { $sum: "$amount" },
      totalCount: { $sum: 1 }
    }
  },

  {
    $project: {
      _id: 0,
      hour: "$_id.hour",
      totalAmount: 1,
      totalCount: 1
    }
  },

  { $sort: { hour: 1 } }
]);



  // Ensure all 24 hours exist (important for graphs)
  const hourlyData = Array.from({ length: 24 }, (_, hour) => {
    const record = aggregation.find(item => item.hour === hour);

    return {
      hour: `${hour.toString().padStart(2, "0")}:00`,
      totalAmount: record ? record.totalAmount : 0,
      totalCount: record ? record.totalCount : 0
    };
  });

  return {
    date: selectedDate.format("YYYY-MM-DD"),
    timezone: "Asia/Kolkata",
    data: hourlyData
  };
};


/**
 * Get transaction by ID or platformTransactionId
 * @param {String} merchantId - Logged-in merchant ID
 * @param {String} transactionId - Mongo _id or platformTransactionId
 * @returns Transaction document
 */
export const getTransactionByIdService = async (merchantId, transactionId) => {
  if (!transactionId) {
    throw new Error("Transaction ID is required");
  }

  const query = {
    merchantId,
    $or: [
      { _id: transactionId },               // MongoDB ObjectId
      { platformTransactionId: transactionId } // fallback
    ]
  };

  const transaction = await Transaction.findOne(query)
    .select("-__v") // exclude __v
    .lean();        // return plain JS object

  if (!transaction) {
    throw new Error("Transaction not found");
  }

  return transaction;
};