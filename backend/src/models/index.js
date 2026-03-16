const sequelize = require("..config/database");
const Usuario = require("./Usuario");
const Fichaje = require("./Fichaje");
const CentroTrabajo = require("./CentroTrabajo");

// 1. Un USUARIO realiza muchos FICHAJES
Usuario.hasMany(Fichaje, { foreignKey: "usuario_id" });
Fichaje.belongsTo(Usuario, { foreignKey: "usuario_id" });

// 2. Un CENTRO tiene muchos USUARIOS
CentroTrabajo.hasMany(Usuario, { foreignKey: "centro_id" });
Usuario.belongsTo(CentroTrabajo, { foreignKey: "centro_id" });

module.exports = {
  sequelize,
  Usuario,
  Fichaje,
  CentroTrabajo,
};
