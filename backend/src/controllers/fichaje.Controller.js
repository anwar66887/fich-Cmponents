const { Fichaje } = require("../models/index");
const Usuario = require("../models/Usuario");
const { Sequelize } = require("sequelize");

const fichaje = async (req, res) => {
  const userId = req.usuario.id;
  const { latitud, longitud } = req.body;
  const now = new Date();
  try {
    const fichajeAbierto = await Fichaje.findOne({
      where: {
        usuario_id: userId,
        fecha_hora_salida: null,
      },
    });

    if (fichajeAbierto) {
      await fichajeAbierto.update({
        fecha_hora_salida: now,
        latitud_salida: latitud,
        longitud_salida: longitud,
      });
      return res.status(200).json({
        action: "check-out",
        message: "Fichaje de salida registrado con éxito.",
        data: fichajeAbierto,
      });
    } else {
      const fichajeEntrada = await Fichaje.create({
        usuario_id: userId,
        fecha_hora_entrada: now,
        latitud_entrada: latitud,
        longitud_entrada: longitud,
        fecha_hora_salida: null,
      });
      return res.status(201).json({
        action: "check-in",
        message: "Fichaje de entrada registrado con éxito.",
        data: fichajeEntrada,
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al registrar el fichaje." });
  }
};

const historialFichajes = async (req, res) => {
  try {
    const historial = await Fichaje.findAll({
      where: { usuario_id: req.usuario.id },
      order: [["fecha_hora_entrada", "DESC"]],
      // attributes: {
      //   include: [
      //     [
      //       Sequelize.literal("fecha_hora_salida - fecha_hora_entrada"),
      //       "duracion_jornada",
      //     ],
      //   ],
      // },
    });

    if (historial.length === 0) {
      return res.status(404).json({ message: "No hay historial." });
    }

    return res.status(200).json({
      message: "Historial de fichajes obtenido con éxito.",
      data: historial,
    });
  } catch (error) {
    console.error("Error al obtener el historial de fichajes.");
    res.status(500).json({
      message: "Error al obtener el historial de fichajes.",
      error: error.message,
    });
  }
};

const historialFichajesID = async (req, res) => {
  try {
    const { id } = req.params;

    const historial = await Fichaje.findAll({
      where: { usuario_id: id },
      order: [["fecha_hora_entrada", "DESC"]],
      attributes: {
        include: [
          [
            Sequelize.literal("fecha_hora_salida - fecha_hora_entrada"),
            "duracion_jornada",
          ],
        ],
      },
    });

    if (historial.length === 0) {
      return res
        .status(404)
        .json({ message: "No hay historial para este usuario." });
    }

    return res.status(200).json({
      message: "Historial del usuario obtenido.",
      data: historial,
    });
  } catch (error) {
    console.error("Error al obtener el historial de fichajes.");
    res.status(500).json({
      message: "Error al obtener el historial de fichajes.",
      error: error.message,
    });
  }
};

module.exports = { fichaje, historialFichajes, historialFichajesID };
