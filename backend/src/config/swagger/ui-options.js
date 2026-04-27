/**
 * @file ui-options.js
 * @description Swagger UI custom options configuration
 */

const customCss = require("./styles");
const customJsStr = require("./auth-script");

module.exports = {
  swaggerOptions: {
    persistAuthorization: true,
    withCredentials: true,
  },
  customCss,
  customJsStr,
};
