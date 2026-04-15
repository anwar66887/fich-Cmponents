/**
 * @file definition.js
 * @description Swagger OpenAPI definition
 */

const securitySchemes = require("./security-schemes");
const schemas = require("./schemas");

module.exports = {
  openapi: "3.0.0",
  info: {
    title: "API de Fichajes",
    version: "1.0.0",
    description:
      "Documentación de la API para el control de presencia y fichajes.",
  },
  servers: [
    {
      url: "http://localhost:3000",
    },
  ],
  security: [
    {
      cookieAuth: [],
    },
  ],
  components: {
    securitySchemes,
    schemas,
  },
};
