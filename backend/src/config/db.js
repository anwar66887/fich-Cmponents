const { Sequelize } = require("sequelize");
require("dotenv").config({ debug: false });

const { DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, DB_DATABASE } = process.env;

const sequelize = new Sequelize(DB_DATABASE, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: "postgres",
  logging: false,
  define: {
    timestamps: true,
  },
});

module.exports = sequelize;
