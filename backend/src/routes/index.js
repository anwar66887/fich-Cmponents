const express = require("express");
const centroRoutes = require("./centro.routes");
const fichajeRoutes = require("./fichaje.routes");
const userRoutes = require("./user.routes");

const router = express.Router();

router.use("/centros", centroRoutes);
router.use("/fichajes", fichajeRoutes);
router.use("/users", userRoutes);

module.exports = router;
