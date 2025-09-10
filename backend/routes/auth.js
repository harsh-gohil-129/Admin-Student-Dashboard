const express = require("express");
const router = express.Router();
const { register, login, getMe } = require("../controllers/authController");
const { authenticateToken } = require("../middleware/auth");
const { body } = require("express-validator");

const validateRegistration = [
  body("name").notEmpty().trim().withMessage("Name is required"),
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("role")
    .isIn(["admin", "student"])
    .withMessage("Role must be admin or student"),
  body("course")
    .optional()
    .notEmpty()
    .withMessage("Course is required for students"),
];

const validateLogin = [
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
];

router.post("/register", validateRegistration, register);
router.post("/login", validateLogin, login);
router.get("/me", authenticateToken, getMe);

module.exports = router;
