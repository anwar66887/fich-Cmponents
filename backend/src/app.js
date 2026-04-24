require("./models/index");
require("dotenv").config({ debug: false });

const express = require("express");
const app = express();
const cors = require("cors");
const { swaggerSpec, swaggerUiOptions } = require("./config/swagger");
const swaggerUi = require("swagger-ui-express");
const cookieParser = require("cookie-parser");

// Middleware
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("🚀 API de Fichajes funcionando");
});

// Aquí irán tus rutas más adelante
// app.use('/api/fichajes', require('./routes/fichajes'));
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, swaggerUiOptions)
);
//console.log("Swagger disponible en http://localhost:3000/api-docs");

app.use("/", require("./routes/user.routes"));
app.use("/api/v1", require("./routes/v1.routes"));
module.exports = app;
