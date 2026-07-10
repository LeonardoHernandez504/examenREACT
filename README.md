# Examen React – Panel Administrativo

Panel administrativo tipo dashboard construido con **React + Vite + React Router**, basado en el prototipo de Figma proporcionado.

## Contenido

- Barra lateral (sidebar) con navegación: **Inicio**, **Clases**, **Docentes**
- Barra superior con el título de la sección y los datos del usuario
- Rutas funcionales entre las tres secciones usando `react-router-dom`
- Tarjetas de **Clases** y **Docentes** generadas dinámicamente con `.map()` a partir de arreglos de objetos (`src/data/clases.js` y `src/data/docentes.js`)

## ⚠️ Antes de entregar

Cambia tu nombre de usuario en **`src/config.js`**:

```js
export const USUARIO = {
  nombre: 'Tu Nombre Aquí',
  rol: 'Administrador',
  iniciales: 'TN',
}
```

Este nombre se muestra automáticamente en la barra superior y en el saludo de Inicio.

## Instalación y ejecución

```bash
npm install
npm run dev
```

Luego abre la URL que indique la terminal (por defecto `http://localhost:5173`).

## Estructura del proyecto

```
src/
  assets/           # imágenes / recursos estáticos
  components/       # Sidebar, Topbar, Layout, Icons
  data/             # arreglos de objetos (clases.js, docentes.js)
  pages/            # Inicio.jsx, Clases.jsx, Docentes.jsx
  config.js         # nombre del usuario mostrado en el panel
  App.jsx           # definición de rutas
  main.jsx          # punto de entrada
```
