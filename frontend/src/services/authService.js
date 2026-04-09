import { API_URL } from '../config/environment';

// Función que realiza la petición de login al backend
export async function loginRequest(identifier, password) {

  // Realiza una peticion HTTP al endpoint /login
  const response = await fetch(`${API_URL}/users/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: identifier,
      password: password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error al iniciar sesión');
  }

  return data;
}

// Función que realiza la petición de registro al backend
export async function registerRequest(nombre, email, password, nifNie) {
  const response = await fetch(`${API_URL}/users/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      nombre: nombre,
      email: email,
      password: password,
      nif_nie: nifNie,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Error al registrarse');
  }

  return data;
}