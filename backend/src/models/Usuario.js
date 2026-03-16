const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("./index.js");

const Usuario = sequelize.define("Usuario", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    allowNull: false,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },
  nif_nie: {
    type: DataTypes.STRING(9),
    unique: true,
    allowNull: false,
    validate: {
      isAlphanumeric: true,
    },
    set(value) {
      this.setDataValue("nif_nie", value.toUpperCase().trim());
    },
  },
  tableName: "usuarios",
});

module.exports = Usuario;
