/**
 * @file seeds.js
 * @description Script para popular la base de datos con datos de ejemplo
 *
 * Uso: npm run seed
 */

require("dotenv").config();
const {
  Usuario,
  Fichaje,
  CentroTrabajo,
  sequelize,
} = require("./src/models/index");

const seedDatabase = async () => {
  try {
    console.log("🌱 Iniciando población de la base de datos...");

    // Autenticar conexión a la base de datos
    await sequelize.authenticate();
    console.log("✓ Conexión a la base de datos exitosa");

    // Sincronizar modelos (crear tablas si no existen)
    await sequelize.sync({ alter: true });
    console.log("✓ Tablas sincronizadas");

    // Limpiar datos existentes (opcional)
    // Descomentar si se quiere empezar desde cero
    await Usuario.destroy({ where: {} });
    await CentroTrabajo.destroy({ where: {} });
    console.log("✓ Datos anteriores eliminados");

    // Crear centros de trabajo
    const centros = await CentroTrabajo.bulkCreate(
      [
        {
          nombre: "Oficina Central",
          direccion: "Calle Principal 123, Madrid",
          latitud: 40.4168,
          longitud: -3.7038,
          radio_geofence_metros: 500,
        },
        {
          nombre: "Oficina Barcelona",
          direccion: "Paseo de Gracia 456, Barcelona",
          latitud: 41.3874,
          longitud: 2.1686,
          radio_geofence_metros: 500,
        },
        {
          nombre: "Oficina Valencia",
          direccion: "Calle de la Paz 789, Valencia",
          latitud: 39.4699,
          longitud: -0.3763,
          radio_geofence_metros: 500,
        },
      ],
      { ignoreDuplicates: true },
    );
    console.log(`✓ ${centros.length} centros de trabajo creados`);

    // Crear usuarios de ejemplo
    const usuarios = await Usuario.bulkCreate(
      [
        {
          nombre: "Juan García",
          email: "juan.garcia@example.com",
          nif_nie: "12345678A",
          password: "Password123.",
          rol: "superadmin",
          centro_id: centros[0]?.id,
        },
        {
          nombre: "María López",
          email: "maria.lopez@example.com",
          nif_nie: "87654321B",
          password: "Password123.",
          rol: "user",
          centro_id: centros[0]?.id,
        },
        {
          nombre: "Carlos Rodríguez",
          email: "carlos.rodriguez@example.com",
          nif_nie: "11223344C",
          password: "Password123.",
          rol: "user",
          centro_id: centros[1]?.id,
        },
        {
          nombre: "Ana Martínez",
          email: "ana.martinez@example.com",
          nif_nie: "55667788D",
          password: "Password123.",
          rol: "user",
          centro_id: centros[2]?.id,
        },
      ],
      { ignoreDuplicates: true, individualHooks: true },
    );
    console.log(`✓ ${usuarios.length} usuarios creados`);

    // Crear fichajes de ejemplo
    const fichajes = [];
    const hoy = new Date();

    usuarios.forEach((usuario, index) => {
      for (let i = 0; i < 5; i++) {
        const fecha = new Date(hoy);
        fecha.setDate(fecha.getDate() - i);

        fichajes.push({
          usuario_id: usuario.id,
          entrada: new Date(fecha.setHours(8, 30, 0)),
          salida: new Date(fecha.setHours(17, 30, 0)),
          tipo: "normal",
        });
      }
    });

    await Fichaje.bulkCreate(fichajes, { ignoreDuplicates: true });
    console.log(`✓ ${fichajes.length} fichajes creados`);

    console.log("\n✅ Base de datos poblada exitosamente:\n");
    console.log("Usuarios creados:");
    console.log(
      "  - juan.garcia@example.com (Superadmin) - Password: Password123.",
    );
    console.log("  - maria.lopez@example.com - Password: Password123.");
    console.log("  - carlos.rodriguez@example.com - Password: Password123.");
    console.log("  - ana.martinez@example.com - Password: Password123.");
  } catch (error) {
    console.error("❌ Error al popular la base de datos:", error.message);
    process.exit(1);
  } finally {
    await sequelize.close();
    console.log("\n✓ Conexión cerrada");
  }
};

// Ejecutar el seed
seedDatabase();
