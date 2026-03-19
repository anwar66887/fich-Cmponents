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
module.exports = protect;
