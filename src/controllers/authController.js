const { registerUser, loginUser } = require("../services/authService");

const register = async (req, res) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const result = await loginUser(req.body);

    res.status(200).json({
      message: "Login successful",
      ...result,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

const me = async (req, res) => {
  res.status(200).json({
    message: "Protected route works",
    user: req.user,
  });
};

const getAllUsers = async (req, res) => {
  res.status(200).json({
    message: "Admin route works",
  });
};

module.exports = {
  register,
  login,
  me,
  getAllUsers,
};
