/**
 * @file swagger.js
 * @description Main Swagger configuration and initialization
 */

const swaggerJSDoc = require("swagger-jsdoc");
const definition = require("./definition");
const swaggerUiOptions = require("./ui-options");

const options = {
  definition,
  apis: ["./src/docs/*.yaml"],
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = { swaggerSpec, swaggerUiOptions };
