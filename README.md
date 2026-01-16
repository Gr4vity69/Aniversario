# SyntaxPet

Una mascota virtual gamificada para practicar programación (JavaScript).

## Descripción

SyntaxPet es una aplicación web estilo Tamagotchi diseñada para ayudarte a practicar conceptos de programación en JavaScript de manera divertida y constante. La salud y evolución de tu mascota dependen de tu capacidad para resolver pequeños desafíos de código y mantener tu racha de aprendizaje.

## Características

*   **Mecánica Tamagotchi:** Cuida las estadísticas de tu mascota (Saciedad, Higiene, Energía, Felicidad).
*   **Aprendizaje Activo:**
    *   **Alimentar:** Resuelve ejercicios de completar código.
    *   **Limpiar:** Encuentra y corrige bugs en snippets de código.
*   **Persistencia:** Tu progreso se guarda automáticamente en tu navegador. Si dejas de jugar, ¡tu mascota te echará de menos (y sus estadísticas bajarán)!
*   **Diseño Retro:** Estética Pixel Art y NES.css.
*   **Mobile First:** Diseñado para jugarse en tu teléfono.

## Despliegue en Render (Hosteado)

Para jugar desde tu teléfono y compartirlo, puedes desplegar este juego gratis en Render.com siguiendo estos pasos:

1.  **Sube este código a GitHub:**
    *   Crea un nuevo repositorio en GitHub (ej. `syntax-pet`).
    *   Sube los archivos de este proyecto (`index.html`, `style.css`, `app.js`, `data.js`).

2.  **Crea un Sitio Estático en Render:**
    *   Ve a [Render.com](https://render.com) y crea una cuenta.
    *   Haz clic en **New +** y selecciona **Static Site**.
    *   Conecta tu cuenta de GitHub y selecciona el repositorio `syntax-pet`.
    *   En la configuración:
        *   **Name:** `syntax-pet-tu-nombre` (o lo que quieras).
        *   **Branch:** `main` (o la rama donde esté tu código).
        *   **Publish Directory:** `./` (Déjalo como está o escribe un punto).
    *   Haz clic en **Create Static Site**.

3.  **¡Juega!**
    *   Render te dará una URL (ej. `https://syntax-pet-tu-nombre.onrender.com`).
    *   Abre esa URL en tu móvil.
    *   ¡Añádela a tu pantalla de inicio para una experiencia completa!

## Desarrollo Local

Si quieres modificar el juego:

1.  Abre `index.html` en tu navegador.
2.  Edita `data.js` para añadir tus propias preguntas.
3.  Edita `app.js` para cambiar la velocidad del juego o las mecánicas.

---
*Creado con <3 y código.*
