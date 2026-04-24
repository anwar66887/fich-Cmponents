const Joi = require("joi");

const createCentroDto = Joi.object({
  id: Joi.string().uuid(),

  nombre: Joi.string().required(),

  direccion: Joi.string().required(),

  latitud: Joi.number().min(-90).max(90).required(),

  longitud: Joi.number().min(-180).max(180).required(),

  radio_geofence_metros: Joi.number().integer().min(10).default(100),
});

module.exports = createCentroDto;
