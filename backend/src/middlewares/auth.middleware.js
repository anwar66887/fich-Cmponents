const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const token = req.cookies?.session_token;

  if (!token) return res.status(401).json({ message: "No hay sesión activa." });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Sesión expirada o inválida." });
  }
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
