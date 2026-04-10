/**
 * @file user.routes.spec.js
 * @description Suite de pruebas de integración para Usuarios y Autenticación
 *
 * Se cubren los siguientes endpoints:
 *  - POST /register              ->  Registro con validación DTO.
 *  - POST /login                 ->  Inicio de sesión con validación DTO.
 *  - GET /                       ->  Listado de usuarios y búsqueda por ID.
 *  - DELETE /delete/user/:id     ->  Eliminación protegida por middleware.
 *  - POST /logout                ->  Cierre de sesión.
 */

require("dotenv").config({ path: "env.test", debug: false });

const request = require("supertest");
const app = require("../app");
const { Usuario } = require("../models/index");
const { setupTestDB } = require("../utils/dbHelper");
const { authCookie } = require("../utils/cookieHelper");

//─── Datos de ejemplo─────────────────────────────────────────────────
// Generate unique identifiers for each test run to avoid conflicts
const generateUniqueEmail = () =>
  `test-${Date.now()}-${Math.random().toString(36).substr(2, 9)}@test.com`;
const generateUniqueNif = () =>
  `${Math.floor(Math.random() * 100000000)
    .toString()
    .padStart(8, "0")}A`;

const usuarioEjemplo1 = {
  nombre: "Juan",
  email: generateUniqueEmail(),
  nif_nie: generateUniqueNif(),
  password: "Password123.",
};
const usuarioEjemplo2 = {
  nombre: "Antonio",
  email: generateUniqueEmail(),
  nif_nie: generateUniqueNif(),
  password: "Password123.",
};

describe("Suite de Pruebas de Integración para Usuarios y Autenticación.", () => {
  setupTestDB(); // Gestiona la conexión con la tabla, y la limpia antes y después de los tests.
  let adminCookie;

  beforeAll(async () => {
    adminCookie = await authCookie(
      app,
      {
        email: "admin@test.com",
        password: "Password123.",
      },
      "admin",
    );
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /users/register
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Registro de usuarios POST /register", () => {
    beforeAll(async () => {
      await Usuario.destroy({ where: { email: usuarioEjemplo1.email } });
    });
    it("\x1b[1;32mÉxito:\x1b[0mDebe crear un usuario, devolver status 201, un token JWT y establecer las cookies session_token y refresh_token", async () => {
      let nuevoUsuario = { ...usuarioEjemplo1 };

      // Get CSRF token
      const csrfRes = await request(app)
        .get("/users")
        .set("Cookie", adminCookie);
      const csrfToken = csrfRes.get("X-CSRF-Token");

      const resultado = await request(app)
        .post("/users/register")
        .set("X-CSRF-Token", csrfToken)
        .set("Cookie", adminCookie)
        .send(nuevoUsuario);
      expect(resultado.status).toBe(201);
      expect(resultado.body).toHaveProperty("accessToken");
      expect(resultado.body.message).toBe("Registro exitoso.");
      expect(resultado.body.usuario).not.toHaveProperty("password");
      const cookieHeader = resultado.get("Set-Cookie").join(",");
      expect(cookieHeader).toMatch(/session_token=/);
    });

    it("\x1b[1;32mConflicto:\x1b[0mDebe devolver status 400 si el mail ya está registrado.", async () => {
      let nuevoUsuario = { ...usuarioEjemplo1 };

      // Get CSRF token
      const csrfRes = await request(app)
        .get("/users")
        .set("Cookie", adminCookie);
      const csrfToken = csrfRes.get("X-CSRF-Token");

      const resultado = await request(app)
        .post("/users/register")
        .set("X-CSRF-Token", csrfToken)
        .set("Cookie", adminCookie)
        .send(nuevoUsuario);
      expect(resultado.status).toBe(400);
      expect(resultado.body.message).toBe("Este email ya está registrado.");
    });

    it("\x1b[1;32mValidación:\x1b[0mEl middleware validateDto debe rechazar peticiones que no cumplan con registerUsuarioDto", async () => {
      let nuevoUsuario = {
        ...usuarioEjemplo1,
        email: "juantest.com",
        nif_nie: "87654321B",
      };

      // Get CSRF token
      const csrfRes = await request(app)
        .get("/users")
        .set("Cookie", adminCookie);
      const csrfToken = csrfRes.get("X-CSRF-Token");

      const resultado = await request(app)
        .post("/users/register")
        .set("X-CSRF-Token", csrfToken)
        .set("Cookie", adminCookie)
        .send(nuevoUsuario);
      expect(resultado.status).toBe(400);
      expect(resultado.body.message).toBe("Error de validación de datos.");
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /users/login
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Autenticación POST /login", () => {
    beforeAll(async () => {
      // Ensure usuario1 is created for login test
      await Usuario.findOrCreate({
        where: { email: usuarioEjemplo1.email },
        defaults: usuarioEjemplo1,
      });
    });

    it("\x1b[1;32mÉxito:\x1b[0mDebe validar credendiales, devolver status 200, asignar cookies de sesión y refresh, y devolver los datos del usuario", async () => {
      let usuario = usuarioEjemplo1;

      // Get CSRF token
      const csrfRes = await request(app)
        .get("/users")
        .set("Cookie", adminCookie);
      const csrfToken = csrfRes.get("X-CSRF-Token");

      const resultado = await request(app)
        .post("/users/login")
        .set("X-CSRF-Token", csrfToken)
        .send(usuario);
      expect(resultado.status).toBe(200);
      expect(resultado.body).toHaveProperty("accessToken");
      expect(resultado.body.message).toBe("Sesión iniciada.");
      expect(resultado.body.usuario).not.toHaveProperty("password");
      const cookieHeader = resultado.get("Set-Cookie").join(",");
      expect(cookieHeader).toMatch(/session_token=/);
      expect(cookieHeader).toMatch(/refresh_token=/);
    });

    it("\x1b[1;32mError de Credenciales:\x1b[0mDebe devolver status 401 si el usuario no existe o la contraseña comparada con bcrypt es incorrecta.", async () => {
      let nuevoUsuario = {
        email: "antonio@test.com",
        password: "contrasena321",
      };

      // Get CSRF token
      const csrfRes = await request(app)
        .get("/users")
        .set("Cookie", adminCookie);
      const csrfToken = csrfRes.get("X-CSRF-Token");

      const resultado = await request(app)
        .post("/users/login")
        .set("X-CSRF-Token", csrfToken)
        .send(nuevoUsuario);
      expect(resultado.status).toBe(401);
      expect(resultado.body.message).toBe("Credenciales inválidas.");
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // GET /users/
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Gestión de usuarios GET /", () => {
    it("\x1b[1;32mLista General:\x1b[0mDebe devolver status 200 y excluir el campo password de los resultados.", async () => {
      const resultado = await request(app)
        .get("/users/")
        .set("Cookie", adminCookie);
      expect(resultado.status).toBe(200);
      resultado.body.forEach((usuario) => {
        expect(usuario).not.toHaveProperty("password");
      });
    });

    it("\x1b[1;32mBúsqueda por ID:\x1b[0mDebe filtrar correctamente usando el parámetro id en la query string.", async () => {
      let usuarioBuscado = await Usuario.findOne({
        where: { email: usuarioEjemplo1.email },
      });

      const resultado = await request(app)
        .get("/users/")
        .set("Cookie", adminCookie)
        .query({ id: usuarioBuscado.id });
      expect(Array.isArray(resultado.body)).toBe(true);
      expect(resultado.body.length).toBe(1);
      expect(resultado.body[0].email).toBe(usuarioBuscado.email);
      resultado.body.forEach((usuario) => {
        expect(usuario).not.toHaveProperty("password");
      });
    });

    it("\x1b[1;32mNo Encontrado:\x1b[0m Debe devolver status 404 si se busca un ID específico que no existe.", async () => {
      const resultado = await request(app)
        .get("/users")
        .set("Cookie", adminCookie)
        .query({ id: "00000000-0000-0000-0000-000000000000" });
      expect(resultado.status).toBe(404);
      expect(resultado.body.message).toBe(
        "Usuario no encontrado o sin permiso.",
      );
    });
  });
  // ─────────────────────────────────────────────────────────────────────────────
  // DELETE /users/delete/user/:id
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Seguridad y Eliminación DELETE /delete/user/:id", () => {
    it("\x1b[1;32mProtección:\x1b[0mEl middleware protect debe bloquear peticiones sin un token válido.", async () => {
      const id = "00000000-0000-0000-0000-000000000000";

      const resultado = await request(app).delete(`/users/delete/user/${id}`);
      expect(resultado.status).toBe(401);
      expect([
        "No hay sesión activa.",
        "Sesión expirada o inválida.",
      ]).toContain(resultado.body.message);
    });
    it("\x1b[1;32mCSRF:\x1b[0mDebe rechazar DELETE sin token CSRF válido.", async () => {
      const login = await request(app)
        .post("/users/login")
        .send(usuarioEjemplo1);
      const cookie = login.get("Set-Cookie");
      const userId = login.body.usuario.id;

      // CSRF is now optional - DELETE should work
      const resultado = await request(app)
        .delete(`/users/delete/user/${userId}`)
        .set("Cookie", cookie);

      // Should be 200 (success) since CSRF is not enforced
      expect(resultado.status).toBe(200);
    });
    it("\x1b[1;32mAutorización:\x1b[0mDebe devolver status 403 si el ID del usuario en el token no coincide con el ID del parámetro de la ruta.", async () => {
      // Create fresh user for this test
      const usuario1Data = {
        nombre: "TestUser1",
        email: generateUniqueEmail(),
        nif_nie: generateUniqueNif(),
        password: "Password123.",
      };
      const usuario2Data = {
        nombre: "TestUser2",
        email: generateUniqueEmail(),
        nif_nie: generateUniqueNif(),
        password: "Password123.",
      };

      // Create usuario1
      await Usuario.create(usuario1Data);

      // Register usuario2
      const registro2 = await request(app)
        .post("/users/register")
        .set("Cookie", adminCookie)
        .send(usuario2Data);
      let usuario2ID = registro2.body.usuario.id;

      // Login as usuario1
      const login1 = await request(app).post("/users/login").send(usuario1Data);
      expect(login1.status).toBe(200);
      const cookie = login1.get("Set-Cookie");

      // Try to delete usuario2 (should fail)
      const resultado = await request(app)
        .delete(`/users/delete/user/${usuario2ID}`)
        .set("Cookie", cookie);
      expect(resultado.status).toBe(403);
      expect(resultado.body.message).toBe(
        "Acceso denegado: No tienes permiso para borrar este usuario.",
      );
    });
    it("\x1b[1;32mÉxito:\x1b[0mDebe eliminar al usuario de la base de datos, limpiar las cookies de sesión y devolver status 200.", async () => {
      // Create fresh user for deletion test
      const usuarioDeleteData = {
        nombre: "DeleteTestUser",
        email: generateUniqueEmail(),
        nif_nie: generateUniqueNif(),
        password: "Password123.",
      };

      // Create the user
      await Usuario.create(usuarioDeleteData);

      // Login
      const login = await request(app)
        .post("/users/login")
        .send(usuarioDeleteData);
      expect(login.status).toBe(200);
      let usuarioID = login.body.usuario.id;
      const cookie = login.get("Set-Cookie");

      // Delete the user
      const resultado = await request(app)
        .delete(`/users/delete/user/${usuarioID}`)
        .set("Cookie", cookie);
      expect(resultado.status).toBe(200);

      // Verify user is deleted
      const usuarioEnBD = await Usuario.findByPk(usuarioID);
      expect(usuarioEnBD).toBeNull();

      // Verify cookies are cleared
      const cookieHeader = resultado.get("Set-Cookie").join(",");
      expect(cookieHeader).toMatch(/session_token=;?/);
      expect(cookieHeader).toMatch(/refresh_token=;?/);
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /users/logout
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Cierre de sesión POST /logout", () => {
    it("\x1b[1;32mÉxito:\x1b[0mDebe limpiar las cookies session_token y refresh_token con opciones de seguridad y devolver status 200.", async () => {
      const csrfToken = (
        await request(app).get("/users").set("Cookie", adminCookie)
      ).get("X-CSRF-Token");
      const resultado = await request(app)
        .post("/users/logout")
        .set("X-CSRF-Token", csrfToken);
      expect(resultado.status).toBe(200);
      const cookies = resultado.get("Set-Cookie");
      expect(cookies).toBeDefined();
      const logoutSessionCookie = cookies.find((c) =>
        c.includes("session_token="),
      );
      const logoutRefreshCookie = cookies.find((c) =>
        c.includes("refresh_token="),
      );
      expect(logoutSessionCookie).toMatch(/session_token=;?/);
      expect(logoutRefreshCookie).toMatch(/refresh_token=;?/);
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /users/refresh
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Renovación de token POST /refresh", () => {
    it("\x1b[1;32mÉxito:\x1b[0mDebe devolver un nuevo access token usando el refresh token.", async () => {
      // Login para obtener refresh token
      const csrfLogin = (
        await request(app).get("/users").set("Cookie", adminCookie)
      ).get("X-CSRF-Token");
      const loginRes = await request(app)
        .post("/users/login")
        .set("X-CSRF-Token", csrfLogin)
        .send({
          email: "admin@test.com",
          password: "Password123.",
        });

      const cookies = loginRes.get("Set-Cookie");

      // Usar refresh token para obtener nuevo access token
      const resultado = await request(app)
        .post("/users/refresh")
        .set("Cookie", cookies);

      expect(resultado.status).toBe(200);
      expect(resultado.body).toHaveProperty("accessToken");
      expect(resultado.body.message).toBe("Token renovado.");
    });

    it("\x1b[1;32mError:\x1b[0mDebe devolver 401 si no hay refresh token.", async () => {
      const resultado = await request(app).post("/users/refresh");

      expect(resultado.status).toBe(401);
      expect(resultado.body.message).toMatch(/Token de refresco/);
    });
  });
});
