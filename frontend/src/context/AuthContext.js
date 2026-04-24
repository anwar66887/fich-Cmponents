// Importamos React y hooks necesarios
import React, { createContext, useState, useEffect } from 'react';

// (Opcional pero MUY recomendable para proyecto real)
import AsyncStorage from '@react-native-async-storage/async-storage';

// Creamos el contexto de autenticación
export const AuthContext = createContext();

// Componente proveedor que envuelve la app
export function AuthProvider({ children }) {

  // Estado del usuario logueado
  const [user, setUser] = useState(null);

  // Estado del token JWT
  const [token, setToken] = useState(null);

  // Estado para saber si estamos cargando datos iniciales
  const [loading, setLoading] = useState(true);

  // 🔥 Cargar sesión guardada al iniciar la app
  useEffect(() => {
    const loadStoredSession = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        const storedToken = await AsyncStorage.getItem('token');

        if (storedUser && storedToken) {
          setUser(JSON.parse(storedUser));
          setToken(storedToken);
        }
      } catch (error) {
        console.log('Error cargando sesión:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStoredSession();
  }, []);

  // Función para hacer login
  const login = async (userData, tokenData) => {
    try {
      setUser(userData);
      setToken(tokenData);

      // Guardamos en almacenamiento local
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      await AsyncStorage.setItem('token', tokenData);

    } catch (error) {
      console.log('Error guardando sesión:', error);
    }
  };

  // Función para hacer logout
  const logout = async () => {
    try {
      setUser(null);
      setToken(null);

      // Eliminamos del almacenamiento
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('token');

    } catch (error) {
      console.log('Error al cerrar sesión:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}