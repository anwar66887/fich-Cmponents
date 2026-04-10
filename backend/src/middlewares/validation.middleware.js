const validateDto = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errorMessage = error.details.map((detail) => ({
        campo: detail.context.key,
        mensaje: detail.message,
      }));

      return res.status(400).json({
        message: "Error de validación de datos.",
        errors: errorMessage,
      });
    }

    req.body = value;
    next();
  };
};

module.exports = validateDto;
