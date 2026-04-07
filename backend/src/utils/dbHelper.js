const { sequelize, Usuario } = require("../models/index");

const cleanDatabase = async () => {
  try {
    const models = Object.values(sequelize.models);

    for (const model of models) {
      await model.truncate({ cascade: true, restartIdentity: true });
    }
  } catch (error) {
    console.error("Error al limpiar la base de datos de test: ", error);
    throw error;
  }
};

const closeConnection = async () => {
  await sequelize.close();
};

const setupTestDB = () => {
  beforeAll(async () => {
    await sequelize.authenticate();
    await cleanDatabase();
    await Usuario.create({
      nombre: "Juan García",
      email: "juan.garcia@example.com",
      password: "Password123.",
      nif_nie: "12345678Z",
      rol: "admin",
    });
  });

  afterAll(async () => {
    await cleanDatabase();
    await closeConnection();
  });
};

module.exports = { cleanDatabase, closeConnection, setupTestDB };
