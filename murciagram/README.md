# MurciaGram · El Pinterest de la Región de Murcia

Práctica obligatoria de **CSS3**: plataforma web de inspiración visual (estilo Pinterest) para promocionar el patrimonio histórico, natural y gastronómico de los municipios de la Región de Murcia. Interfaz limpia, adaptable y optimizada para móviles y SEO.

🔗 **Demo:** `https://TU-USUARIO.github.io/TU-REPOSITORIO/`

## Estructura del proyecto

```
.
├── index.html            # Galería MurciaGram
├── login.html            # Inicio de sesión
├── registro.html         # Registro de usuarios
├── style.css             # Estilos de MurciaGram
├── css/
│   └── estilos.css       # Estilos de login y registro
├── js/
│   ├── firebase-config.js  # Configuración de Firebase
│   ├── firebase-auth.js    # Registro e inicio de sesión (Authentication + Firestore)
│   ├── validaciones.js     # Validación de formularios
│   └── murciagram.js       # Sesión en la cabecera y «Me gusta» guardados
├── assets/
│   ├── raw/              # Fotografías originales
│   └── img/              # Variantes optimizadas (-mobile / -desktop), generadas con ImageMagick
├── .vscode/
│   └── tasks.json        # Tarea de automatización de imágenes
└── README.md
```

## Requisitos cubiertos

**HTML5 y SEO**
- Estructura semántica con `<header>`, `<nav>`, `<main>`, `<aside>` y `<footer>`, sin contenedores genéricos en el cuerpo base.
- `<meta name="viewport">` con escala fija, `robots` (`index, follow`), descripción para Google y Open Graph básico.
- Un único `<h1>` y jerarquía de encabezados coherente.

**Diseño adaptable (mobile-first)**
- El CSS base define la versión móvil (< 600px): galería en una sola columna con Flexbox.
- Media queries con la sintaxis de rangos moderna (sin `min-width` ni `max-width`):
  - **Tableta** `(width >= 600px) and (width <= 800px)`: Grid de 2 columnas.
  - **Escritorio** `(width > 800px)`: CSS Grid con cabecera, `aside` fijo de 240px, galería Flexbox fluida y pie de página.
- `@media print`: oculta el menú lateral, la navegación y los botones; fondo blanco y texto optimizado para papel.

**Estética y microinteracciones**
- Tarjetas con borde sutil, `border-radius` y `box-shadow` difuminada.
- Hover y foco de teclado con `transform: scale()` y curva `cubic-bezier` personalizada.
- **Efecto permanente** con el selector `:checked`: el botón «Guardar en ruta» cambia de aspecto y texto, y la tarjeta se resalta.
- **Overlay estilo Pinterest**: al hacer hover la imagen se oscurece y aparecen la descripción, el icono de «Me gusta» y el enlace a la web oficial. En pantallas táctiles (sin hover) el overlay se muestra siempre.

**Rendimiento**
- Etiqueta `<picture>`: los móviles (`width <= 600px`) cargan la imagen ligera `-mobile`; el resto, la `-desktop`.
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

Se usa `-resize '400x>'` para reducir solo las imágenes más anchas que el límite, sin ampliar las pequeñas. Equivale a ejecutar a mano:

```bash
magick lorca.jpg -resize '400x>' -quality 80 lorca-mobile.jpg
```

## Cuentas de usuario y «Me gusta» (Firebase)

- **Acceso desde la web:** en la esquina superior derecha hay un botón «Iniciar sesión» (y «Registrarse» en pantallas ≥ 600px). Con la sesión iniciada se muestra «Hola, nombre» y «Cerrar sesión».
- **Tras iniciar sesión o registrarse** se vuelve a `index.html` (MurciaGram).
- **«Me gusta»:** el corazón se rellena, la tarjeta pasa al primer puesto (`.card.is-liked { order: -1 }`) y el estado se guarda:
  - con sesión iniciada, en Firestore: documento `usuarios/{uid}`, campo `meGusta` (lista de municipios);
  - sin sesión, en el navegador (`localStorage`).

### Configuración necesaria en Firebase

1. **Authentication → Método de acceso:** activa *Correo electrónico/contraseña*.
2. **Dominios autorizados** (Authentication → Configuración): solo es necesario si algún día añades acceso con Google u otros proveedores. Para correo y contraseña no hace falta.
3. **Firestore → Reglas:** cada usuario debe poder leer y escribir su propio documento, y crear registros de acceso:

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

> La `apiKey` de `firebase-config.js` es un identificador público del proyecto: la seguridad la dan las reglas de Firestore.

### Probar en local

Los módulos de JavaScript (`type="module"`) no funcionan abriendo el HTML con doble clic (`file://`). Usa la extensión **Live Server** de VSCode o publica el sitio.

## Despliegue en GitHub Pages

1. Sube el proyecto a un repositorio público de GitHub.
2. Ve a **Settings → Pages**.
3. En *Source* elige la rama `main` y la carpeta `/ (root)`.
4. Espera un par de minutos: el sitio quedará en `https://TU-USUARIO.github.io/TU-REPOSITORIO/`.

## Créditos

Fotografías de los municipios: añade aquí la fuente (Unsplash, Pixabay, etc.).
