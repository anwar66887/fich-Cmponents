/**
 * @file rateLimit.spec.js
 * @description Suite de pruebas de integración para el middleware rateLimit
 */

require("dotenv").config({ path: "", debug: false });
const request = require("supertest");
const app = require("../app");
const limitePeticiones = Number(process.env.RATE_LIMIT_MAX);
const limiteTiempo = Number(process.env.RATE_LIMIT_TTL);
const login = { email: "test@example.com", password: "falsepassword" };

describe("Suite de Pruebas de Integración para Rate Limiter", () => {
  it("Debe retornar 429 después de superar el límite de peticiones", async () => {
    for (let i = 0; i < limitePeticiones; i++) {
      await request(app).post("/api/v1/auth/login").send(login).expect(401);
    }

    const resultado = await request(app).post("/api/v1/auth/login").send(login);
    expect(resultado.status).toBe(429);
    expect(resultado.body.code).toBe("TOO_MANY_REQUESTS");
    expect(resultado.body.message).toBe(
      "Demasiadas peticiones. Por favor, inténtalo de nuevo más tarde.",
    );
  });

  it(
    "Debe permitir peticiones de nuevo tras esperar el tiempo límite",
    async () => {
      await new Promise((resolve) => setTimeout(resolve, limiteTiempo + 100));

      const resultado = await request(app)
        .post("/api/v1/auth/login")
        .send(login);
      expect(resultado.status).toBe(401);
    },
    limiteTiempo + 200,
  );
});
