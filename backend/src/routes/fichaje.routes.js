const express = require("express");
const fichajeController = require("../controllers/fichaje.Controller");
const { protect, isAdmin } = require("../middlewares/auth.middleware");
const { csrfTokenValidator, csrfTokenGenerator } = require("../middlewares/csrf.middleware");

const router = express.Router();

//--Fichajes--//
router.post("/", protect, fichajeController.fichaje);

router.get("/historial", protect, fichajeController.historialFichajes);

router.get(
  "/historial/:id",
  protect,
  isAdmin,
  fichajeController.historialFichajesID,
);

module.exports = router;
