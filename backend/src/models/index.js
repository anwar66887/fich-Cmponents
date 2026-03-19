const usuarioModel = require("./Usuario");
const fichajeModel = require("./Fichaje");
const centroTrabajoModel = require("./CentroTrabajo");
const sequelize = require("../config/db");

const Usuario = usuarioModel(sequelize);
const Fichaje = fichajeModel(sequelize);
const CentroTrabajo = centroTrabajoModel(sequelize);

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
