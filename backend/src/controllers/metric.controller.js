const { Sequelize, Model } = require("sequelize");
const {
  CentroTrabajo,
  Usuario,
  Fichaje,
  sequelize,
} = require("../models/index");

const centrosMetrics = async (req, res) => {
  try {
    const operador = req.usuario;
    const { centro_id: idBuscada } = req.query;

    const whereCondition = {};

    if (operador.rol === "superadmin") {
      if (idBuscada) whereCondition.id = idBuscada;
    } else {
      const centroAdmin = operador.centro_id;

      if (!centroAdmin) {
        return res.status(403).json({
          message: "Tu admin no tiene un centro de trabajo asignado.",
        });
      }
      whereCondition.id = centroAdmin;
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
            AND f.fecha_hora_salida IS NOT NULL
            AND f.fecha_hora_entrada >= NOW() - INTERVAL '7 days'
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
            AND f.fecha_hora_entrada < CURRENT_DATE + INTERVAL '1 day'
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
      centro_id: m.id,
      nombre_centro: m.nombre,
      total_usuarios: parseInt(m.getDataValue("total_usuarios") || 0),
      promedio_horas_semanales: parseFloat(
        m.getDataValue("promedio_horas_semanales"),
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
    console.error("Error al obtener métricas de centro:", error);
    return res.status(500).json({
      message: "Error al procesar las métricas de los centros.",
      error: error.message,
    });
  }
};

const usersMetrics = async (req, res) => {
  try {
    const operador = req.usuario;
    const { user_id, centro_id: idBuscada } = req.query;

    const whereCondition = {};

    if (operador.rol === "superadmin") {
      if (idBuscada) whereCondition.centro_id = idBuscada;
    } else {
      whereCondition.centro_id = operador.centro_id;
    }
    if (user_id) {
      whereCondition.id = user_id;
    }

    const metricas = await Usuario.findAll({
      where: whereCondition,
      attributes: [
        "id",
        "nombre",
        "centro_id",
        [
          Sequelize.literal(`(
            SELECT COUNT(*)
            FROM fichajes AS f
            WHERE f.usuario_id = "Usuario".id
              AND f.fecha_hora_salida IS NOT NULL
          )`),
          "jornadas_completadas",
        ],
        [
          Sequelize.literal(`(
            SELECT COUNT(dias)::integer
            FROM generate_series(
              GREATEST(CURRENT_DATE - INTERVAL '1 year', "Usuario"."createdAt")::date,
              (CURRENT_DATE - INTERVAL '1 day')::date,
              INTERVAL '1 day'
            ) AS dias
            WHERE EXTRACT(ISODOW FROM dias) < 6
              AND NOT EXISTS (
                SELECT 1 FROM fichajes AS f
                WHERE f.usuario_id = "Usuario".id
                AND f.fecha_hora_entrada::date = dias::date
              )
          )`),
          "ausencias_ultimo_año",
        ],
        [
          Sequelize.literal(`(
          SELECT ROUND(AVG(
            EXTRACT(
              EPOCH FROM (f.fecha_hora_salida - f.fecha_hora_entrada)) / 3600)::numeric, 2
          )
          FROM Fichajes AS f
          WHERE f.usuario_id = "Usuario".id
            AND f.fecha_hora_salida IS NOT NULL
            AND f.fecha_hora_entrada >= (NOW() - INTERVAL '7 days')
          )`),
          "promedio_horas_semanales",
        ],
      ],
      include: [
        {
          model: CentroTrabajo,
          attributes: ["nombre"],
        },
      ],
    });

    if (metricas.length === 0) {
      return res.status(404).json({
        message: "No se encontraron usuarios o no tienes permisos.",
      });
    }

    const data = metricas.map((m) => ({
      usuario_id: m.id,
      nombre_usuario: m.nombre,
      centro_id: m.centro_id,
      jornadas_completadas: parseInt(
        m.getDataValue("jornadas_completadas") || 0,
      ),
      promedio_horas_semanales: parseFloat(
        m.getDataValue("promedio_horas_semanales"),
      ),
      ausencias_ultimo_año: parseInt(m.getDataValue("ausencias_ultimo_año")),
    }));

    return res.status(200).json({
      message: "Métricas obtenidas correctamente.",
      data: data,
    });
  } catch (error) {
    console.error("Error al obtener las métricas de usuario: ", error);
    res.status(500).json({
      message: "Error al procesar las métricas de los usuarios.",
      error: error.message,
    });
  }
};

module.exports = { centrosMetrics, usersMetrics };
