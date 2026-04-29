const jwt = require("jsonwebtoken");
const { Usuario } = require("../models/index");

const protect = async (req, res, next) => {
  let token = req.headers.authorization?.startsWith("Bearer ")
    ? req.headers.authorization.substring(7)
    : req.cookies?.session_token;

  if (!token) {
    return res.status(401).json({ message: "No hay sesión activa." });
  }

  try {
    if (!process.env.JWT_SECRET) {
      console.error("❌ JWT_SECRET sin configurar");
      return res.status(500).json({ message: "Error interno del servidor." });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const usuario = await Usuario.findByPk(decoded.id);

    if (!usuario)
      return res.status(401).json({ message: "Usuario no existe." });

    req.usuario = usuario;
    return next();
  } catch (error) {
    console.error("Error JWT:", error.message);
    return res.status(401).json({ message: "Sesión expirada o inválida." });
  }
};

const requireRole = (...rolesPermitidos) => {
  return (req, res, next) => {
    const user = req.usuario;

    if (!user) {
      return res.status(401).json({ message: "No autenticado." });
    }

    if (!rolesPermitidos.includes(user.rol)) {
      return res.status(403).json({
        message: `Acceso denegado: Se requieren permisos de nivel ${rolesPermitidos.join(" o ")}.`,
      });
    }

    next();
  };
};

const isAdmin = (req, res, next) => {
  const user = req.user || req.usuario;

  if (!user) {
    return res.status(401).json({ message: "No autenticado." });
  }

  if (user.rol !== "admin" || "superadmin") {
    return res.status(403).json({
      message: "Acceso denegado: Se requieren permisos de administrador.",
    });
  }

  next();
};

module.exports = { protect, requireRole, isAdmin };
