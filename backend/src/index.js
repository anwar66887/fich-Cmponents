const app = require("./app");
const sequelize = require("./config/db");

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión a PostgreSQL exitosa.");

    await sequelize.sync({ alter: true });
    console.log("✅ Modelos sincronizados con la DB.");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Servidor corriendo en http://0.0.0.0:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Error al iniciar el servidor:", error);
    process.exit(1);
  }
}

startServer();
