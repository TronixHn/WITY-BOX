# WITY BOX

Aplicación de escritorio para Windows creada con Electron. Esta primera entrega implementa la interfaz visual y navegación de WITY BOX.

## Estado actual

- Interfaz en español con tema oscuro violeta/azul.
- Navegación: Inicio, TV en vivo, Películas, Series, Mi lista, Vistos recientemente y Configuración.
- Búsqueda, filtros, tarjetas de demostración y favoritos de sesión.
- Ventana de detalle para cada título.
- Configuración segura de Electron: aislamiento de contexto, Node deshabilitado en la interfaz y preload limitado.

**Importante:** los títulos y las tarjetas son ficticios y solo sirven para mostrar el diseño. Esta versión no incluye canales, películas reales, enlaces de reproducción, cuentas ni servicios de contenido. La conexión de fuentes autorizadas se abordará en una etapa posterior.

## Requisitos

- Node.js 20 o superior
- npm

## Ejecutar en desarrollo

```bash
npm install
npm start
```

## Crear instalador para Windows

```bash
npm run dist
```

El instalador y la versión portable se generan en la carpeta `release`.

## Estructura

- `src/main.js`: proceso principal de Electron.
- `src/preload.js`: puente seguro entre Electron y la interfaz.
- `src/index.html`: estructura de la aplicación.
- `src/styles.css`: estilos visuales.
- `src/renderer.js`: navegación e interacciones de demostración.
