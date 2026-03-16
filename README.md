# fichYa Guía de Despliegue: App de Fichajes (Fullstack)

Este documento contiene las instrucciones necesarias para levantar el entorno de desarrollo, incluyendo la base de datos, el backend y la aplicación móvil.

---

## 📋 Requisitos Previos

Antes de empezar, asegúrate de tener instalado:
* **Docker & Docker Compose**
* **Node.js** (Versión 18 o superior)
* **Android Studio** (Para el emulador) o un dispositivo físico con la app **Expo Go**.

---

## 🐳 1. Backend & Base de Datos (Docker)

El backend y la base de datos PostgreSQL corren dentro de contenedores para evitar configuraciones locales tediosas.

1. Navega a la raíz del proyecto.
2. Levanta los servicios:
   ```bash
   docker-compose up --build
  ``

## 2. Frontend

```sh
cd frontend
npm install
npx expo start
```

## Usa android studio para el front


