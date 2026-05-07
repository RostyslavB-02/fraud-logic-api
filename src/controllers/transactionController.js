const {
  createTransaction,
  getMyTransactions: getMyTransactionsService,
  getFraudTransactions: getFraudTransactionsService,
  getTransactionStats: getTransactionStatsService,
} = require("../services/transactionService");

const create = async (req, res) => {
  try {
    const transaction = await createTransaction({
      ...req.body,
      userId: req.user.userId,
    });

    res.status(201).json({
      message: "Transaction created successfully",
      transaction,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

const getMyTransactions = async (req, res) => {
  try {
    const transactions = await getMyTransactionsService(req.user.userId);

    res.json({
      transactions,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getFraudTransactions = async (req, res) => {
  try {
    const transactions = await getFraudTransactionsService();

    res.json({
      transactions,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getTransactionStats = async (req, res) => {
  try {
    const stats = await getTransactionStatsService();

    res.json({
      stats,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  create,
  getMyTransactions,
  getFraudTransactions,
  getTransactionStats,
};
