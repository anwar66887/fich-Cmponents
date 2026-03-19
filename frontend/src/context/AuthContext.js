// Importamos React y hooks necesarios
import React, { createContext, useState } from 'react';

// Creamos el contexto de autenticación
export const AuthContext = createContext();

// Componente proveedor que envuelve la app
export function AuthProvider({ children }) {

  // Estado que guarda el usuario actual
  // null = no hay usuario logueado
  const [user, setUser] = useState(null);

  // Función para hacer login
  const login = (userData) => {
    // Guarda los datos del usuario
    setUser(userData);
  };

  // Función para hacer logout
  const logout = () => {
    // Elimina el usuario y vuelve a null
    setUser(null);
  };

  return (
    // Provider permite compartir datos con toda la app
    <AuthContext.Provider value={{ user, login, logout }}>
      
      {/* children = toda la app que está dentro */}
      {children}

    </AuthContext.Provider>
  );
}