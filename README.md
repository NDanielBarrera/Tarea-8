# Manejo de eventos en React

Proyecto desarrollado como práctica académica para la **Tarea del Módulo 2 - Unidad 4** de **Desarrollo en React JS**.

La aplicación implementa un formulario controlado utilizando **React**, incorporando eventos del navegador y eventos específicos de formularios. Además, permite visualizar en tiempo real diferentes interacciones realizadas por el usuario mediante mensajes en pantalla y registros en la consola del navegador.

---

# Objetivos del proyecto

Este proyecto fue desarrollado con el objetivo de aplicar y comprender el manejo de eventos dentro de React, implementando una aplicación funcional que permita:

- ✅ Detectar cambios en los campos del formulario mediante `onChange`.
- ✅ Detectar cuando un campo recibe el foco mediante `onFocus`.
- ✅ Detectar cuando un campo pierde el foco mediante `onBlur`.
- ✅ Controlar el envío del formulario mediante `onSubmit`.
- ✅ Prevenir el comportamiento predeterminado del formulario mediante `preventDefault()`.
- ✅ Detectar la tecla Enter mediante `onKeyDown`.
- ✅ Detectar el ingreso del mouse al botón mediante `onMouseEnter`.
- ✅ Detectar la salida del mouse del botón mediante `onMouseLeave`.
- ✅ Administrar el estado de los campos mediante React Hooks.
- ✅ Mostrar información sobre las interacciones realizadas por el usuario.

---

# Hooks utilizados

| Hook | Función dentro del proyecto |
|------|------------------------------|
| `useState` | Administración del estado de los campos del formulario y de los mensajes de interacción. |

---

# Funcionalidades

- Formulario controlado mediante React.
- Campo de texto para ingresar el nombre.
- Campo de email.
- Botón para enviar el formulario.
- Detección de cambios mediante `onChange`.
- Detección del foco mediante `onFocus`.
- Detección de pérdida de foco mediante `onBlur`.
- Control del envío mediante `onSubmit`.
- Prevención del comportamiento predeterminado mediante `preventDefault()`.
- Detección de la tecla Enter mediante `onKeyDown`.
- Detección del ingreso del mouse al botón mediante `onMouseEnter`.
- Detección de la salida del mouse mediante `onMouseLeave`.
- Registro de las interacciones en la consola del navegador.
- Visualización del estado actual de los campos.
- Diseño responsive para computadoras, tablets y teléfonos móviles.

---

# Estructura del proyecto

- **Clase-8/**
  - **capturas/**
    - `formulario-eventos.png`
    - `evento-enter.png`
    - `formulario-enviado.png`
  - **src/**
    - **components/**
      - `FormularioEventos.jsx`
    - `App.jsx`
    - `App.css`
    - `index.css`
    - `main.jsx`
  - `package-lock.json`
  - `package.json`
  - `vite.config.js`
  - `README.md`

---

# Instalación

1. Clonar el repositorio
   `git clone https://github.com/NDanielBarrera/Tarea-8.git`

2. Ingresar al proyecto
   `cd Clase-8`

3. Instalar dependencias
   `npm install`

4. Ejecutar la aplicación
   `npm run dev`

5. Abrir
   `http://localhost:5173/`

---

# Capturas de pantalla

## Formulario y eventos

![Formulario funcionando](capturas/formulario-eventos.png)

---

## Evento Enter

![Detección de tecla Enter](capturas/evento-enter.png)

---

## Formulario enviado

![Formulario enviado](capturas/formulario-enviado.png)

---

# Eventos implementados

| Evento | Función dentro del proyecto |
|--------|------------------------------|
| `onChange` | Detecta y registra los cambios realizados en los campos. |
| `onFocus` | Detecta cuando un campo recibe el foco. |
| `onBlur` | Detecta cuando un campo pierde el foco. |
| `onSubmit` | Controla el envío del formulario. |
| `preventDefault()` | Previene el comportamiento predeterminado del formulario. |
| `onKeyDown` | Detecta cuando se presiona una tecla, incluyendo Enter en el campo nombre. |
| `onMouseEnter` | Detecta cuando el mouse ingresa al botón. |
| `onMouseLeave` | Detecta cuando el mouse sale del botón. |

---

# Tecnologías utilizadas

- React 19
- Vite
- JavaScript (ES6+)
- HTML5
- CSS3

---

# Conceptos aplicados

Durante el desarrollo fueron implementados los siguientes conceptos de React:

- Componentes funcionales.
- React Hooks.
- `useState`.
- Formularios controlados.
- Eventos de React.
- `onChange`.
- `onFocus`.
- `onBlur`.
- `onSubmit`.
- `preventDefault()`.
- `onKeyDown`.
- `onMouseEnter`.
- `onMouseLeave`.
- Manejo de estados.
- Eventos del navegador.
- Manejo de formularios.
- Registro de información mediante `console.log()`.
- Renderizado dinámico.
- Diseño responsive.

---

# Autor

Nombre: Néstor Daniel Barrera

Curso: **Certificación Full Stack Web Development con React.js**

Módulo 2 - Unidad 4

Año: 2026

---

# Bibliografía

- React Documentation. https://react.dev
- React - Responding to Events. https://react.dev/learn/responding-to-events
- MDN Web Docs - DOM Events. https://developer.mozilla.org/en-US/docs/Web/Events
- Material de estudio UTN BA Centro de e-learning.