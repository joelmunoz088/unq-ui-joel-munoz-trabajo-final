# Palabras Encadenadas — Trabajo Final Integrador (UIs - UNQ)

Aplicación web desarrollada de manera individual en **React + TypeScript** con **Vite** para el **Trabajo Final Integrador (TFI)** de **Construcción de Interfaces de Usuario** (2°C 2026 — Universidad Nacional de Quilmes).

## Descripción y reglas del juego

El objetivo es formar la cadena más larga posible de palabras válidas en español antes de que se agote el tiempo:

- **Inicio:** La primera palabra puede ser cualquier palabra válida en español.
- **Encadenamiento:** A partir de la segunda palabra, cada nueva palabra debe comenzar con la última letra de la palabra válida anterior (ignorando tildes).
- **Sin repeticiones:** No se puede repetir una palabra ya utilizada durante la misma partida.
- **Validación:** Cada palabra se verifica contra el diccionario en español mediante la API provista por la cátedra (`https://word-api-hmlg.vercel.app/api/validate`), informando el motivo exacto si resulta inválida (no existe, ya fue utilizada o no respeta la regla de encadenamiento).
- **Puntaje:** Cada letra de una palabra válida otorga **1 punto**.
- **Tiempo:** Cada turno dura **15 segundos**. El cronómetro comienza al ingresar la primera palabra válida, se reinicia a 15 segundos con cada acierto y finaliza la partida al llegar a `0`.
- **Extras incluidos:** Posibilidad de jugar múltiples partidas consecutivas, interfaz responsive y **Leaderboard Top 10** persistido localmente en `localStorage`.

## Requisitos previos

- [Node.js](https://nodejs.org/) (versión 18 o superior)
- **npm** (incluido con Node.js)
- Conexión a internet para consultar la API de validación de palabras

## Descarga, instalación y ejecución local

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/joelmunoz088/unq-ui-joel-munoz-trabajo-final.git](https://github.com/joelmunoz088/unq-ui-joel-munoz-trabajo-final.git)
   ```

2. **Ingresar a la carpeta del proyecto:**
   ```bash
   cd unq-ui-joel-munoz-trabajo-final
   ```

3. **Instalar las dependencias:**
   ```bash
   npm install
   ```

4. **Ejecutar la aplicación localmente:**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador:**
   Ingresar a la dirección local que muestra la terminal (por defecto `http://localhost:5173`).