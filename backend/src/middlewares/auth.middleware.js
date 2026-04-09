const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  let token = null;

  // 1. Intentar leer token desde cookie
  if (req.cookies?.session_token) {
    token = req.cookies.session_token;
  }

  // 2. Si no hay cookie, intentar leer desde Authorization: Bearer <token>
  if (!token && req.headers.authorization) {
    const authHeader = req.headers.authorization;

    if (authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }
  }

  // 3. Si no hay token en ningún sitio, devolver 401
  if (!token) {
    return res.status(401).json({ message: "No hay sesión activa." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Usamos req.user como convención principal
    req.user = decoded;

    // Compatibilidad temporal con código antiguo
    req.usuario = decoded;

    next();
  } catch (error) {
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
