const sanitizeUser = (user) => {
  return {
    _id: user._id,
    name: user.name,
    qualification: user.qualification,
    yoe: user.yoe,
    employment: user.employment,
    subjects: user.subjects,
    email: user.email,
    dob: user.dob,
    mobNumber: user.mobNumber,
    gender: user.gender,
    city: user.city,
    pincode: user.pincode,
    bio: user.bio,
    userType: user.userType
  };
};

module.exports = sanitizeUser;