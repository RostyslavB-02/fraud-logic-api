const express = require("express");
const protect = require("../middlewares/authMiddleware");
const {
  create,
  getMyTransactions,
  getFraudTransactions,
  getTransactionStats,
} = require("../controllers/transactionController");

const router = express.Router();

const authorize = require("../middlewares/roleMiddleware");

router.post("/", protect, create);

router.get("/my", protect, getMyTransactions);

router.get("/fraud", protect, authorize("ADMIN"), getFraudTransactions);

router.get("/stats", protect, authorize("ADMIN"), getTransactionStats);

module.exports = router;
