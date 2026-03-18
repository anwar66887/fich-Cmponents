const validateDto = (dto) => {
  return (req, res, next) => {
    const { error, value } = dto.validate(req.body, {
      abortEarly: false,
      stripUnkown: true,
    });

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(", ");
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
