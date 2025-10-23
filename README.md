# 🎨 Challenge Técnico - Frontend

## 📋 Descripción

Este frontend fue desarrollado en **Angular 17** como parte del Challenge Técnico. Se conecta al backend REST construido con **Node.js + Firebase**, gestionando usuarios y tareas mediante una interfaz moderna, responsiva y orientada a la experiencia de usuario.

---

## 🧩 Características principales

* Autenticación de usuarios (JWT)
* Listado, creación, edición y eliminación de tareas
* Filtros de búsqueda y estado (pendientes / completadas)
* Manejo global de estados con **RxJS** y servicios reactivos
* Enrutamiento modular y guardas de autenticación
* Diseño adaptativo con **Angular Material**

---

## ⚙️ Estructura del proyecto

```
📦 todo-frontend
 ┣ 📂 src
 ┃ ┣ 📂 app
 ┃ ┃ ┣ 📂 core
 ┃ ┃ ┣ 📂 features
 ┃ ┃ ┃ ┣ 📂 auth
 ┃ ┃ ┃ ┗ 📂 tasks
 ┃ ┃ ┣ 📂 shared
 ┃ ┃ ┗ 📂 services
 ┃ ┣ 📜 main.ts
 ┃ ┗ 📜 index.html
 ┣ 📜 angular.json
 ┣ 📜 package.json
 ┣ 📜 tailwind.config.js
 ┗ 📜 README.md
```

---

## 🚀 Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/dsalazar4446/todo-client.git
cd todo-client
```

### 2. Instalar dependencias

```bash
npm install
```
Ejemplo de configuración mínima:

```
API_URL=http://localhost:4000
```

### 3. Ejecutar aplicación

```bash
npm start
```

Aplicación disponible en: `http://localhost:4200`

---

## 🧱 Rutas principales

| Ruta              | Descripción                   |
| ----------------- | ----------------------------- |
| `/auht/login`          | Autenticación de usuario      |
| `/tasks/list`          | Listado de tareas del usuario |

---

## 🧰 Scripts útiles

```bash
npm start          # Servidor de desarrollo
npm run build      # Compila para producción (esbuild + tree-shaking)
npm run lint       # Revisa el código con ESLint
npm run test       # Ejecuta pruebas unitarias con Karma/Jasmine
```

### ⚡️ Scripts de build optimizados

El proyecto utiliza **esbuild** o el builder de Angular optimizado para producción:

* **Tree Shaking**: elimina dependencias no usadas.
* **Minificación**: reduce el tamaño de JS y CSS.
* **Preloading + Lazy Loading**: carga bajo demanda de módulos.

Ejemplo (`angular.json`):

```json
{
  "configurations": {
    "production": {
      "optimization": true,
      "outputHashing": "all",
      "sourceMap": false,
      "extractCss": true
    }
  }
}
```

---


## ☁️ Despliegue

Puedes desplegar el build optimizado en **Firebase Hosting** o cualquier servicio estático:

```bash
npm run build
firebase deploy --only hosting
```

---

## 🧾 Licencia

MIT © 2025 Daniel Salazar
