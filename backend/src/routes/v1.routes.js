const express = require("express");
const centroController = require("../controllers/centro.Controller");
const userController = require("../controllers/user.Controller");
const fichajeController = require("../controllers/fichaje.Controller");
const registerUsuarioDto = require("../models/dto/register-Usuario.dto");
const loginUsuarioDto = require("../models/dto/login-Usuario.dto");
const createCentroDto = require("../models/dto/create-CentroTrabajo.dto");
const { protect, requireRole } = require("../middlewares/auth.middleware");
const validateDto = require("../middlewares/validation.middleware");
const apiKeyGuard = require("../middlewares/apiKey.middleware");
const limiter = require("../middlewares/rateLimit.middleware");

const router = express.Router();

router.use(limiter);
router.use(apiKeyGuard);

//--Usuarios --//
router.post(
  "/users/register",
  protect,
  requireRole("admin", "superadmin"),
  validateDto(registerUsuarioDto),
  userController.register,
);
router.get("/users", protect, userController.getUsers);
router.delete(
  "/users/:id",
  protect,
  requireRole("admin", "superadmin"),
  userController.deleteUser,
);

//--Autenticación--/
router.post("/auth/login", validateDto(loginUsuarioDto), userController.login);
router.post("/auth/logout", userController.logout);

//--Centros--//
router.post(
  "/centros",
  protect,
  requireRole("superadmin"),
  validateDto(createCentroDto),
  centroController.create,
);
router.get(
  "/centros",
  protect,
  requireRole("admin", "superadmin"),
  centroController.getAllCentros,
);

//--Fichajes--//
router.post("/fichajes", protect, fichajeController.fichaje);
router.get("/fichajes/historial", protect, fichajeController.historialFichajes);
router.get(
  "/fichajes/historial/:id",
  protect,
  requireRole("admin", "superadmin"),
  fichajeController.historialFichajesID,
);

module.exports = router;
