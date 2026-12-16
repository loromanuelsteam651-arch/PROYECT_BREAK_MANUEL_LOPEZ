# PROJECT BREAK 1 — Dashboard

Dashboard web modular desarrollado con **HTML5, CSS3 y JavaScript (ES6+)** que reúne cuatro herramientas independientes y un sistema de fondos dinámicos en una vista unificada (`index.html`), además de contar con vistas y scripts dedicados para cada módulo.

**Autor:** Francisco Manuel López Rodríguez  
**Formación:** Estudiante en **The Bridge**

---

## Tabla de contenidos

- [Descripción general](#descripción-general)
- [Funcionalidades principales](#funcionalidades-principales)
  - [1. Reloj digital 24h y fecha](#1-reloj-digital-24h-y-fecha)
  - [2. Estación meteorológica](#2-estación-meteorológica)
  - [3. Generador de contraseñas seguras](#3-generador-de-contraseñas-seguras)
  - [4. Gestor de enlaces (`localStorage`)](#4-gestor-de-enlaces-localstorage)
  - [5. Carrusel de imágenes de fondo aleatorias](#5-carrusel-de-imágenes-de-fondo-aleatorias)
- [Arquitectura y navegación](#arquitectura-y-navegación)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Configuración y despliegue en GitHub Pages](#configuración-y-despliegue-en-github-pages)

---

## Descripción general

**PROJECT BREAK 1 - Dashboard** integra en un mismo panel de control cuatro utilidades cotidianas que también pueden consultarse o utilizarse de forma independiente en sus propias páginas:

- Reloj digital de 24 horas con fecha (`DD/MM/AAAA`) y mensajes dinámicos según la franja horaria.
- Estación meteorológica conectada a **WeatherAPI** con el estado actual y la previsión por horas.
- Generador de contraseñas aleatorias configurables entre **12 y 50 caracteres** con inclusión garantizada de distintos tipos de caracteres.
- Gestor de enlaces útiles con persistencia en `localStorage` (crear, abrir y eliminar enlaces).
- Cambio automático de imágenes de fondo aleatorias mediante `Math.random()` y `setInterval()`.

---

## Funcionalidades principales

### 1. Reloj digital 24h y fecha
- Muestra la hora actual en formato de 24 horas (`HH:MM:SS`) actualizándose automáticamente cada segundo mediante `setInterval()` y el objeto `Date`.
- Formatea valores menores que `10` añadiendo un cero inicial (`00`, `01`, ..., `09`).
- Muestra la fecha con formato `DD/MM/AAAA`.
- Muestra mensajes condicionales según la franja horaria del día:
  - **00:01 – 07:00:** *"Es hora de descansar. Apaga y sigue mañana"*
  - **07:01 – 12:00:** *"Buenos días, desayuna fuerte y a darle al código"*
  - **12:01 – 14:00:** *"Echa un rato más pero no olvides comer"*
  - **14:01 – 16:00:** *"Espero que hayas comido"*
  - **16:01 – 18:00:** *"Buenas tardes, el último empujón"*
  - **18:01 – 22:00:** *"Esto ya son horas extras, ... piensa en parar pronto"*
  - **22:01 – 00:00:** *"Buenas noches, es hora de pensar en parar y descansar"*

### 2. Estación meteorológica
- Consulta datos meteorológicos en tiempo real y previsión por horas mediante `fetch` (`async`/`await` o promesas) contra **WeatherAPI** (`https://api.weatherapi.com/v1/forecast.json`).
- **Estado actual:** ciudad y país, estado del clima, icono/imagen, temperatura en `°C`, precipitaciones, humedad y velocidad del viento (`km/h`).
- **Previsión por horas:** franjas horarias del día con hora, icono/imagen y temperatura en `°C`.

### 3. Generador de contraseñas seguras
- Permite elegir una longitud de contraseña entre **12 caracteres (mínimo)** y **50 caracteres (máximo)**.
- Combina aleatoriamente (`Math.random()`) cuatro conjuntos de caracteres, asegurando al menos un carácter de cada categoría:
  - Mayúsculas: `ABCDEFGHIJKLMNOPQRSTUVWXYZ`
  - Minúsculas: `abcdefghijklmnopqrstuvwxyz`
  - Números: `0123456789`
  - Símbolos: `!@#$%^&*()-_=+`

### 4. Gestor de enlaces (`localStorage`)
- Incluye campos de entrada para el **título** y la **URL/enlace**, junto con un botón para añadir el elemento al DOM y guardarlo en `localStorage`.
- Cada enlace renderizado permite acceder al destino al hacer clic y cuenta con un botón para eliminarlo tanto de la vista como del almacenamiento local.
- Los enlaces guardados persisten al recargar la página y funcionan de forma coherente tanto en las vistas individuales como en el dashboard.

### 5. Carrusel de imágenes de fondo aleatorias
- Cambia periódicamente la imagen de fondo (`document.body.style.backgroundImage`) utilizando `Math.random()` y `setInterval()` sobre una colección de imágenes (mínimo 10 opciones).
- Aplica la rotación de fondo en las vistas del proyecto para mantener una estética dinámica.

---

## Arquitectura y navegación

El proyecto está planteado con separación por módulos para facilitar el mantenimiento y la depuración:

- **Vistas y scripts independientes:** cada funcionalidad cuenta con su propia lógica en JavaScript y su vista dedicada, además de hojas de estilo CSS.
- **Dashboard unificado (`index.html`):** reúne los cuatro módulos en una misma pantalla y permite navegar hacia las páginas independientes o trabajar directamente desde el dashboard.
- **Rutas relativas:** las referencias a archivos y recursos (`./` y `../`) están preparadas para funcionar tanto en local como al publicarse en GitHub Pages.

---

## Tecnologías utilizadas

- **HTML5** — Estructura semántica de `index.html` y vistas independientes.
- **CSS3** — Estilos de interfaz, diseño adaptable y fondos dinámicos.
- **JavaScript (ES6+)** — Manipulación del DOM, `Date`, `setInterval()`, `Math.random()`, `localStorage` y peticiones asíncronas con `fetch`.
- **WeatherAPI** — Servicio externo de datos meteorológicos actuales y horarios.
- **Git & GitHub Pages** — Control de versiones y publicación web.

---

## Configuración y despliegue en GitHub Pages

1. Sube el proyecto a un repositorio de **GitHub** (asegurándote de no exponer claves de API sensibles en el repositorio público).
2. Entra en tu repositorio en GitHub y haz clic en **Settings** en el menú superior.
3. En el menú lateral izquierdo, selecciona **Pages**.
4. En la sección de rama (*branch*), elige **`main`** y haz clic en **Save**.
5. Espera un par de minutos, actualiza la página de **Pages** y abre la URL generada para ver el dashboard en línea.
