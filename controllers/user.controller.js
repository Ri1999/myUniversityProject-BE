
const User = require("../models/User.model");
const bcrypt = require("bcryptjs");


// GET PROFILE
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// UPDATE PROFILE
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const {
      name,
      qualification,
      yoe,
      employment,
      subjects,
      password,
      dob,
      mobNumber,
      gender,
      city,
      pincode,
      bio
    } = req.body;

    user.name = name || user.name;
    user.qualification = qualification || user.qualification;
    user.yoe = yoe || user.yoe;
    user.employment = employment || user.employment;
    user.subjects = subjects || user.subjects;
    user.dob = dob || user.dob;
    user.mobNumber = mobNumber || user.mobNumber;
    user.gender = gender || user.gender;
    user.city = city || user.city;
    user.pincode = pincode || user.pincode;
    user.bio = bio || user.bio;

    // PASSWORD UPDATE
    if (password) {
      const salt = await bcrypt.genSalt(10);

      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();

    res.status(200).json({
      message: "Profile updated successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getProfile,
  updateProfile
};