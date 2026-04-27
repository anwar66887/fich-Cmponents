import { Sequelize } from "sequelize";
const { CentroTrabajo } = require("../models/CentroTrabajo");

const centrosMetrics = async (req, res) => {
  try {
    const operador = req.usuario;
    const { centro_id: idBuscada } = req.query;

    const whereCondition = {};

    if (operador.rol === "superadmin") {
      if (idBuscada) whereCondition.id = idBuscada;
    } else {
      whereCondition.centro_id = operador.centro_id;
    }

    const metricas = await CentroTrabajo.findAll({
      where: whereCondition,
      attributes: [
        "id",
        "nombre",
        [
          Sequelize.literal(`(
          SELECT COUNT(*)
          FROM Usuarios AS u
          WHERE u.centro_id = "CentroTrabajo".id
        )`),
          "total_usuarios",
        ],
        [
          Sequelize.literal(`(
          SELECT ROUND(AVG(
            EXTRACT(
              EPOCH FROM (f.fecha_hora_salida - f.fecha_hora_entrada)) / 3600)::numeric, 2
          )
          FROM Fichajes AS f
          INNER JOIN Usuarios AS u ON f.usuario_id = u.id
          WHERE u.centro_id = "CentroTrabajo".id
            AND f.fecha_hora_salida US NOT NULL
            AND f.fecha_hora_entrada >= (NOW(), INTERVAL '7 days'
          )`),
          "promedio_horas_semanales",
        ],
        [
          Sequelize.literal(`(
          SELECT COUNT(*)
          FROM Fichajes AS f
          INNER JOIN Usuarios AS u ON f.usuario_id = u.id
          WHERE u.centro_id = "CentroTrabajo".id
            AND f.fecha_hora_entrada >= CURRENT_DATE
            AND f.fecha_hora_entrada >= CURRENT_DATE + INTERVAL '1 day'
        )`),
          "fichajes_sin_cierre_hoy",
        ],
      ],
      order: [["nombre", "ASC"]],
    });

    if (metricas.length === 0) {
      return res.status(404).json({
        message: "No se encontraron centros o no tienes permisos.",
      });
    }

    const data = metricas.map((m) => ({
      id: m.id,
      nombre: m.nombre,
      total_usuarios: parseInt(m.getDataValue("total_usuarios") || 0),
      promedio_horas_semanales: parseFloat(
        m.getDataValue("promedio_horas_semanal"),
      ),
      fichajes_sin_cierre_hoy: parseInt(
        m.getDataValue("fichajes_sin_cierre_hoy"),
      ),
    }));

    return res.status(200).json({
      message: "Métricas obtenidas correctamente.",
      data: data,
    });
  } catch (error) {
    console.error("Error al obtener métricas:", error);
    return res.status(500).json({
      message: "Error al procesar las métricas de los centros.",
      error: error.message,
    });
  }
};

const usersMetrics = async (req, res) => {
  try {
  } catch {}
};

module.exports = { centrosMetrics, usersMetrics };
