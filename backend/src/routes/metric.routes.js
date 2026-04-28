const express = require("express");
const metricController = require("../controllers/metric.controller");
const { requireRole, protect } = require("../middlewares/auth.middleware");
const router = express.Router();
const apiKeyGuard = require("../middlewares/apiKey.middleware");
const limiter = require("../middlewares/rateLimit.middleware");

router.use(limiter);
// router.use(apiKeyGuard);

router.get(
  "/centros",
  protect,
  requireRole("admin", "superadmin"),
  metricController.centrosMetrics,
);

router.get(
  "/users",
  protect,
  requireRole("admin", "superadmin"),
  metricController.usersMetrics,
);

module.exports = router;
