const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_TTL),
  limit: Number(process.env.RATE_LIMIT_MAX),
  handler: (req, res, next, options) => {
    res.status(429).json({
      status: "error",
      code: "TOO_MANY_REQUESTS",
      message:
        "Demasiadas peticiones. Por favor, inténtalo de nuevo más tarde.",
    });
  },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = limiter;
