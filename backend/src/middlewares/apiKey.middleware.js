const apiKeyGuard = (req, res, next) => {
  const publicRoutes = [
    //Se añaden aquí las rutas exentas de la protección.
    "/healthcheck",
  ];

  if (publicRoutes.includes(req.path)) {
    return next();
  }
  try {
    const apiKey = req.header("x-api-key");

    if (!apiKey) {
      return res.status(401).json({
        message: "Acceso denegado. No se proporcionó una API Key.",
      });
    }

    const validApiKey = process.env.API_KEY;

    if (apiKey !== validApiKey) {
      return res.status(403).json({
        message: "API Key inválida o expirada.",
      });
    }
    next();
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = apiKeyGuard;
