const Joi = require("joi");

const createCentroDto = Joi.object({
  id: Joi.string().uuid(),

  nombre: Joi.string().required().messages({
    "any.required": "Este campo es obligatorio.",
    "string.empty": "Este campo es obligatorio.",
  }),

  direccion: Joi.string().required().messages({
    "any.required": "Este campo es obligatorio.",
    "string.empty": "Este campo es obligatorio.",
  }),

  latitud: Joi.number().min(-90).max(90).required().messages({
    "any.required": "Este campo es obligatorio.",
    "string.empty": "Este campo es obligatorio.",
  }),

  longitud: Joi.number().min(-180).max(180).required().messages({
    "any.required": "Este campo es obligatorio.",
    "string.empty": "Este campo es obligatorio.",
  }),

  radio_geofence_metros: Joi.number().integer().min(10).default(100),
});

module.exports = createCentroDto;
