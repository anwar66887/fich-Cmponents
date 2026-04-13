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
// Generate unique data for each test run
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

  const nuevoFichaje = {
    centro_id: centroID,
    fecha_hora_entrada: new Date(),
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /fichajes/
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Registro de fichajes POST /", () => {
    it("\x1b[1;32mEntrada:\x1b[0mSi no hay un fichaje abierto, debe crear una entrada y tener status 201", async () => {
      const resultado = await request(app)
        .post("/fichajes")
        .set("Cookie", userCookie)
        .send(nuevoFichaje);
      expect(resultado.status).toBe(201);
      expect(resultado.body.message).toBe(
        "Fichaje de entrada registrado con éxito.",
      );
      expect(resultado.body.data.usuario_id).toBe(usuarioID);
      expect(resultado.body.data.fecha_hora_salida).toBe(null);
    });

    it("\x1b[1;32mSalida:\x1b[0mSi hay un fichaje abierto, debe crear una salida y tener status 200, actualizando los campos pertinentes.", async () => {
      const resultado = await request(app)
        .post("/fichajes")
        .set("Cookie", userCookie)
        .send(nuevoFichaje);

      const fechaSalida = new Date(
        resultado.body.data.fecha_hora_salida,
      ).getTime();
      const ahora = Date.now();
      expect(resultado.status).toBe(200);
      expect(resultado.body.message).toBe(
        "Fichaje de salida registrado con éxito.",
      );
      expect(Math.abs(ahora - fechaSalida)).toBeLessThan(1000);
    });
  });

  // ─────────────────────────────────────────────────────────────────────────────
  // POST /fichajes/historial/
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Listado de fichajes del usuario GET /historial", () => {
    it("\x1b[1;32mÉxito:\x1b[0mDebe mostrar el historial íntegro del usuario con status 200, ordenado por la columna 'fecha_hora_entrada', de forma descendiente, y cada fichaje cerrado debe tener una columna 'duracion_jornada'.", async () => {
      for (let i = 0; i < 20; i++) {
        await request(app)
          .post("/fichajes")
          .set("Cookie", userCookie)
          .send(nuevoFichaje);
      }
      const resultado = await request(app)
        .get("/fichajes/historial")
        .set("Cookie", userCookie);
      expect(resultado.status).toBe(200);
      expect(resultado.body.message).toBe(
        "Historial de fichajes obtenido con éxito.",
      );
      expect(resultado.body.data.length).toBeGreaterThan(0);

      const primerFichaje = resultado.body.data[resultado.body.data.length - 1];
      const ultimoFichaje = resultado.body.data[0];

      const primeraEntrada = new Date(
        primerFichaje.fecha_hora_entrada,
      ).getTime();
      const ultimaEntrada = new Date(
        ultimoFichaje.fecha_hora_entrada,
      ).getTime();

      expect(ultimaEntrada).toBeGreaterThan(primeraEntrada);
      resultado.body.data.forEach((fichaje) => {
        expect(fichaje).toHaveProperty("duracion_jornada");
      });
    });
  });
  // ─────────────────────────────────────────────────────────────────────────────
  // GET /fichajes/admin/historial/:id
  // ─────────────────────────────────────────────────────────────────────────────
  describe("Listado total de fichajes con búsqueda por ID GET /admin/historial/", () => {
    it("\x1b[1;32mBúsqueda por ID:\x1b[0mUn admin debe poder ver el historial de un usuario específico usando su ID, status 200.", async () => {
      const id = usuarioID;
      const resultado = await request(app)
        .get(`/fichajes/admin/historial/${id}`)
        .set("Cookie", adminCookie);
      expect(resultado.status).toBe(200);
      expect(resultado.body.message).toBe("Historial del usuario obtenido.");
      expect(resultado.body.data.length).toBeGreaterThan(0);
    });

    it("\x1b[1;32mAutorización:\x1b[0mUn usuario normal debe recibir un status 403, acceso denegado.", async () => {
      const id = usuarioID;
      const resultado = await request(app)
        .get(`/fichajes/admin/historial/${id}`)
        .set("Cookie", userCookie);
      expect(resultado.status).toBe(403);
      expect(resultado.body.message).toBe(
        "Acceso denegado: Se requieren permisos de nivel admin o superadmin.",
      );
    });
  });
});
