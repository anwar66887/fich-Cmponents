const { CentroTrabajo } = require("../models/index");

const create = async (req, res) => {
  try {
    const { nombre, direccion, latitud, longitud, radio } = req.body;

    // Verificación de la existencia del centro

    const existingCentro = await CentroTrabajo.findOne({
      where: { nombre: nombre },
    });
    if (existingCentro) {
      return res
        .status(400)
        .json({ message: "Ya hay un centro registrado con este nombre." });
    }

    // Creación del nuevo centro

    const newCentro = await CentroTrabajo.create({
      nombre,
      direccion,
      latitud,
      longitud,
      radio_geofence_metros: radio || 100,
    });

    return res.status(201).json({
      message: "Centro de trabajo creado.",
      data: newCentro,
    });
  } catch (error) {
    console.error("Error en createCentro:", error);
    return res.status(500).json({
      message: "Error al crear el centro de trabajo.",
      error: error.message,
    });
  }
};

const getAllCentros = async (req, res) => {
  try {
    const { id } = req.query;
    const operador = req.usuario;

    const whereCondition = {};

    if (operador.rol !== "superadmin") {
      if (id && id != operador.centro_id) {
        return res.status(403).json({
          message: "Acceso denegado: No tienes permiso para ver otros centros.",
        });
      }
      whereCondition.id = operador.centro_id;
    } else {
      if (id) {
        whereCondition.id = id;
      }
    }

    const centros = await CentroTrabajo.findAll({
      where: whereCondition,
    });

    if (id && centros.length === 0) {
      return res
        .status(404)
        .json({ message: "Centro de trabajo no encontrado." });
    }

    return res.status(200).json({
      message: "Lista de centros obtenida.",
      data: centros,
    });
  } catch (error) {
    console.error("Error al obtener centros de trabajo: ", error);
    return res.status(500).json({
      message: "Error al obtener la lista de centros.",
      error: error.message,
    });
  }
};

module.exports = { create, getAllCentros };
