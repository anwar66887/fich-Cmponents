const jwt = require("jsonwebtoken");

const generateTokens = (usuario) => {
  const accessToken = jwt.sign(
    { id: usuario.id, rol: usuario.rol },
    process.env.JWT_SECRET,
    { expiresIn: "15m" },
  );

  const refreshToken = jwt.sign(
    { id: usuario.id, type: "refresh" },
    process.env.JWT_SECRET + "_refresh",
    { expiresIn: "7d" },
  );

  return { accessToken, refreshToken };
};

module.exports = { generateTokens };
