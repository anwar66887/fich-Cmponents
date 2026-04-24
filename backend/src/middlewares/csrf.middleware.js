const crypto = require("crypto");

/**
 * CSRF token generation and validation middleware
 * Using double-submit cookie pattern
 */

// Store CSRF tokens (in production, use Redis)
const csrfTokens = new Map();

const generateCsrfToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

// Middleware to generate CSRF token for GET requests
const csrfTokenGenerator = (req, res, next) => {
  if (req.method === "GET" || req.method === "HEAD" || req.method === "OPTIONS") {
    const token = generateCsrfToken();
    csrfTokens.set(token, { createdAt: Date.now(), ip: req.ip });
    
    // Set CSRF token in header (client reads this)
    res.setHeader("X-CSRF-Token", token);
    req.csrfToken = token;
  }
  next();
};

// Middleware to validate CSRF token for state-changing operations
const csrfTokenValidator = (req, res, next) => {

  if (req.path.includes("/api-docs") || req.path.includes("/api-docs/")) {
    return next();
  }

  // Skip CSRF validation for requests from Swagger UI (development convenience)
  const referer = req.get("referer") || "";
  if (referer.includes("/api-docs")) {
    return next();
  }

  // Skip CSRF validation for public auth endpoints
  const publicAuthPaths = ["/users/login", "/users/register", "/users/refresh", "/users/logout"];
  if (publicAuthPaths.includes(req.path)) {
    return next();
  }

  // Only validate for state-changing methods
  if (!["POST", "PUT", "DELETE", "PATCH"].includes(req.method)) {
    return next();
  }

  const token = req.headers["x-csrf-token"] || req.body.csrfToken;

  if (!token) {
    return res.status(403).json({ message: "CSRF token faltante." });
  }

  const tokenData = csrfTokens.get(token);

  if (!tokenData) {
    return res.status(403).json({ message: "Token CSRF inválido." });
  }

  // Check token age (5 minutes)
  if (Date.now() - tokenData.createdAt > 5 * 60 * 1000) {
    csrfTokens.delete(token);
    return res.status(403).json({ message: "Token CSRF expirado." });
  }

  // Verify IP match (optional but recommended)
  if (tokenData.ip !== req.ip) {
    return res.status(403).json({ message: "Origen del token no coincide." });
  }

  // Token is valid, consume it
  csrfTokens.delete(token);
  req.csrfTokenValid = true;

  next();
};

module.exports = { csrfTokenGenerator, csrfTokenValidator, generateCsrfToken };
