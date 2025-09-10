const User = require("../models/User");
const Student = require("../models/Student");
const { validationResult } = require("express-validator");

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({
      profile: {
        id: user._id,
        name: user.name,
        email: user.email,
        course: user.course,
        enrollmentDate: user.enrollmentDate,
      },
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, email, course } = req.body;
    const existingUser = await User.findOne({
      email,
      _id: { $ne: req.user.id },
    });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email, course },
      { new: true }
    ).select("-password");
    await Student.findOneAndUpdate(
      { userId: req.user.id },
      { name, email, course }
    );
    res.json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        course: user.course,
        enrollmentDate: user.enrollmentDate,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
