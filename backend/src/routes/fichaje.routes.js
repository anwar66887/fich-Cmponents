const express = require("express");
const fichajeController = require("../controllers/fichaje.Controller");
const { protect, requireRole } = require("../middlewares/auth.middleware");
const {
  csrfTokenValidator,
  csrfTokenGenerator,
} = require("../middlewares/csrf.middleware");

const router = express.Router();

// Apply CSRF generation to all routes
router.use(csrfTokenGenerator);

router.post("/", protect, fichajeController.fichaje);

router.get("/historial", protect, fichajeController.historialFichajes);

router.get(
  "/admin/historial/:id",
  protect,
  requireRole("admin", "superadmin"),
  fichajeController.historialFichajesID,
);

module.exports = router;
