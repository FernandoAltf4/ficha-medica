# Ficha Médica – Semana 3 Testing

Este proyecto cumple con los requisitos de la actividad:
- 10 campos: RUT, Nombres, Apellidos, Dirección, Ciudad, Teléfono, Email, Fecha de Nacimiento, Estado civil, Comentarios.
- Guardar registros **con confirmación de sobrescritura** si el RUT ya existe.
- Botones **Guardar**, **Limpiar**, **Cerrar**.
- **Búsqueda por apellido** con listado de coincidencias.
- Validaciones en **todos los campos y botones**.

## Cómo ejecutar localmente
1. Descarga este repositorio como ZIP y descomprímelo.
2. Abre `index.html` con doble clic en tu navegador.

> Los registros se guardan en **localStorage** del navegador (persisten entre recargas en el mismo equipo).

## Cómo publicar en GitHub Pages (recomendado)
1. Crea un repositorio nuevo en GitHub (por ejemplo, `ficha-medica`).
2. Sube los archivos: `index.html`, `styles.css`, `app.js` y este `README.md`.
3. Ve a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. **Branch:** `main` (o `master`) y **/ (root)**. Guarda.
6. Espera a que se despliegue. La URL quedará como `https://TU_USUARIO.github.io/ficha-medica/`.

## Cómo publicar en Netlify (alternativa)
1. Crea una cuenta en Netlify.
2. Click en **Add new site → Deploy manually**.
3. Arrastra la carpeta con estos archivos. Netlify te dará una URL pública.

## Pruebas sugeridas (para tu informe)
- RUT vacío / inválido / válido.
- Email sin `@` / con formato correcto.
- Teléfono con letras / con 9-12 dígitos.
- Fecha de nacimiento futura (debe fallar).
- Estado civil no seleccionado (debe fallar).
- Guardar registro nuevo (OK).
- Guardar registro existente (debe preguntar sobrescribir).
- Limpiar formulario (debe dejar todo en blanco).
- Cerrar (puede ser bloqueado por el navegador; mostrar alerta).
- Búsqueda por apellido existente / inexistente.

---

© 2025 Proyecto académico.
