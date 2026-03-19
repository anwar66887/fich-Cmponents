const Joi = require("joi");

const registerUsuarioDto = Joi.object({
  id: Joi.string().uuid(),

  nombre: Joi.string().required(),

  email: Joi.string().email().required().messages({
    "string.email": "El formato del email no es válido.",
  }),

  nif_nie: Joi.string()
    .uppercase()
    .trim()
    .pattern(/^([0-9]{8}[A-Z]|[XYZ][0-9]{7,8}[A-Z])$/i)
    .required()
    .messages({
      "string.pattern.base": "El formato del nie/nif no es válido.",
    }),

  password: Joi.string()
    .min(8)
    .pattern(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/)
    .required()
    .messages({
      "string.min.base": "La contraseña debe tener al menos 8 caracteres.",
      "string.pattern.base":
        "La contraseña debe incluir mayúscula, minúscula y un número.",
    }),
});

module.exports = registerUsuarioDto;
