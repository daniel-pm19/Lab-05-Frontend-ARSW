# Lab 05 Frontend - ARSW

Autor: Daniel Patiño Mejia

Este repositorio contiene el frontend del laboratorio 5 de ARSW. La idea del laboratorio era construir un tablero colaborativo donde varias personas pudieran dibujar al mismo tiempo sobre una misma superficie compartida, ver lo que hacen los demás y limpiar el tablero globalmente.

La aplicación fue desarrollada con React, Vite y `p5`, usando un canvas para el dibujo y una integración sencilla con el backend en Spring Boot.

## Qué hace esta aplicación

El frontend permite:

- crear una sesión al entrar a la aplicación
- asignar un color distinto a cada usuario
- dibujar sobre el canvas con el mouse
- ver en el tablero los puntos dibujados por otros usuarios
- borrar el tablero para todos con un botón
- sincronizar el estado periódicamente con el backend

## Idea general de la solución

Quise mantener el proyecto cercano a lo pedido en el laboratorio, especialmente por la referencia a `p5.js`, pero llevándolo a una estructura más ordenada en React.

La aplicación funciona así:

1. al cargar, el frontend pide al backend una nueva sesión
2. el backend responde con un `userId` y un color
3. el usuario dibuja en el canvas hecho con `p5`
4. cada punto se envía al backend
5. cada medio segundo el frontend consulta el tablero para refrescar su estado
6. si alguien borra, el cambio se refleja para todos

## Estructura del proyecto

- `src/App.jsx`: pantalla principal y coordinación del estado general
- `src/components/BoardCanvas.jsx`: integración del canvas con `p5`
- `src/api/boardApi.js`: funciones para consumir la API REST
- `src/main.jsx`: arranque de la app
- `src/styles.css`: estilos de la interfaz

## Tecnologías usadas

- React 18
- Vite
- p5
- Fetch API

## Cómo ejecutar el proyecto

### Requisitos

- Node.js 20+ o superior
- npm
- backend del laboratorio corriendo en `http://localhost:8080`

### Instalar dependencias

```bash
npm install
```

### Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación queda disponible normalmente en:

```text
http://localhost:5173
```

### Generar build de producción

```bash
npm run build
```

## Cómo probar que sí está funcionando

La forma más clara es abrir la aplicación en dos pestañas o en dos navegadores distintos.

Prueba sugerida:

1. abre la app en una primera ventana
2. abre la app en una segunda ventana
3. verifica que cada una recibe un color distinto
4. dibuja en una de ellas
5. revisa que los puntos aparezcan también en la otra
6. oprime el botón de borrar en cualquiera de las dos
7. confirma que el tablero se limpia para ambas

## Qué se siguió para desarrollarlo

El proceso de desarrollo fue este:

1. revisar el enunciado del laboratorio y las referencias a React y `p5.js`
2. preparar un proyecto React desde cero con Vite
3. integrar `p5` dentro de un componente React usando refs
4. construir el canvas de dibujo con una experiencia simple y directa
5. conectar el frontend con la API del backend
6. agregar sincronización periódica para simular colaboración en tiempo real
7. agregar el botón de borrado global
8. ajustar la interfaz para que fuera clara y agradable de usar
9. compilar el proyecto para confirmar que todo quedaba correcto

## Consideraciones

- el tiempo real aquí se resolvió con polling, no con sockets
- el tablero no guarda historial persistente si el backend se reinicia
- `p5` genera un bundle relativamente grande, pero para el laboratorio funciona bien

## Relación con el backend

Este frontend espera encontrar el backend en:

```text
http://localhost:8080/api
```

Si necesitas cambiar esa URL, puedes definir la variable:

```text
VITE_API_URL
```

por ejemplo:

```bash
VITE_API_URL=http://localhost:8080/api npm run dev
```
