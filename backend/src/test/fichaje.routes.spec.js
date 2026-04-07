/**
 * @file fichaje.routes.spec.js
 * @description Suite de pruebas de integración para Fichajes
 *
 * Se cubren los siguientes endpoints:
 *  - POST /                      ->  Crea un nuevo fichaje de entrada, o uno de salida si el anterior no ha cerrado.
 *  - GET /historial              ->  Listado de fichajes.
 *  - GET /admin/historial/:id    ->  Listado de fichajes de un usuario específico.
 */

require("dotenv").config({ path: "env.test", debug: false });

const request = require("supertest");
const app = require("../app");
const { Fichaje } = require("../models/index");
const { setupTestDB } = require("../utils/dbHelper");
const { authCookie } = require("../utils/cookieHelper");
const { date } = require("joi");

//─── Datos de ejemplo─────────────────────────────────────────────────

const usuarioEjemplo1 = {
  nombre: "Juan",
  email: "juan@test.com",
  nif_nie: "12345678A",
  password: "Password123.",
};

const centroEjemplo1 = {
  nombre: "ELZA Digital",
  direccion: "Calle Ejemplo 4, Tenerife",
  latitud: 28.425558602780182,
  longitud: -16.300681202375294,
  radio_geofence_metros: 150,
};

describe("Suite de pruebas de integración para Fichajes.", () => {
  setupTestDB();
  let adminCookie;
  let usuarioID;
  let centroID;

  beforeAll(async () => {
    adminCookie = await authCookie(
      app,
      {
        email: "admin@test.com",
        password: "Password123.",
      },
      "admin",
    );

    const centro = await request(app)
      .post("/centros")
      .set("Cookie", adminCookie)
      .send(centroEjemplo1);
    centroID = centro.body.data.id;

    const usuario = await request(app)
      .post("/users/register")
      .set("Cookie", adminCookie)
      .send(usuarioEjemplo1);
    usuarioID = usuario.body.usuario.id;

    const login = await request(app).post("/users/login").send({
      email: usuarioEjemplo1.email,
      password: usuarioEjemplo1.password,
    });
    userCookie = login.get("Set-Cookie");
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /fichajes/
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Registro de fichajes POST /", () => {
    it("Si no hay un fichaje abierto, debe crear una entrada y tener status 201", async () => {
      const nuevoFichaje = {
        centro_id: centroID,
        fecha_hora_entrada: new Date(),
      };

      const resultado = await request(app)
        .post("/fichajes")
        .set("Cookie", userCookie)
        .send(nuevoFichaje);
      expect(resultado.status).toBe(201);
      expect(resultado.body.data.usuario_id).toBe(usuarioID);
      expect(resultado.body.data.fecha_hora_salida).toBe(null);
    });

    it("Si hay un fichaje abierto, debe crear una salida y tener status 200, actualizando los campos pertinentes.", () => {});
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /fichajes/historial/
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Listado de fichajes del usuario GET /historial", () => {
    it("Debe mostrar el historial íntegro del usuario, ordenado por la columna duracion_jornada, de forma descendiente.", () => {});
  });
  // ─────────────────────────────────────────────────────────────────────────────
  // POST /fichajes/admin/historial/:id
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Listado total de fichajes con búsqueda por ID GET /admin/historial/", () => {
    it("Un admin debe poder ver el historial de un usuario específico usando su ID, status 200.", () => {});

    it("Un usuario normal debe recibir un status 403, acceso denegado.", () => {});
  });
});
