const Joi = require("joi");

const loginUsuarioDto = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "El formato del email no es válido.",
    }),

  password: Joi.string()
    .min(8)
    .required()
    .messages({
      "string.min": "La contraseña debe tener al menos 8 caracteres.",
    }),
});

module.exports = loginUsuarioDto;
