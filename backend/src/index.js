require("./models/index");
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const swaggerSpec = require("./config/swagger");
const swaggerUi = require("swagger-ui-express");
const sequelize = require("./config/db");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("🚀 API de Fichajes funcionando");
});

// Aquí irán tus rutas más adelante
// app.use('/api/fichajes', require('./routes/fichajes'));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
console.log("Swagger disponible en http://localhost:3000/api-docs");

app.use("/", require("./routes/user.routes"));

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
