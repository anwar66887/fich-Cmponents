const jwt = require("jsonwebtoken");
const basicAuth = require("express-basic-auth");
const { Usuario } = require("../models/index");

const customAuth = basicAuth({
  authorizer: async (username, password, cb) => {
    try {
      const user = await Usuario.findOne({ where: { email: username } });

      if (!user) {
        return cb(null, false);
      }

      if (password === user.password) {
        return cb(null, true);
      } else {
        return cb(null, false);
      }
    } catch (error) {
      return cb(error, false);
    }
  },
  authorizeAsync: true,
  unauthorizedResponse: { message: "Usuario o contraseña incorrectos." },
});

const protect = (req, res, next) => {
  const token = req.cookies?.session_token;

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.usuario = decoded;
      return next();
    } catch (error) {
      return res.status(401).json({ message: "Sesión expirada o inválida." });
    }
  }

  if (req.headers.authorization) {
    return customAuth(req, res, async () => {
      try {
        const existingUser = await Usuario.findOne({
          where: { email: req.auth.user },
        });
        if (!existingUser) {
          return res.status(401).json({ message: "Usuario no registrado." });
        }
        req.usuario = {
          id: existingUser.id,
          rol: existingUser.rol,
        };
        next();
      } catch (error) {
        return res
          .status(500)
          .json({ message: "Error interno en validación." });
      }
    });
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
