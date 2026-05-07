const express = require("express");
const {
  register,
  login,
  me,
  getAllUsers,
} = require("../controllers/authController");

const authorize = require("../middlewares/roleMiddleware");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/me", protect, me);
router.get("/users", protect, authorize("ADMIN"), getAllUsers);

module.exports = router;
