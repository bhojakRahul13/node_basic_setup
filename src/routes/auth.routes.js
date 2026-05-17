const router = require("express").Router();

const authController = require("../controllers/auth.controller");

const upload = require("../middlewares/upload.middleware");
const { registerValidation } = require("../validations/auth.validation");
const validateData = require("../middlewares/validation.middleware");

router.post(
  "/register",
  upload.single("image"),
  registerValidation,
  validateData,
  authController.register,
);

router.post("/login", authController.login);

module.exports = router;
