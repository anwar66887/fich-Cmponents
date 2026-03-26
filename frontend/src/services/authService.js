// URL base del backend
// Debe usarse la IP de ordenador en la red local
const BASE_URL = 'http://192.168.1.XX:3000'; 
// Hay que sustituir XX por la IP real del ordenador

// Función que realiza la petición de registro al backend
export async function registerRequest(nombre, email, password) {

  // Petición al endpoint de registro
  const response = await fetch(`${BASE_URL}/api/users/register`, {

    method: 'POST',

    headers: {
      'Content-Type': 'application/json',
    },

    body: JSON.stringify({
      nombre: nombre,
      email: email,
      password: password,
    }),
  });

  // Convertimos la respuesta a JSON
  const data = await response.json();

  // Si hay error (ej: email ya existe)
  if (!response.ok) {
    throw new Error(data.message || 'Error al registrarse');
  }

  // Si todo va bien, devolvemos datos (token + usuario)
  return data;
}