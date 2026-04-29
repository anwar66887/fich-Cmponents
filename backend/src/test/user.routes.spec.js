require("dotenv").config({ path: "env.test", debug: false });

const request = require("supertest");
const app = require("../app");
const { Usuario } = require("../models/index");
const { setupTestDB } = require("../utils/dbHelper");
const { authCookie } = require("../utils/cookieHelper");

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
  setupTestDB();
  let adminCookie;

  beforeAll(async () => {
    // 🔑 Generamos una sesión de ADMIN para poder pasar tus middlewares al registrar
    adminCookie = await authCookie(
      app,
      { email: "admin_master@test.com", password: "Password123." },
      "superadmin",
    );
  });

  describe("Registro de usuarios POST /users/register", () => {
    it("Éxito: Debe crear un usuario", async () => {
      const resultado = await request(app)
        .post("/users/register")
        .set("Cookie", adminCookie)
        .send(usuarioEjemplo1);
      expect(resultado.status).toBe(201);
      expect(resultado.body.message).toBe("Registro exitoso.");
    });

    it("Conflicto: Debe devolver 400 si el mail ya está registrado", async () => {
      const resultado = await request(app)
        .post("/users/register")
        .set("Cookie", adminCookie)
        .send(usuarioEjemplo1);
      expect(resultado.status).toBe(400);
    });

    it("Validación: Debe rechazar peticiones mal formadas", async () => {
      const resultado = await request(app)
        .post("/users/register")
        .set("Cookie", adminCookie)
        .send({ ...usuarioEjemplo1, email: "mal_correo" });
      expect(resultado.status).toBe(400);
    });
  });

  describe("Autenticación POST /users/login", () => {
    it("Éxito: Debe validar credenciales", async () => {
      const resultado = await request(app)
        .post("/users/login")
        .send({ email: "juan@test.com", password: "Password123." });
      expect(resultado.status).toBe(200);
    });

    it("Error de Credenciales", async () => {
      const resultado = await request(app)
        .post("/users/login")
        .send({ email: "antonio@test.com", password: "PasswordFalsa123." });
      expect(resultado.status).toBe(401);
    });
  });

  describe("Gestión de usuarios GET /users", () => {
    it("Lista General", async () => {
      const resultado = await request(app)
        .get("/users")
        .set("Cookie", adminCookie);
      expect(resultado.status).toBe(200);
    });

    it("Búsqueda por ID", async () => {
      const usuarioEnBd = await Usuario.findOne({
        where: { email: "juan@test.com" },
      });
      const resultado = await request(app)
        .get("/users")
        .set("Cookie", adminCookie)
        .query({ id: usuarioEnBd.id });
      expect(resultado.status).toBe(200);
      expect(resultado.body[0].email).toBe("juan@test.com");
    });

    it("No Encontrado", async () => {
      const resultado = await request(app)
        .get("/users")
        .set("Cookie", adminCookie)
        .query({ id: "00000000-0000-0000-0000-000000000000" });
      expect(resultado.status).toBe(404);
    });
  });

  describe("Seguridad y Eliminación DELETE /users/user/:id", () => {
    it("Protección", async () => {
      const resultado = await request(app).delete(
        `/users/user/00000000-0000-0000-0000-000000000000`,
      );
      expect(resultado.status).toBe(401);
    });

    it("Autorización", async () => {
      const loginNormal = await request(app)
        .post("/users/login")
        .send({ email: "juan@test.com", password: "Password123." });
      const userCookie = loginNormal.get("Set-Cookie");
      const resultado = await request(app)
        .delete(`/users/user/00000000-0000-0000-0000-000000000000`)
        .set("Cookie", userCookie);
      expect(resultado.status).toBe(403);
    });

    it("Éxito", async () => {
      const usuarioEnBd = await Usuario.findOne({
        where: { email: "juan@test.com" },
      });
      const resultado = await request(app)
        .delete(`/users/user/${usuarioEnBd.id}`)
        .set("Cookie", adminCookie);
      expect(resultado.status).toBe(200);
    });
  });

  describe("Cierre de sesión POST /users/logout", () => {
    it("Éxito", async () => {
      const resultado = await request(app).post("/users/logout");
      expect(resultado.status).toBe(200);
    });
  });
});
