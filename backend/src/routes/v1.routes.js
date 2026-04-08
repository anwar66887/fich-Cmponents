const express = require("express");
const centroController = require("../controllers/centro.Controller");
const userController = require("../controllers/user.Controller");
const fichajeController = require("../controllers/fichaje.Controller");
const registerUsuarioDto = require("../models/dto/register-Usuario.dto");
const loginUsuarioDto = require("../models/dto/login-Usuario.dto");
const createCentroDto = require("../models/dto/create-CentroTrabajo.dto");
const { protect, isAdmin } = require("../middlewares/auth.middleware");
const validateDto = require("../middlewares/validation.middleware");
const apiKeyGuard = require("../middlewares/apiKey.middleware");
const limiter = require("../middlewares/rateLimit.middleware");

const router = express.Router();

router.use(apiKeyGuard);
router.use(limiter);

//--Usuarios --//
router.post(
  "/users/register",
  protect,
  isAdmin,
  validateDto(registerUsuarioDto),
  userController.register,
);
router.get("/users", protect, userController.getUsers);
router.delete("/users/:id", protect, isAdmin, userController.deleteUser);

//--Autenticación--/
router.post("/auth/login", validateDto(loginUsuarioDto), userController.login);
router.post("/auth/logout", userController.logout);

//--Centros--//
router.post(
  "/centros",
  protect,
  isAdmin,
  validateDto(createCentroDto),
  centroController.create,
);
router.get("/centros", protect, isAdmin, centroController.getAllCentros);

//--Fichajes--//
router.post("/fichajes", protect, fichajeController.fichaje);
router.get("/fichajes/historial", protect, fichajeController.historialFichajes);
router.get(
  "/fichajes/historial/:id",
  protect,
  isAdmin,
  fichajeController.historialFichajesID,
);

module.exports = router;
