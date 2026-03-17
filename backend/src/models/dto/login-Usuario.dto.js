const Joi = require("joi");

const LoginUsuarioDto = Joi.object({
  email: Joi.string().email().required(),

  password: Joi.string().required(),
});

module.exports = { LoginUsuarioDto };
