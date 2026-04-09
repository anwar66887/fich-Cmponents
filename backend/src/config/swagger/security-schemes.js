/**
 * @file security-schemes.js
 * @description Swagger security schemes configuration
 */

module.exports = {
  cookieAuth: {
    type: "apiKey",
    in: "cookie",
    name: "session_token",
    description: "Token JWT en cookie de sesión",
  },
};
