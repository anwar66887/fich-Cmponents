const Joi = require("joi");

const loginUsuarioDto = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "El formato del email no es válido.",
    "any.required": "Este campo es obligatorio.",
    "string.empty": "Este campo es obligatorio.",
  }),

  password: Joi.string().min(8).required().messages({
    "string.min": "La contraseña debe tener al menos 8 caracteres.",
    "any.required": "Este campo es obligatorio.",
    "string.empty": "Este campo es obligatorio.",
  }),
});

module.exports = loginUsuarioDto;
