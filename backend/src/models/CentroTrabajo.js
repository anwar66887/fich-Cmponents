const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("./index.js");

module.exports = (squelize) => {
  const CentroTrabajo = sequelize.define(
    "CentroTrabajo",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },
      nombre: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      direccion: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      latitud: {
        type: DataTypes.DECIMAL(10, 8),
        allowNull: false,
      },
      longitud: {
        type: DataTypes.DECIMAL(10, 8),
        allowNull: false,
      },
      radio_geofence_metros: {
        type: DataTypes.FLOAT,
        allowNull: false,
      },
    },
    {
      tableName: "centros_trabajo",
    },
  );
  return CentroTrabajo;
};
