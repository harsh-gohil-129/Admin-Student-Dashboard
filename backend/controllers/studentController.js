const Student = require("../models/Student");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { validationResult } = require("express-validator");

exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find({ isActive: true }).sort({
      enrollmentDate: -1,
    });
    res.json({
      students: students.map((student) => ({
        id: student._id,
        name: student.name,
        email: student.email,
        course: student.course,
        enrollmentDate: student.enrollmentDate.toISOString().split("T")[0],
      })),
    });
  } catch (error) {
    console.error("Get students error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.createStudent = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, email, course } = req.body;
    const existingStudent = await Student.findOne({ email });
    const existingUser = await User.findOne({ email });
    if (existingStudent || existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }
    const tempPassword = Math.random().toString(36).slice(-8);
    const hashedPassword = await bcrypt.hash(tempPassword, 12);
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: "student",
      course,
    });
    await user.save();
    const student = new Student({
      userId: user._id,
      name,
      email,
      course,
    });
    await student.save();
    res.status(201).json({
      message: "Student created successfully",
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        course: student.course,
        enrollmentDate: student.enrollmentDate.toISOString().split("T")[0],
      },
      tempPassword,
    });
  } catch (error) {
    console.error("Create student error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, email, course } = req.body;
    const studentId = req.params.id;
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    const existingStudent = await Student.findOne({
      email,
      _id: { $ne: studentId },
    });
    if (existingStudent) {
      return res.status(400).json({ message: "Email already exists" });
    }
    student.name = name;
    student.email = email;
    student.course = course;
    await student.save();
    await User.findByIdAndUpdate(student.userId, { name, email, course });
    res.json({
      message: "Student updated successfully",
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        course: student.course,
        enrollmentDate: student.enrollmentDate.toISOString().split("T")[0],
      },
    });
  } catch (error) {
    console.error("Update student error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const studentId = req.params.id;
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    student.isActive = false;
    await student.save();
    await User.findByIdAndUpdate(student.userId, { isActive: false });
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    console.error("Delete student error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
