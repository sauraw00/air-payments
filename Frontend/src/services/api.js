import axios from 'axios';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://192.168.1.7:5001/api',
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT) || 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle connection errors
    if (error.code === 'ECONNREFUSED' || error.message.includes('ERR_CONNECTION_REFUSED')) {
      error.userMessage = 'Cannot connect to the server. Please ensure the API server is running.';
      error.connectionError = true;
    } else if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
      error.userMessage = 'Network error. Please check your internet connection.';
      error.connectionError = true;
    } else if (error.response?.status === 401) {
      // Handle unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      error.userMessage = 'Your session has expired. Please login again.';
    } else if (error.response?.status === 404) {
      error.userMessage = 'The requested resource was not found.';
    } else if (error.response?.status >= 500) {
      error.userMessage = 'Server error. Please try again later.';
    } else {
      error.userMessage = error.response?.data?.message || 'An error occurred. Please try again.';
    }
    return Promise.reject(error);
  }
);

/**
 * Transaction API methods
 */
export const transactionAPI = {
  /**
   * Fetch transactions with filters and pagination
   * @param {Object} params - Query parameters
   * @param {string} params.transactionId - Transaction ID filter
   * @param {string} params.merchantName - Merchant name filter
   * @param {string} params.customerCode - Customer code filter
   * @param {string} params.createdBy - Created by filter
   * @param {string} params.status - Status filter
   * @param {string} params.remark - Remark filter
   * @param {string} params.startDate - Start date (YYYY-MM-DD)
   * @param {string} params.endDate - End date (YYYY-MM-DD)
   * @param {number} params.page - Page number
   * @param {number} params.limit - Items per page
   */
  getTransactions: async (params = {}) => {
    try {
      const response = await apiClient.get('/transaction', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching transactions:', error);
      throw error;
    }
  },

  /**
   * Get transaction by ID (using query parameter)
   * @param {string} transactionId - Transaction ID (platformTransactionId)
   */
  getTransactionById: async (transactionId) => {
    try {
      // Try using query parameter instead of path parameter
      const response = await apiClient.get('/transaction', {
        params: {
          platformTransactionId: transactionId,
          transactionId: transactionId,
        }
      });
      
      // If response is an array, find the matching transaction
      const data = response.data;
      if (Array.isArray(data)) {
        const transaction = data.find(
          txn => txn.platformTransactionId === transactionId || txn.transactionId === transactionId
        );
        return transaction || null;
      }
      
      // If response has data property
      if (data.data) {
        if (Array.isArray(data.data)) {
          const transaction = data.data.find(
            txn => txn.platformTransactionId === transactionId || txn.transactionId === transactionId
          );
          return transaction || null;
        }
        return data.data;
      }
      
      // If response has transactions property
      if (data.transactions && Array.isArray(data.transactions)) {
        const transaction = data.transactions.find(
          txn => txn.platformTransactionId === transactionId || txn.transactionId === transactionId
        );
        return transaction || null;
      }
      
      // If single transaction object
      if (data.platformTransactionId === transactionId || data.transactionId === transactionId) {
        return data;
      }
      
      return data;
    } catch (error) {
      console.error('Error fetching transaction:', error);
      throw error;
    }
  },

  /**
   * Update transaction status
   * @param {string} transactionId - Transaction ID
   * @param {string} status - New status
   */
  updateTransactionStatus: async (transactionId, status) => {
    try {
      const response = await apiClient.patch(`/transaction/${transactionId}/status`, { status });
      return response.data;
    } catch (error) {
      console.error('Error updating transaction status:', error);
      throw error;
    }
  },
};

/**
 * Settlement History API methods
 */
export const settlementAPI = {
  /**
   * Fetch settlement history with filters
   * @param {Object} params - Query parameters
   * @param {string} params.filterBy - Filter by 'Payment Date' or 'Settlement Date'
   * @param {string} params.fromDate - From date (YYYY-MM-DD)
   * @param {string} params.toDate - To date (YYYY-MM-DD)
   * @param {number} params.page - Page number
   * @param {number} params.limit - Items per page
   */
  getSettlementHistory: async (params = {}) => {
    try {
      const response = await apiClient.get('/settlement', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching settlement history:', error);
      throw error;
    }
  },
};

// Export the axios instance for custom requests
export default apiClient;
