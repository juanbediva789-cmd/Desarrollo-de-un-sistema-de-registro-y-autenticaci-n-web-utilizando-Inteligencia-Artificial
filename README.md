# MurciaGram · El Pinterest de la Región de Murcia

Plataforma web de inspiración visual (estilo Pinterest) para promocionar el patrimonio histórico, natural y gastronómico de los municipios de la Región de Murcia. Interfaz limpia, adaptable, optimizada para móviles y SEO, con **registro e inicio de sesión de usuarios** y **«Me gusta» guardados** mediante Firebase.

🔗 **Demo:** `https://TU-USUARIO.github.io/TU-REPOSITORIO/`
📦 **Repositorio:** `https://github.com/TU-USUARIO/TU-REPOSITORIO`

## Tecnologías

- HTML5 semántico y CSS3 (Flexbox, Grid, media queries, `:has()`, `:checked`)
- JavaScript (módulos ES)
- Firebase Authentication (correo y contraseña)
- Cloud Firestore
- ImageMagick + VSCode Tasks (optimización de imágenes)
- GitHub Pages (despliegue)

## Estructura del proyecto

```
.
├── index.html              # Galería MurciaGram
├── login.html              # Inicio de sesión
├── registro.html           # Registro de usuarios
├── style.css               # Estilos de MurciaGram
├── css/
│   └── estilos.css         # Estilos de login y registro
├── js/
│   ├── firebase-config.js  # Configuración del proyecto Firebase
│   ├── firebase-auth.js    # Registro e inicio de sesión (Authentication + Firestore)
│   ├── validaciones.js     # Validación de formularios
│   └── murciagram.js       # Sesión en la cabecera y «Me gusta»
├── assets/
│   ├── raw/                # Fotografías originales
│   └── img/                # Variantes optimizadas (-mobile / -desktop)
├── .vscode/
│   └── tasks.json          # Tarea de automatización de imágenes
└── README.md
```

## Funcionalidades

### Galería
- Tarjetas de **Lorca**, **Cartagena** y **Jumilla** con imagen, descripción, enlace a la web oficial y botón «Guardar en ruta».
- Overlay estilo Pinterest: al pasar el ratón la imagen se oscurece y aparecen la descripción y las acciones. En pantallas táctiles el overlay se muestra siempre.

### Cuentas de usuario
- **Registro** con nombre, apellidos, correo, contraseña (mínimo 8 caracteres), fecha de nacimiento, teléfono (opcional), dirección y aceptación del tratamiento de datos (RGPD).
- **Inicio de sesión** con correo y contraseña.
- Validación de formularios en el cliente y mensajes de error claros para los fallos de Firebase.
- Tras iniciar sesión o registrarse se vuelve a `index.html`.
- En la esquina superior derecha: botón «Iniciar sesión» (y «Registrarse» en pantallas ≥ 600px). Con sesión iniciada se muestra «Hola, nombre» y «Cerrar sesión».

### «Me gusta»
- Al pulsar el corazón, este se rellena y la tarjeta pasa al primer puesto (`.card.is-liked { order: -1 }`).
- **Con sesión iniciada:** se guarda en Firestore, en `usuarios/{uid}`, campo `meGusta` (lista con el identificador de cada tarjeta).
- **Sin sesión:** se guarda en el navegador (`localStorage`).

### Datos en Firestore

| Colección | Documento | Contenido |
|---|---|---|
| `usuarios` | `{uid}` | nombre, apellidos, email, fechaNacimiento, telefono, direccion, fechaRegistro, meGusta |
| `accesos` | automático | uid, email, fechaAcceso (un registro por inicio de sesión) |

## Requisitos de CSS3 cubiertos

**HTML5 y SEO**
- Estructura semántica con `<header>`, `<nav>`, `<main>`, `<aside>` y `<footer>`.
- `<meta name="viewport">`, `robots` (`index, follow`), descripción para Google y Open Graph básico.
- Un único `<h1>` y jerarquía de encabezados coherente.

**Diseño adaptable (mobile-first)**
- El CSS base define la versión móvil (< 600px): galería en una columna con Flexbox.
- Media queries con sintaxis de rangos moderna:
  - **Tableta** `(width >= 600px) and (width <= 800px)`: Grid de 2 columnas.
  - **Escritorio** `(width > 800px)`: CSS Grid con cabecera, `aside` fijo de 240px, galería Flexbox fluida y pie de página.
- `@media print`: oculta menú lateral, navegación y botones; fondo blanco y texto optimizado para papel.

**Estética y microinteracciones**
- Tarjetas con borde sutil, `border-radius` y `box-shadow` difuminada.
- Hover y foco de teclado con `transform: scale()` y curva `cubic-bezier` personalizada.
- Efecto permanente con `:checked`: el botón «Guardar en ruta» cambia de aspecto y texto, y la tarjeta se resalta.

**Rendimiento**
- `<picture>`: los móviles (`width <= 600px`) cargan la imagen `-mobile`; el resto, la `-desktop`.
- `loading="lazy"` en las imágenes fuera del viewport inicial.

## Automatización de imágenes (ImageMagick + VSCode)

1. Instala [ImageMagick](https://imagemagick.org/) y comprueba que el comando `magick` funciona en tu terminal.
2. Guarda las fotografías originales en `assets/raw/` (formato `.jpg`).
3. En VSCode ejecuta **Terminal → Ejecutar tarea de compilación** (`Ctrl+Shift+B`) y elige *Generar imágenes MurciaGram*.

La tarea recorre `assets/raw/` y exporta a `assets/img/` dos variantes de cada foto:

| Archivo | Ancho máximo | Calidad |
|---|---|---|
| `nombre-mobile.jpg` | 400px | 80 |
| `nombre-desktop.jpg` | 1000px | 85 |

Se usa `-resize '400x>'` para reducir solo las imágenes más anchas que el límite. Equivale a ejecutar a mano:

```bash
magick lorca.jpg -resize '400x>' -quality 80 lorca-mobile.jpg
```

## Configuración de Firebase

1. Crea un proyecto en la [consola de Firebase](https://console.firebase.google.com) y registra una app web.
2. Copia los datos de configuración en `js/firebase-config.js`.
3. **Authentication → Método de acceso:** activa *Correo electrónico/contraseña*.
4. **Firestore Database:** crea la base de datos (modo producción).
5. **Firestore → Reglas:** cada usuario solo puede leer y escribir su propio documento, y cualquier usuario autenticado puede crear registros de acceso:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /usuarios/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /accesos/{id} {
      allow create: if request.auth != null;
    }
  }
}
```

> La `apiKey` de `firebase-config.js` es un identificador público del proyecto, no un secreto: la seguridad la dan las reglas de Firestore.

## Probar en local

Los módulos de JavaScript (`type="module"`) no funcionan abriendo el HTML con doble clic (`file://`).

1. Abre la carpeta del proyecto en VSCode.
2. Instala la extensión **Live Server**.
3. Clic derecho sobre `index.html` → **Open with Live Server**.
4. Regístrate con un correo y una contraseña, comprueba que aparece «Hola, nombre», marca un «Me gusta», recarga la página y verifica que se mantiene.

## Despliegue en GitHub Pages

1. Sube el proyecto a un repositorio público de GitHub.
2. Ve a **Settings → Pages**.
3. En *Source* elige la rama `main` y la carpeta `/ (root)`.
4. Espera un par de minutos: el sitio quedará en `https://TU-USUARIO.github.io/TU-REPOSITORIO/`.

## Créditos

Fotografías de los municipios: añade aquí la fuente (Unsplash, Pixabay, etc.).
