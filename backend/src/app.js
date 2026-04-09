require("./models/index");
require("dotenv").config({ debug: false });

const express = require("express");
const app = express();
const cors = require("cors");
const swaggerSpec = require("./config/swagger");
const swaggerUi = require("swagger-ui-express");
const cookieParser = require("cookie-parser");

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("🚀 API de Fichajes funcionando");
});

// Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas
app.use("/", require("./routes/user.routes"));
app.use("/fichaje", require("./routes/fichaje.routes"));
app.use("/centro", require("./routes/centro.routes"));

module.exports = app;