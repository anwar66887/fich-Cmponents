const request = require("supertest");
const { Usuario } = require("../models/index");

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 24 * 60 * 60 * 1000,
};

/**
 * Utilidad para crear usuarios en los archivos de prueba
 */
const authCookie = async (app, userCredentials, role = "user") => {
  const { email, password } = userCredentials;

  const [user] = await Usuario.findOrCreate({
    where: { email },
    defaults: {
      nombre: "Test User",
      password: password,
      nif_nie: `TEST${Math.random().toString(36).substring(2, 5)}`,
      rol: role,
    },
  });

  if (user.rol !== role) {
    user.rol = role;
    await user.save();
  }

  const response = await request(app).post("/users/login").send({
    email,
    password,
  });

  if (response.status !== 200) {
    throw new Error(
      `cookieHelper: No se pudo loguear al usuario ${email}. Status: ${response.status}`,
    );
  }
  const cookie = response.get("Set-Cookie");
  if (!cookie || cookie.length === 0) {
    throw new Error(
      `cookieHelper: El servidor no devolvió cookies para ${email}`,
    );
  }
  return cookie;
};

module.exports = { cookieOptions, authCookie };
