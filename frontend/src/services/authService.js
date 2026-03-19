// URL base del backend
// Debe usarse la IP de ordenador en la red local
const BASE_URL = 'http://192.168.1.XX:3000'; 
// Hay que sustituir XX por la IP real del ordenador

// Función que realiza la petición de login al backend
// async permite usar await
export async function loginRequest(identifier, password) {

  // Realiza una petición HTTP al endpoint /login
  const response = await fetch(`${BASE_URL}/login`, {

    method: 'POST',

    headers: {
      'Content-Type': 'application/json', 
    },

    // Convertimos el objeto JS a JSON 
    body: JSON.stringify({
      email: identifier, // lo que el usuario escribe
      password: password,
    }),
  });

  // Convertimos la respuesta del servidor a JSON
  const data = await response.json();

  // Si el servidor devuelve error (ej: 401, 500...)
  if (!response.ok) {
    // Lanzamos un error para que lo capture el catch del LoginScreen
    throw new Error(data.message || 'Error al iniciar sesión');
  }

  // Si todo va bien, devolvemos los datos (usuario, token, etc.)
  return data;
}