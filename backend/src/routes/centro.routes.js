const express = require("express");
const centroController = require("../controllers/centro.Controller");
const createCentroDto = require("../models/dto/create-CentroTrabajo.dto");
const { isAdmin, protect } = require("../middlewares/auth.middleware");
const { csrfTokenValidator, csrfTokenGenerator } = require("../middlewares/csrf.middleware");
const validateDto = require("../middlewares/validation.middleware");

const router = express.Router();
console.log("🕵️ DEBUG CENTROS:", { 
  protect: typeof protect, 
  isAdmin: typeof isAdmin, 
  validateDto: typeof validateDto, 
  createController: typeof centroController.create 
});
//--Centros--//
router.post(
  "/",
  protect,
  isAdmin,
  validateDto(createCentroDto),
  centroController.create,
);

router.get("/", protect, isAdmin, centroController.getAllCentros);

module.exports = router;
