const express = require("express");
const userController = require("../controllers/user.Controller");
const registerUsuarioDto = require("../models/dto/register-Usuario.dto");
const loginUsuarioDto = require("../models/dto/login-Usuario.dto");
const { protect, isAdmin } = require("../middlewares/auth.middleware");
const validateDto = require("../middlewares/validation.middleware");

const router = express.Router();

//--Usuarios --//
router.post(
  "/register",
  protect,
  isAdmin,
  validateDto(registerUsuarioDto),
  userController.register,
);
router.get("/", protect, userController.getUsers);
router.delete("/delete/user/:id", protect, isAdmin, userController.deleteUser);

//--Autenticación--/
router.post("/login", validateDto(loginUsuarioDto), userController.login);
router.post("/logout", userController.logout);

module.exports = router;
