/**
 * @file centro.routes.spec.js
 * @description Suite de pruebas de integración para Centros
 *
 * Se cubren los siguientes endpoints:
 *  - POST /                      -> Creación de un centro, con validación DTO.
 *  - GET /                       -> Listado de centros.
 */

require("dotenv").config({ path: "env.test", debug: false });

const request = require("supertest");
const app = require("../app");
const { setupTestDB } = require("../utils/dbHelper");
const { authCookie } = require("../utils/cookieHelper");
const { CentroTrabajo } = require("../models/index");

//─── Datos de ejemplo─────────────────────────────────────────────────

const centroEjemplo1 = {
  nombre: "ELZA Digital",
  direccion: "Calle Ejemplo 4, Tenerife",
  latitud: 28.425558602780182,
  longitud: -16.300681202375294,
  radio_geofence_metros: 150,
};

describe("Suite de Pruebas de Integración para Centros.", () => {
  setupTestDB();
  let adminCookie;
  let userCookie;
  beforeAll(async () => {
    adminCookie = await authCookie(
      app,
      {
        email: "superadmin@test.com",
        password: "Password123.",
      },
      "superadmin",
    );
    userCookie = await authCookie(
      app,
      {
        email: "juan@Test.com",
        password: "Password123.",
      },
      "user",
    );
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /centros/
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Creación de centros POST /", () => {
    it("\x1b[1;32mÉxito:\x1b[0mDebe crear un centro y devolver status 201.", async () => {
      let nuevoCentro = { ...centroEjemplo1 };

      const resultado = await request(app)
        .post("/centros/")
        .set("Cookie", adminCookie)
        .send(nuevoCentro);
      expect(resultado.status).toBe(201);
      expect(resultado.body.message).toBe("Centro de trabajo creado.");
    });

    it("\x1b[1;32mConflicto:\x1b[0mDebe devolver status 400 si el centro ya está creado.", async () => {
      let nuevoCentro = { ...centroEjemplo1 };

      const resultado = await request(app)
        .post("/centros/")
        .set("Cookie", adminCookie)
        .send(nuevoCentro);
      expect(resultado.status).toBe(400);
      expect(resultado.body.message).toBe(
        "Ya hay un centro registrado con este nombre.",
      );
    });

    it("\x1b[1;32mAutorización:\x1b[0mDebe devolver status 403 si el usuario que intenta ejecutarlo no es admin.", async () => {
      let nuevoCentro = { ...centroEjemplo1 };

      const resultado = await request(app)
        .post("/centros/")
        .set("Cookie", userCookie)
        .send(nuevoCentro);
      expect(resultado.status).toBe(403);
      expect(resultado.body.message).toBe(
        "Acceso denegado: Se requieren permisos de nivel superadmin.",
      );
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // GET /centros/
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Listado de centros GET /", () => {
    it("\x1b[1;32mÉxito:\x1b[0mDebe devolver la lista de centros y status 200", async () => {
      const resultado = await request(app)
        .get("/centros")
        .set("Cookie", adminCookie);
      expect(resultado.status).toBe(200);
      expect(resultado.body.message).toBe("Lista de centros obtenida.");
      expect(Array.isArray(resultado.body.data)).toBe(true);
      expect(resultado.body.data[0]).toHaveProperty("nombre");
    });

    it("\x1b[1;32mÉxito:\x1b[0mDebe filtrar correctamente usando el parámetro id en la query string.", async () => {
      const centroBuscado = await CentroTrabajo.findOne();

      const resultado = await request(app)
        .get("/centros")
        .set("Cookie", adminCookie)
        .query({ id: centroBuscado.id });
      expect(Array.isArray(resultado.body.data)).toBe(true);
      expect(resultado.body.data.length).toBe(1);
      expect(resultado.body.data[0].nombre).toBe("ELZA Digital");
    });

    it("\x1b[1;32mConflicto:\x1b[0mDebe devolver status 404 si el centro filtrado no existe.", async () => {
      const resultado = await request(app)
        .get("/centros")
        .set("Cookie", adminCookie)
        .query({ id: "00000000-0000-0000-0000-000000000000" });
      expect(resultado.status).toBe(404);
      expect(resultado.body.message).toBe("Centro de trabajo no encontrado.");
    });
  });
});
