const express = require("express");
const userController = require("../controllers/user.Controller");
const validationMiddleware = require("../middlewares/validation.middleware");
const registerDto = require("../models/dto/register-Usuario.dto");
const loginDto = require("../models/dto/login-Usuario.dto");
const protect = require("../middlewares/auth.middleware");

const router = express.Router();

router.post(
  "/register",
  validationMiddleware(registerDto),
  userController.register,
);

router.post("/login", validationMiddleware(loginDto), userController.login);

router.post("/logout", userController.logout);

router.delete("/delete/user:id", protect, userController.deleteUser);

module.exports = router;
