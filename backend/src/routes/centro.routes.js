const express = require("express");
const centroController = require("../controllers/centro.Controller");
const createCentroDto = require("../models/dto/create-CentroTrabajo.dto");
const { requireRole, protect } = require("../middlewares/auth.middleware");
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

// console.log("🕵️ DEBUG CENTROS:", {
//   protect: typeof protect,
//   requireRole: typeof requireRole,
//   validateDto: typeof validateDto,
//   createController: typeof centroController.create,
// });
//--Centros--//
router.post(
  "/",
  protect,
  requireRole("superadmin"),
  validateDto(createCentroDto),
  centroController.create,
);

router.get(
  "/",
  protect,
  requireRole("admin", "superadmin"),
  centroController.getAllCentros,
);

module.exports = router;
