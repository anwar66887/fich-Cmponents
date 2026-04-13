const express = require("express");
const centroController = require("../controllers/centro.Controller");
const createCentroDto = require("../models/dto/create-CentroTrabajo.dto");
const { requireRole, protect } = require("../middlewares/auth.middleware");
const {
  csrfTokenValidator,
  csrfTokenGenerator,
} = require("../middlewares/csrf.middleware");
const validateDto = require("../middlewares/validation.middleware");

const router = express.Router();

// Apply CSRF generation to all routes
router.use(csrfTokenGenerator);

router.post(
  "/",
  protect,
  requireRole("admin", "superadmin"),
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
