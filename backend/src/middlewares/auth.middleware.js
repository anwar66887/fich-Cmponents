const jwt = require("jsonwebtoken");
const { Usuario } = require("../models/index");

const protect = (req, res, next) => {
  const token = req.cookies?.session_token;

  if (token) {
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
  }

  return res.status(401).json({ message: "No hay sesión activa." });
};

const isAdmin = (req, res, next) => {
  const user = req.usuario;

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
