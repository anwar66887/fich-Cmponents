const express = require("express");
const app = require("./app");
const sequelize = require("./config/db");
const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Probamos la conexión
    await sequelize.authenticate();
    console.log("✅ Conexión a PostgreSQL exitosa.");

    // Sincronizamos modelos (crea tablas si no existen)
    await sequelize.sync({ alter: true });
    console.log("✅ Modelos sincronizados con la DB.");

    // Iniciamos el servidor
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Error al iniciar el servidor:", error);
    process.exit(1); // Cerramos si la DB falla
  }
}

startServer();

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
