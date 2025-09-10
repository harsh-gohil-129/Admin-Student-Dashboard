const express = require("express");
const router = express.Router();
const {
  getProfile,
  updateProfile,
} = require("../controllers/profileController");
const { authenticateToken } = require("../middleware/auth");
const { body } = require("express-validator");

const validateProfile = [
  body("name").notEmpty().trim().withMessage("Name is required"),
  body("email")
    .isEmail()
    .normalizeEmail()
    .withMessage("Valid email is required"),
  body("course").notEmpty().withMessage("Course is required"),
];

router.get("/", authenticateToken, getProfile);
router.put("/", authenticateToken, validateProfile, updateProfile);

module.exports = router;
