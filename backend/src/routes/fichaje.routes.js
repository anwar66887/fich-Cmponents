const express = require("express");
const fichajeController = require("../controllers/fichaje.Controller");
const { protect, isAdmin } = require("../middlewares/auth.middleware");

const router = express.Router();

router.post("/", protect, fichajeController.fichaje);

router.get("/historial", protect, fichajeController.historialFichajes);

router.get(
  "/admin/historial/:id",
  protect,
  isAdmin,
  fichajeController.historialFichajesID,
);

module.exports = router;
