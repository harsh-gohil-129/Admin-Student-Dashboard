const express = require("express");
const router = express.Router();
const {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");
const { authenticateToken, requireAdmin } = require("../middleware/auth");
const { body } = require("express-validator");

const validateStudent = [
  body("name").notEmpty().trim().withMessage("Name is required"),
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Valid email is required"),
  body("course").notEmpty().withMessage("Course is required"),
];

router.get("/", authenticateToken, requireAdmin, getAllStudents);
router.post(
  "/",
  authenticateToken,
  requireAdmin,
  validateStudent,
  createStudent
);
router.put(
  "/:id",
  authenticateToken,
  requireAdmin,
  validateStudent,
  updateStudent
);
router.delete("/:id", authenticateToken, requireAdmin, deleteStudent);

module.exports = router;
