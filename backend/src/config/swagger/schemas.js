/**
 * @file schemas.js
 * @description Swagger component schemas
 */

module.exports = {
  UsuarioRegistrado: {
    type: "object",
    required: ["nombre", "email", "nif_nie", "password"],
    properties: {
      nombre: {
        type: "string",
        example: "Juan Pérez",
      },
      email: {
        type: "string",
        format: "email",
        example: "juan@correo.com",
      },
      nif_nie: {
        type: "string",
        example: "12345678A",
      },
      password: {
        type: "string",
        format: "password",
        example: "Password123.",
      },
    },
  },
};
