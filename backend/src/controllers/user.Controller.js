const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const { cookieOptions } = require("../utils/cookieHelper");
const {
  storeRefreshToken,
  revokeRefreshToken,
  revokeAllUserTokens,
  verifyRefreshToken,
} = require("../utils/tokenStore");
const { Usuario } = require("../models/index");

const register = async (req, res) => {
  try {
    const { email } = req.body;

    // Verificación de existencia del usuario

    const existingUsuario = await Usuario.findOne({ where: { email: email } });
    if (existingUsuario)
      return res
        .status(400)
        .json({ message: "Este email ya está registrado." });

    // Creación del nuevo usuario

    const newUsuario = await Usuario.create(req.body);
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
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Busca el usuario en la bd
    const usuario = await Usuario.findOne({ where: { email: email } });
    if (!usuario)
      return res.status(401).json({ message: "Credenciales inválidas." });

    // Compara la contraseña encriptada con la de la bd
    const isMatch = await bcrypt.compare(password, usuario.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Credenciales inválidas." });
    }

    // Genera short-lived access token (15 minutos)
    const accessToken = jwt.sign(
      { id: usuario.id, rol: usuario.rol },
      process.env.JWT_SECRET,
      {
        expiresIn: "15m",
      }
    );

    // Genera long-lived refresh token (7 días)
    const refreshToken = jwt.sign(
      { id: usuario.id, type: "refresh" },
      process.env.JWT_SECRET + "_refresh",
      {
        expiresIn: "7d",
      }
    );

    // Almacena el refresh token
    storeRefreshToken(usuario.id, refreshToken, 7 * 24 * 60 * 60 * 1000);

    // Set access token cookie
    res.cookie("session_token", accessToken, cookieOptions);

    // Set refresh token cookie (HttpOnly, longer expiry)
    const refreshCookieOptions = {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    };
    res.cookie("refresh_token", refreshToken, refreshCookieOptions);

    res.status(200).json({
      message: "Sesión iniciada.",
      token: accessToken,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al iniciar sesión." });
  }
};

const logout = async (req, res) => {
  try {
    // Get refresh token from cookies
    const refreshToken = req.cookies?.refresh_token;

    // Revoke refresh token if exists
    if (refreshToken) {
      revokeRefreshToken(refreshToken);
    }

    // Clear both cookies
    res.clearCookie("session_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    res.clearCookie("refresh_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({ message: "Sesión cerrada." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al cerrar sesión." });
  }
};

const refreshAccessToken = async (req, res) => {
  try {
    const refreshToken = req.cookies?.refresh_token;

    if (!refreshToken) {
      return res.status(401).json({ message: "Token de refresco no encontrado." });
    }

    // Verify refresh token
    try {
      jwt.verify(refreshToken, process.env.JWT_SECRET + "_refresh");
    } catch (error) {
      return res.status(401).json({ message: "Token de refresco inválido o expirado." });
    }

    // Check if token is stored
    const tokenData = verifyRefreshToken(refreshToken);
    if (!tokenData) {
      return res.status(401).json({ message: "Token de refresco revocado." });
    }

    // Get user data
    const usuario = await Usuario.findByPk(tokenData.userId);
    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado." });
    }

    // Generate new access token
    const newAccessToken = jwt.sign(
      { id: usuario.id, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    // Set new access token cookie
    res.cookie("session_token", newAccessToken, cookieOptions);

    res.status(200).json({
      message: "Token renovado.",
      accessToken: newAccessToken,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al renovar el token." });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.usuario;

    const isOwner = user.id === id;
    const isAdmin = user.rol === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "Acceso denegado: No tienes permiso para borrar este usuario.",
      });
    }

    const usuarioEliminado = await Usuario.destroy({
      where: { id: id },
    });

    if (!usuarioEliminado) {
      return res.status(404).json({ message: "Usuario no encontrado." });
    }

    if (isOwner) {
      res.clearCookie("session_token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
      res.clearCookie("refresh_token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
    }

    return res.status(200).json({ message: "Usuario eliminado." });
  } catch (err) {
    res.status(500).json({ error: "Error al intentar eliminar el usuario." });
  }
};

const getUsers = async (req, res) => {
  try {
    const { id: idBuscador, rol: rolBuscador } = req.usuario;
    const { id: idBuscada } = req.query;

    const whereCondition = {};

    if (rolBuscador !== "admin") {
      whereCondition.id = idBuscador;
    } else {
      if (idBuscada) {
        whereCondition.id = idBuscada;
      }
    }
    const usuarios = await Usuario.findAll({
      where: whereCondition,
      attributes: { exclude: ["password"] },
    });

    if (idBuscada && usuarios.length === 0) {
      return res
        .status(404)
        .json({ message: "Usuario no encontrado o sin permiso." });
    }

    return res.status(200).json(usuarios);
  } catch (error) {
    console.error("Error al obtener usuarios.");
    return res.status(500).json({
      message: "Error al obtener la lista de usuarios",
      error: error.message,
    });
  }
};

module.exports = { register, login, logout, refreshAccessToken, deleteUser, getUsers };
