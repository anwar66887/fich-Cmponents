const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("./index.js");

module.exports = (sequelize) => {
  const Fichaje = sequelize.define(
    "Fichaje",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },
      fecha_hora_entrada: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        allowNull: false,
      },
      latitud_entrada: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      longtidud_entrada: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      fecha_hora_salida: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: null,
      },
      latitud_salida: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      longtidud_salida: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      dispositivo_info: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: "fichajes",
      timestamps: true,
      indexes: [
        {
          name: "idx_fichajes_usuario",
          fields: ["usuario_id"],
        },
        {
          name: "idx_fichajes_entrada",
          fields: ["fecha_hora_entrada"],
        },
      ],
    },
  );
  return Fichaje;
};
