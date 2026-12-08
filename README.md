# NexusWeb · Registro e inicio de sesión

Sistema de **registro y autenticación de usuarios** para NexusWeb, construido con HTML, CSS y JavaScript (módulos ES) y **Firebase** (Authentication + Cloud Firestore). No necesita servidor propio ni proceso de compilación.

## Características

- Registro de usuarios con correo y contraseña (Firebase Authentication).
- Inicio de sesión con control de errores traducidos al español.
- Guardado del perfil en Firestore al registrarse (colección `usuarios`).
- Registro de cada inicio de sesión en Firestore (colección `accesos`).
- Validación de formularios en cliente: campos obligatorios, formato de correo, longitud mínima de contraseña, coincidencia de contraseñas y aceptación de la política de privacidad (RGPD / LOPDGDD).
- Botón para mostrar/ocultar contraseña.
- Diseño responsive *mobile-first* y accesible (`aria-invalid`, `aria-live`, `:focus-visible`).

## Estructura del proyecto

```
.
├── index.html              # Página principal (enlaza a login y registro)
├── login.html              # Formulario de inicio de sesión
├── registro.html           # Formulario de registro
├── design2.md              # Sistema de diseño (colores, tipografía, estados...)
├── css/
│   └── estilos.css         # Estilos compartidos por login y registro
└── js/
    ├── firebase-config.js  # Inicialización de Firebase (auth y db)
    ├── firebase-auth.js    # Lógica de registro y login con Firebase
    └── validaciones.js     # Validación de formularios y toggle de contraseña
```

> Las rutas `css/estilos.css` y `js/*.js` son las que usan los HTML, así que respeta esta estructura de carpetas.

## Descripción de los archivos

| Archivo | Descripción |
|---|---|
| `login.html` | Página de acceso: correo, contraseña y enlace al registro. |
| `registro.html` | Página de alta: nombre, apellidos, correo, contraseña (y repetición), fecha de nacimiento, teléfono (opcional), dirección y consentimiento de privacidad. |
| `css/estilos.css` | Variables CSS, tarjeta de formulario, campos, estados (normal, foco, activo, error, deshabilitado) y adaptación a móvil. |
| `js/firebase-config.js` | Configura Firebase y exporta `auth` y `db`. |
| `js/firebase-auth.js` | Gestiona los envíos: crea la cuenta, guarda el perfil, inicia sesión, registra el acceso y muestra mensajes de estado. |
| `js/validaciones.js` | Exporta `validateForm()`, valida en vivo mientras se escribe y controla el botón de ver/ocultar contraseña. |
| `design2.md` | Guía de diseño: paleta, tipografía, espaciados, estados de formulario, responsive e iconografía. |

## Tecnologías

- HTML5 y CSS3 (variables CSS, Grid, Flexbox)
- JavaScript con módulos ES
- [Firebase JS SDK 10.14.1](https://firebase.google.com/docs/web/setup) (cargado desde `gstatic.com`)
- Fuente [Roboto](https://fonts.google.com/specimen/Roboto) (Google Fonts)

## Puesta en marcha

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/<tu-usuario>/<tu-repositorio>.git
   cd <tu-repositorio>
   ```

2. **Configura Firebase** (si usas tu propio proyecto)
   - Crea un proyecto en la [consola de Firebase](https://console.firebase.google.com/).
   - Activa **Authentication → Método de acceso → Correo electrónico/contraseña**.
   - Crea una base de datos **Cloud Firestore**.
   - Registra una app web y copia su configuración en `js/firebase-config.js`.

3. **Sirve el proyecto con un servidor local.** Los módulos ES no funcionan abriendo el HTML con `file://`.
   ```bash
   # Con Python
   python -m http.server 8000

   # O con Node
   npx serve
   ```
   Abre `http://localhost:8000/registro.html` o `http://localhost:8000/login.html`.

## Modelo de datos en Firestore

**`usuarios/{uid}`**

| Campo | Tipo | Notas |
|---|---|---|
| `nombre` | string | |
| `apellidos` | string | |
| `email` | string | |
| `fechaNacimiento` | string | Formato `AAAA-MM-DD` |
| `telefono` | string | Opcional |
| `direccion` | string | |
| `fechaRegistro` | timestamp | `serverTimestamp()` |

**`accesos/{id}`**

| Campo | Tipo |
|---|---|
| `uid` | string |
| `email` | string |
| `fechaAcceso` | timestamp |

## Seguridad

- La configuración de Firebase en `firebase-config.js` es pública por diseño en apps web: **no es un secreto**. Lo que protege tus datos son las **reglas de seguridad de Firestore** y las restricciones de la clave de API en Google Cloud.
- No dejes Firestore en modo prueba. Ejemplo de reglas mínimas:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /usuarios/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /accesos/{id} {
      allow create: if request.auth != null && request.resource.data.uid == request.auth.uid;
      allow read, update, delete: if false;
    }
  }
}
```

- Considera restringir la clave de API a tus dominios autorizados (Google Cloud Console → Credenciales).
- Nunca subas contraseñas ni claves de servicio (cuentas de servicio, `.env` privados) al repositorio.

## Accesibilidad y diseño

- Etiquetas asociadas a cada campo y mensajes de error con `aria-live`.
- Estado de error con `aria-invalid="true"` y mensaje visible bajo el campo.
- Soporte de `prefers-reduced-motion`.
- Detalles completos del sistema de diseño en [`design2.md`](design2.md).

## Posibles mejoras

- Recuperación de contraseña (`sendPasswordResetEmail`).
- Verificación de correo electrónico.
- Redirección a un área privada tras iniciar sesión y botón de cerrar sesión (`onAuthStateChanged` + `signOut`).
- Inicio de sesión con proveedores externos (Google, etc.).

## Autor

Proyecto académico desarrollado por **<tu nombre>**.

## Licencia

Indica aquí la licencia del proyecto (por ejemplo, MIT) o elimina esta sección.
