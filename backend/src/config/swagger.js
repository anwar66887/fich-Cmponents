const fs = require("fs");
const path = require("path");

const docsPath = path.join(__dirname, "../docs");

const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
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
  },
  apis: ["./src/docs/*.yaml"],
};

const swaggerSpec = swaggerJSDoc(options);

console.log("CONTENIDO DE PATHS:", JSON.stringify(swaggerSpec.paths, null, 2));

module.exports = swaggerSpec;
