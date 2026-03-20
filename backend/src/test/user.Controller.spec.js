const request = require("supertest");
const app = require("../app");
const { Usuario, sequelize } = require("../models/index");
const {
  cleanDatabase,
  closeConnection,
  setupTestDB,
} = require("../utils/dbHelper");

//─── Datos de ejemplo─────────────────────────────────────────────────

const usuarioEjemplo = {
  nombre: "Juan",
  email: "juan@test.com",
  nif_nie: "12345678A",
  password: "Password123.",
};
describe("Suite de Pruebas de Integración para Usuarios y Autenticación.", () => {
  setupTestDB();

  describe("Registro de usuarios POST /register", () => {
    it("\x1b[1mÉxito:\x1b[0m Debe crear un usuario, devolver status 201, un token JWT y establecer la cookie session_token", async () => {
      let nuevoUsuario = { ...usuarioEjemplo };

      const resultado = await request(app).post("/register").send(nuevoUsuario);
      if (resultado.status !== 201) {
        console.log("CUERPO DEL ERROR:", resultado.body);
      }
      expect(resultado.status).toBe(201);
      expect(resultado.body).toHaveProperty("token");
      const cookieHeader = resultado.get("Set-Cookie").join(",");
      expect(cookieHeader).toMatch(/session_token=/);
    });

    it("\x1b[1mConflicto:\x1b[0mDebe devolver status 400 si el mail ya está registrado.", async () => {});

    it("\x1b[1mValidación:\x1b[0mEl middleware validateDto debe rechazar peticiones que no cumplan con registerUsuarioDto", async () => {});
  });

  describe("Autenticación POST /login", () => {
    it("\x1b[1mÉxito:\x1b[0mDebe validar credendiales, devolver status 200, asignar la cookie de sesión y devolver los datos del usuario", async () => {});

    it("\x1b[1mError de Credenciales:\x1b[0mDebe devolver status 401 si el usuario no existe o la contraseña comparada con bcrypt es incorrecta.", async () => {});
  });

  describe("Gestión de usuarios GET /users", () => {
    it("\x1b[1mLista General:\x1b[0mDebe devolver status 200 y excluir el campo password de los resultados.", async () => {});

    it("\x1b[1mBúsqueda por ID:\x1b[0mDebe filtrar correctamente usando el parámetro id en la query string.", async () => {});

    it("\x1b[1mNo Encontrado:\x1b[0mDebe devolver status 404 si se busca un ID específico que no existe.", async () => {});
  });

  describe("Seguridad y Eliminación DELETE /delete/user/:id", () => {
    it("\x1b[1mProtección:\x1b[0mEl middleware protect debe bloquear peticiones sin un token válido.", async () => {});
    it("\x1b[1mAutorización:\x1b[0mDebe devolver status 403 si el ID del usuario en el token no coincide con el ID del parámetro de la ruta.", async () => {});
    it("\x1b[1mÉxito:\x1b[0mDebe eliminar al usuario de la base de datos, limpiar la cookie de la sesión y devolver status 200.", async () => {});
  });

  describe("Cierre de sesión POST /logout", () => {
    it("\x1b[1mÉxito:\x1b[0mDebe limpiar la cookie session_token con las opciones de seguridad correspondientes y devolver status 200.", async () => {});
  });
});
