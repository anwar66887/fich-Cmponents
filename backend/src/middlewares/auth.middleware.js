const jwt = require("jsonwebtoken");
const { Usuario } = require("../models/index");

const protect = (req, res, next) => {
  // Extract token from Authorization header or cookies
  let token = null;

  // Try to get token from Authorization header (Bearer token)
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.substring(7);
  }
  // Fallback to cookie if no Authorization header
  else if (req.cookies && req.cookies.session_token) {
    token = req.cookies.session_token;
  }

  if (!token) {
    return res.status(401).json({ message: "No hay sesión activa." });
  }

  try {
    if (!process.env.JWT_SECRET) {
      console.error("❌ JWT_SECRET not set in environment");
      return res.status(500).json({ message: "Error: JWT_SECRET not configured" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    return next();
  } catch (error) {
    console.error("JWT verification error:", error.message);
    return res.status(401).json({ message: "Sesión expirada o inválida." });
  }
};

const isAdmin = (req, res, next) => {
  const user = req.user || req.usuario;

  if (!user) {
    return res.status(401).json({ message: "No autenticado." });
  }

  if (user.rol !== "admin") {
    return res.status(403).json({
      message: "Acceso denegado: Se requieren permisos de administrador.",
    });
  }

  next();
};

module.exports = { protect, isAdmin };
