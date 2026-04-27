const { DataTypes } = require("sequelize");
const bcrypt = require("bcrypt");

// Función para encriptar la contraseña
const hashPassword = async (usuario) => {
  const salt = await bcrypt.genSalt(10);
  usuario.password = await bcrypt.hash(usuario.password, salt);
};

module.exports = (sequelize) => {
  const Usuario = sequelize.define(
    "Usuario",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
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
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      rol: {
        type: DataTypes.ENUM("user", "admin", "superadmin"),
        defaultValue: "user",
      },
    },
    {
      tableName: "usuarios",
      hooks: {
        beforeCreate: hashPassword,
        beforeUpdate: async (usuario) => {
          if (usuario.changed("password")) {
            await hashPassword(usuario);
          }
        },
      },
    },
  );
  return Usuario;
};
