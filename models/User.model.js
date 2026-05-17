const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    qualification: {
      type: String,
      required: true
    },

    yoe: {
      type: Number,
      default: 0
    },

    employment: {
      type: String,
      enum: [
        "private tutor",
        "govt. school teacher",
        "private school teacher",
        "trainer"
      ]
    },

    subjects: [
      {
        type: String
      }
    ],

    email: {
      type: String,
      required: true,
      unique: true
    },

    password: {
      type: String,
      required: true
    },

    dob: {
      type: Date,
      required: true
    },

    mobNumber: {
      type: Number,
      required: true
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Others"]
    },

    city: {
      type: String,
      required: true
    },

    pincode: {
      type: Number,
      required: true
    },

    bio: {
      type: String
    },

    userType: {
      type: String,
      enum: ["Student", "Teacher"],
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);