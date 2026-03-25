/**
 * @file user.routes.spec.js
 * @description Suite de pruebas de integración para Usuarios y Autenticación
 *
 * Se cubren los siguientes endpoints:
 *  - POST /register              ->  Registro con validación DTO.
 *  - POST /login                 ->  Inicio de sesión con validación DTO.
 *  - GET / users                 ->  Listado de usuarios y búsqueda por ID.
 *  - DELETE /delete/user/:id     ->  Eliminación protegida por middleware.
 *  - POST /logout                ->  Cierre de sesión.
 */

require("dotenv").config({ path: "env.test", debug: false });

const request = require("supertest");
const app = require("../app");
const { Usuario, sequelize } = require("../models/index");
const { setupTestDB } = require("../utils/dbHelper");

//─── Datos de ejemplo─────────────────────────────────────────────────

const usuarioEjemplo1 = {
  nombre: "Juan",
  email: "juan@test.com",
  nif_nie: "12345678A",
  password: "Password123.",
};
const usuarioEjemplo2 = {
  nombre: "Antonio",
  email: "antonio@test.com",
  nif_nie: "87654321B",
  password: "Password123.",
};

describe("Suite de Pruebas de Integración para Usuarios y Autenticación.", () => {
  setupTestDB(); // Gestiona la conexión con la tabla, y la limpia antes y después de los tests.

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /register
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Registro de usuarios POST /register", () => {
    it("\x1b[1;32mÉxito:\x1b[0m Debe crear un usuario, devolver status 201, un token JWT y establecer la cookie session_token", async () => {
      let nuevoUsuario = { ...usuarioEjemplo1 };

      const resultado = await request(app).post("/register").send(nuevoUsuario);
      expect(resultado.status).toBe(201);
      expect(resultado.body).toHaveProperty("token");
      expect(resultado.body.message).toBe("Registro exitoso.");
      expect(resultado.body.usuario).not.toHaveProperty("password");
      const cookieHeader = resultado.get("Set-Cookie").join(",");
      expect(cookieHeader).toMatch(/session_token=/);
    });

    it("\x1b[1;32mConflicto:\x1b[0mDebe devolver status 400 si el mail ya está registrado.", async () => {
      let nuevoUsuario = { ...usuarioEjemplo1 };

      const resultado = await request(app).post("/register").send(nuevoUsuario);
      expect(resultado.status).toBe(400);
      expect(resultado.body.message).toBe("Este email ya está registrado.");
    });

    it("\x1b[1;32mValidación:\x1b[0mEl middleware validateDto debe rechazar peticiones que no cumplan con registerUsuarioDto", async () => {
      let nuevoUsuario = {
        ...usuarioEjemplo1,
        email: "juantest.com",
        nif_nie: "87654321B",
      };

      const resultado = await request(app).post("/register").send(nuevoUsuario);
      expect(resultado.status).toBe(400);
      expect(resultado.body.message).toBe("Error de validación de datos.");
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /login
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Autenticación POST /login", () => {
    it("\x1b[1;32mÉxito:\x1b[0mDebe validar credendiales, devolver status 200, asignar la cookie de sesión y devolver los datos del usuario", async () => {
      let usuario = {
        email: "juan@test.com",
        password: "Password123.",
      };

      const resultado = await request(app).post("/login").send(usuario);
      expect(resultado.status).toBe(200);
      expect(resultado.body).toHaveProperty("token");
      expect(resultado.body.message).toBe("Sesión iniciada.");
      expect(resultado.body.usuario).not.toHaveProperty("password");
      const cookieHeader = resultado.get("Set-Cookie").join(",");
      expect(cookieHeader).toMatch(/session_token=/);
    });

    it("\x1b[1;32mError de Credenciales:\x1b[0mDebe devolver status 401 si el usuario no existe o la contraseña comparada con bcrypt es incorrecta.", async () => {
      let nuevoUsuario = {
        email: "antonio@test.com",
        password: "contrasena321",
      };

      const resultado = await request(app).post("/login").send(nuevoUsuario);
      expect(resultado.status).toBe(401);
      expect(resultado.body.message).toBe("Credenciales inválidas.");
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // GET /users
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Gestión de usuarios GET /users", () => {
    it("\x1b[1;32mLista General:\x1b[0mDebe devolver status 200 y excluir el campo password de los resultados.", async () => {
      const resultado = await request(app).get("/users");
      expect(resultado.status).toBe(200);
      resultado.body.forEach((usuario) => {
        expect(usuario).not.toHaveProperty("password");
      });
    });

    it("\x1b[1;32mBúsqueda por ID:\x1b[0mDebe filtrar correctamente usando el parámetro id en la query string.", async () => {
      let usuarioBuscado = { ...usuarioEjemplo1 };

      const resultado = await request(app)
        .get("/users")
        .query({ id: usuarioBuscado.id });
      expect(Array.isArray(resultado.body)).toBe(true);
      expect(resultado.body.length).toBe(1);
      expect(resultado.body[0].email).toBe("juan@test.com");
      resultado.body.forEach((usuario) => {
        expect(usuario).not.toHaveProperty("password");
      });
    });

    it("\x1b[1;32mNo Encontrado:\x1b[0mDebe devolver status 404 si se busca un ID específico que no existe.", async () => {
      const resultado = await request(app)
        .get("/users")
        .query({ id: "00000000-0000-0000-0000-000000000000" });
      expect(resultado.status).toBe(404);
      expect(resultado.body.message).toBe("Usuario no encontrado.");
    });
  });
  // ─────────────────────────────────────────────────────────────────────────────
  // DELETE //delete/user/:id
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Seguridad y Eliminación DELETE /delete/user/:id", () => {
    it("\x1b[1;32mProtección:\x1b[0mEl middleware protect debe bloquear peticiones sin un token válido.", async () => {
      const id = "00000000-0000-0000-0000-000000000000";

      const resultado = await request(app).delete(`/delete/user/${id}`);
      expect(resultado.status).toBe(401);
      expect([
        "No hay sesión activa.",
        "Sesión expirada o inválida.",
      ]).toContain(resultado.body.message);
    });
    it("\x1b[1;32mAutorización:\x1b[0mDebe devolver status 403 si el ID del usuario en el token no coincide con el ID del parámetro de la ruta.", async () => {
      let usuario1 = { ...usuarioEjemplo1 };
      const resgistro2 = await request(app)
        .post("/register")
        .send(usuarioEjemplo2);
      let usuario2 = resgistro2.body.usuario;
      const login1 = await request(app).post("/login").send(usuario1);
      const cookie = login1.get("Set-Cookie");

      const resultado = await request(app)
        .delete(`/delete/user/${usuario2.id}`)
        .set("Cookie", cookie);
      expect(resultado.status).toBe(403);
      expect(resultado.body.message).toBe(
        "No tienes permiso para borrar este usuario.",
      );
    });
    it("\x1b[1;32mÉxito:\x1b[0mDebe eliminar al usuario de la base de datos, limpiar la cookie de la sesión y devolver status 200.", async () => {
      const login = await request(app).post("/login").send(usuarioEjemplo1);
      let usuario = login.body.usuario;
      const cookie = login.get("Set-Cookie");

      const resultado = await request(app)
        .delete(`/delete/user/${usuario.id}`)
        .set("Cookie", cookie);
      expect(resultado.status).toBe(200);
      const usuarioEnBD = await Usuario.findByPk(usuario.id);
      expect(usuarioEnBD).toBeNull();
      const cookieHeader = resultado.get("Set-Cookie").join(",");
      expect(cookieHeader).toMatch(/session_token=;?/);
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /logout
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Cierre de sesión POST /logout", () => {
    it("\x1b[1;32mÉxito:\x1b[0mDebe limpiar la cookie session_token con las opciones de seguridad correspondientes y devolver status 200.", async () => {
      const resultado = await request(app).post("/logout");
      expect(resultado.status).toBe(200);
      const cookie = resultado.get("Set-Cookie");
      expect(cookie).toBeDefined();
      const logoutCookie = cookie.find((c) => c.includes("session_token="));
      expect(logoutCookie).toMatch(/session_token=;?/);
    });
  });
});
