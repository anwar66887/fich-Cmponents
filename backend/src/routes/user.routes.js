const express = require("express");
const userController = require("../controllers/user.Controller");
const registerUsuarioDto = require("../models/dto/register-Usuario.dto");
const loginUsuarioDto = require("../models/dto/login-Usuario.dto");
const { protect, requireRole } = require("../middlewares/auth.middleware");
const {
  csrfTokenValidator,
  csrfTokenGenerator,
} = require("../middlewares/csrf.middleware");
const validateDto = require("../middlewares/validation.middleware");
const apiKeyGuard = require("../middlewares/apiKey.middleware");
const limiter = require("../middlewares/rateLimit.middleware");

const router = express.Router();

router.use(limiter);
// router.use(apiKeyGuard);

// Apply CSRF generation to all routes
router.use(csrfTokenGenerator);

//--Usuarios --//
router.post(
  "/register",
  protect,
  requireRole("admin", "superadmin"),
  validateDto(registerUsuarioDto),
  userController.register,
);

router.get("/", protect, userController.getUsers);
router.delete(
  "/user/:id",
  protect,
  requireRole("admin", "superadmin"),
  userController.deleteUser,
);

//--Autenticación--//
// Public endpoints - no CSRF required
router.post("/login", validateDto(loginUsuarioDto), userController.login);

router.post("/refresh", userController.refreshAccessToken);

router.post("/logout", userController.logout);

module.exports = router;
