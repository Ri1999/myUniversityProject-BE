const User = require("../models/User.model");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const sanitizeUser = require("../utils/sanitizeUser");

// SIGNUP
const signup = async (req, res) => {
  try {
    const {
      name,
      qualification,
      yoe,
      employment,
      subjects,
      email,
      password,
      dob,
      mobNumber,
      gender,
      city,
      pincode,
      bio,
      userType,
    } = req.body;

    // CHECK EMAIL
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    // HASH PASSWORD
    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);

    // CREATE USER
    const user = await User.create({
      name,
      qualification,
      yoe,
      employment,
      subjects,
      email,
      password: hashedPassword,
      dob,
      mobNumber,
      gender,
      city,
      pincode,
      bio,
      userType,
    });

    res.status(201).json({
      message: "User created successfully",
      token: generateToken(user._id),
      user: sanitizeUser(user),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // FIND USER
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // CHECK PASSWORD
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    res.status(200).json({
      message: "Login successful",
      token: generateToken(user._id),
      user: sanitizeUser(user),
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// LOGOUT
const logout = async (req, res) => {
  res.status(200).json({
    message: "Logout successful",
  });
};

module.exports = {
  signup,
  login,
  logout,
};
