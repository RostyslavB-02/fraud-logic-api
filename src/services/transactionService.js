const prisma = require("../config/prisma");

const riskyCountries = ["RU", "KP", "IR"];

const calculateRiskScore = ({ amount, country }) => {
  let riskScore = 0;

  if (amount > 10000) riskScore += 40;

  if (riskyCountries.includes(country)) riskScore += 30;

  const isFraud = riskScore >= 70;

  return { riskScore, isFraud };
};

const createTransaction = async ({ amount, country, deviceIp, userId }) => {
  if (!amount || !country || !deviceIp) {
    throw new Error("All fields are required");
  }

  if (amount <= 0) {
    throw new Error("Amount must be greater than 0");
  }

  const { riskScore, isFraud } = calculateRiskScore({ amount, country });

  const transaction = await prisma.transaction.create({
    data: {
      amount,
      country,
      deviceIp,
      userId,
      riskScore,
      isFraud,
    },
  });

  return transaction;
};

const getMyTransactions = async (userId) => {
  const transactions = await prisma.transaction.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return transactions;
};

const getFraudTransactions = async () => {
  const transactions = await prisma.transaction.findMany({
    where: {
      isFraud: true,
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          role: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return transactions;
};

const getTransactionStats = async () => {
  const totalTransactions = await prisma.transaction.count();

  const fraudTransactions = await prisma.transaction.count({
    where: {
      isFraud: true,
    },
  });

  const safeTransactions = totalTransactions - fraudTransactions;

  const fraudPercentage =
    totalTransactions === 0
      ? 0
      : ((fraudTransactions / totalTransactions) * 100).toFixed(2);

  return {
    totalTransactions,
    fraudTransactions,
    safeTransactions,
    fraudPercentage,
  };
};

module.exports = {
  createTransaction,
  getMyTransactions,
  getFraudTransactions,
  getTransactionStats,
};
