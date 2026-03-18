const express = require("express");
const cors = require("cors");
const swaggerSpec = require("./config/swagger");
const swaggerUi = require("swagger-ui-express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("🚀 API de Fichajes funcionando");
});

// Aquí irán tus rutas más adelante
// app.use('/api/fichajes', require('./routes/fichajes'));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
console.log("Swagger disponible en http://localhost:3000/api-docs");

app.use("/", require("./routes/user.routes"));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
