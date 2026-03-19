const Joi = require("joi");

const loginUsuarioDto = Joi.object({
  email: Joi.string().email().required(),

  password: Joi.string().required(),
});

module.exports = loginUsuarioDto;
