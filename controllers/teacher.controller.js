
const User = require("../models/User.model");


// GET ALL TEACHERS
const getTeachers = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      name,
      city,
      subject,
      yoe
    } = req.query;

    const query = {
      userType: "Teacher"
    };

    // NAME FILTER
    if (name) {
      query.name = {
        $regex: name,
        $options: "i"
      };
    }

    // CITY FILTER
    if (city) {
      query.city = {
        $regex: city,
        $options: "i"
      };
    }

    // SUBJECT FILTER
    if (subject) {
      query.subjects = {
        $in: [new RegExp(subject, "i")]
      };
    }

    // YOE FILTER
    if (yoe) {
      query.yoe = {
        $gte: Number(yoe)
      };
    }

    const skip = (page - 1) * limit;

    const teachers = await User.find(query)
      .select("-password")
      .skip(skip)
      .limit(Number(limit));

    const total = await User.countDocuments(query);

    res.status(200).json({
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
      teachers
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getTeachers
};