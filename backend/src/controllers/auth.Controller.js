const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const validateDto = require("../middlewares/validationMiddleware");

const UsuarioModel = require("../models/Usuario");
const RegisterUsuarioDto = require("../models/dto/register-Usuario.dto");
const LoginUsuarioDto = require("../models/dto/login-UsuarioModel.dto");
const cookieOptions = require("../utils/cookieHelper");

const app = express();

app.post("/register", validateDto(RegisterUsuarioDto), async (req, res) => {
  try {
    const { email } = req.body;

    // Verificación de existencia del usuario

    const existingUsuario = await UsuarioModel.findOne({ email });
    if (existingUsuario)
      return res
        .status(400)
        .json({ message: "Este email ya está registrado." });

    // Creación del nuevo usuario

    const newUsuario = new UsuarioModel(req.body);
    await newUsuario.save();

    const token = jwt.sign({ id: newUsuario.id }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });

    // Se genera una cookie de la sesión y un JWT

    res.cookie("session_token", token, cookieOptions);

    res.status(201).json({
      token,
      message: "Registro exitoso.",
      usuario: {
        id: newUsuario.id,
        nombre: newUsuario.nombre,
        email: newUsuario.email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al registrar el usuario." });
  }
});

app.post("/login", validateDto(LoginUsuarioDto), async (req, res) => {
  try {
    const { email, password } = req.body;

    // Busca el usuario en la bd

    const usuario = await UsuarioModel.findOne({ email });
    if (!usuario)
      return res.status(401).json({ message: "Credenciales inválidas." });

    // Encripta la contraseña y la compara con la de la bd

    const isMatch = await bcrypt.compare(password, usuario.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Credenciales inválidas." });
    }

    // Se genera una cookie de la sesión y un JWT

    const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });

    // Se genera una cookie de la sesión y un JWT

    res.cookie("session_token", token, cookieOptions);

    res.json({
      token,
      message: "Sesión iniciada.",
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Error interno del servidor." });
  }
});

app.post("/logout", async (req, res) => {
  res.clearCookie("session_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });

  return res.status(200).json({ message: "Sesión acabada." });
});

app.delete("/usuario/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;

    // Verifica que el usuario invocado sea el mismo que va a ser borrado

    if (req.usuario.id !== id) {
      return res
        .status(403)
        .json({ message: "No tienes permiso para borrar este usuario." });
    }

    const usuarioEliminado = await UsuarioModel.findByIdAndDelete(id);

    if (!usuarioEliminado) {
      return res.status(404).json({ message: "Usuario no encontrado." });
    }

    res.clearCookie("session_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({ message: "Usuario eliminado." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = { app };
