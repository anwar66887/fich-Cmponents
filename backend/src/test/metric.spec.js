require("dotenv").config({ path: "env.test", debug: false });

const request = require("supertest");
const app = require("../app");
const { Usuario, CentroTrabajo, Fichaje } = require("../models/index");
const { setupTestDB } = require("../utils/dbHelper");
const { authCookie } = require("../utils/cookieHelper");

describe("Suite de Pruebas de Integración para Métricas", () => {
  setupTestDB();
  let superAdminCookie, admin1Cookie, admin2Cookie;
  let centro1, centro2;

  beforeAll(async () => {
    centro1 = await CentroTrabajo.create({
      nombre: "Centro Norte",
      direccion: "Calle 1",
      latitud: 0,
      longitud: 0,
      radio_geofence_metros: 0,
    });
    centro2 = await CentroTrabajo.create({
      nombre: "Centro Sur",
      direccion: "Calle 2",
      latitud: 0,
      longitud: 0,
      radio_geofence_metros: 0,
    });

    superAdminCookie = await authCookie(
      app,
      { email: "superadmin@test.com", password: "Password123." },
      "superadmin",
    );
    admin1Cookie = await authCookie(
      app,
      { email: "admin1@test.com", password: "Password123." },
      "admin",
    );
    await Usuario.update(
      { centro_id: centro1.id },
      { where: { email: "admin1@test.com" } },
    );

    admin2Cookie = await authCookie(
      app,
      { email: "admin2@test.com", password: "Password123." },
      "admin",
    );
    await Usuario.update(
      { centro_id: centro2.id },
      { where: { email: "admin2@test.com" } },
    );

    const user1 = await Usuario.create({
      nombre: "Usuario 1",
      email: "usuario1@test.com",
      nif_nie: "12345678A",
      password: "Password123.",
      centro_id: centro1.id,
    });

    const user2 = await Usuario.create({
      nombre: "Usuario 2",
      email: "usuario2@test.com",
      nif_nie: "87654321B",
      password: "Password123.",
      centro_id: centro1.id,
    });

    await Fichaje.create({
      usuario_id: user1.id,
      fecha_hora_entrada: new Date(),
    });
    await Fichaje.create({
      usuario_id: user2.id,
      fecha_hora_entrada: new Date(),
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // GET /metrics/centros
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Métricas de Centros GET /metrics/centros", () => {
    it("\x1b[1;32mAdmin Centro 1:\x1b[0m Solo debe recibir la métrica de su propio centro", async () => {
      const res = await request(app)
        .get("/metrics/centros")
        .set("Cookie", admin1Cookie);
      expect(res.status).toBe(200);
      expect(res.body.data.length).toBe(1);
      expect(res.body.data[0].centro_id).toBe(centro1.id);
    });

    it("\x1b[1;32mSuperadmin:\x1b[0m Debe recibir la lista de todos los centros", async () => {
      const res = await request(app)
        .get("/metrics/centros")
        .set("Cookie", superAdminCookie);
      expect(res.status).toBe(200);
      expect(res.body.data.length).toBeGreaterThan(1);
    });

    it("\x1b[1;32mSuperadmin:\x1b[0m Debe poder filtrar por un centro específico usando query params", async () => {
      const res = await request(app)
        .get(`/metrics/centros?centro_id=${centro2.id}`)
        .set("Cookie", superAdminCookie);
      expect(res.status).toBe(200);
      expect(res.body.data.length).toBe(1);
      expect(res.body.data[0].centro_id).toBe(centro2.id);
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // GET /metrics/users
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Métricas de Usuarios GET /metrics/users", () => {
    it("\x1b[1;32mAdmin Centro 1:\x1b[0m Solo debe ver métricas de usuarios de su centro", async () => {
      const res = await request(app)
        .get("/metrics/users")
        .set("Cookie", admin1Cookie);
      expect(res.status).toBe(200);
      res.body.data.forEach((u) => {
        expect(u.centro_id).toBe(centro1.id);
      });
    });

    it("\x1b[1;32mSuperadmin:\x1b[0m Debe poder ver todos los usuarios del sistema", async () => {
      const res = await request(app)
        .get("/metrics/users")
        .set("Cookie", superAdminCookie);
      expect(res.status).toBe(200);
      expect(res.body.data.length).toBeGreaterThan(1);
    });
  });
});
