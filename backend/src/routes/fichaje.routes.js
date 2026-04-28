const express = require("express");
const fichajeController = require("../controllers/fichaje.Controller");
const { protect, requireRole } = require("../middlewares/auth.middleware");
const {
  csrfTokenValidator,
  csrfTokenGenerator,
} = require("../middlewares/csrf.middleware");
const apiKeyGuard = require("../middlewares/apiKey.middleware");
const limiter = require("../middlewares/rateLimit.middleware");

const router = express.Router();

router.use(limiter);
// router.use(apiKeyGuard);

//--Fichajes--//
router.post("/", protect, fichajeController.fichaje);

router.get("/historial", protect, fichajeController.historialFichajes);

router.get(
  "/historial/:id",
  protect,
  requireRole("admin", "superadmin"),
  fichajeController.historialFichajesID,
);

module.exports = router;
