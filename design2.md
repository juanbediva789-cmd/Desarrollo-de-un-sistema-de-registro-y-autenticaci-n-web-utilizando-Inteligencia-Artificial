# Design System — Sistema de Registro y Autenticación

## 1. Identidad y coherencia visual
- Mantener la estética de la web principal del proyecto anterior.
- Si la página principal no tiene acceso a usuarios, añadir en la esquina superior derecha un botón/icono claro que enlace a `login.html` o `registro.html`.

## 2. Paleta de colores
- **Color principal (`--color-primary`):** `#2563eb` (acciones principales, foco activo).
- **Color secundario (`--color-secondary`):** `#0f172a` (encabezados, elementos de apoyo).
- **Fondo general (`--bg-page`):** `#f8fafc`.
- **Fondo de tarjeta/formulario (`--bg-surface`):** `#ffffff`.
- **Texto principal (`--text-main`):** `#1e293b` / Texto secundario (`--text-muted`): `#64748b`.
- **Estados semánticos:** Éxito `#16a34a`, Error `#dc2626`, Aviso `#d97706`.

## 3. Tipografía y jerarquía
- **Fuente principal:** `'Inter', system-ui, -apple-system, sans-serif` (o la fuente ya usada en la web previa).
- **Títulos (`h1`):** `1.75rem` – `2rem`, peso `700`, `line-height: 1.25`.
- **Etiquetas (`label`) y texto base:** `0.95rem` – `1rem`, peso `500` para etiquetas, `400` para cuerpo.
- **Mensajes de ayuda / error:** `0.85rem`, `line-height: 1.4`.

## 4. Espaciados, bordes y sombras
- **Unidad base de espaciado:** `0.25rem` (`4px`), usando múltiplos (`8px`, `16px`, `24px`, `32px`).
- **Radio de bordes:** `8px` – `12px` en tarjetas, inputs y botones; `9999px` solo en píldoras o iconos circulares.
- **Sombras:** Sombra suave en tarjeta de formulario (`0 10px 25px -5px rgba(15, 23, 42, 0.08)`).

## 5. Formularios y estados de los elementos
- **Campos de entrada (`input`):** Altura cómoda (`44px` mínimo), padding horizontal `12px–14px`, borde `1px solid #cbd5e1`, soporte para icono interior (ej. mostrar/ocultar contraseña).
- **Estados obligatorios:**
  - **Normal:** Borde neutro, fondo limpio.
  - **Foco (`:focus-visible`):** Borde del color principal y halo suave (`0 0 0 3px rgba(37, 99, 235, 0.2)`).
  - **Activo (`:active`):** Ligero desplazamiento o tono más oscuro en botones.
  - **Error (`aria-invalid="true"` / `.is-error`):** Borde rojo (`#dc2626`) y mensaje de error visible bajo el campo.
  - **Deshabilitado (`:disabled`):** Opacidad reducida (`0.6`), cursor `not-allowed`, sin envío.

## 6. Adaptabilidad (Responsive)
- Diseño *mobile-first* con contenedor centrado (máximo `480px–540px` para login y algo más amplio si el registro tiene dos columnas en escritorio).
- En pantallas pequeñas (menos de `640px`), los campos pasan a una sola columna y los botones ocupan el 100% del ancho.

## 7. Iconografía
- Iconos limpios y uniformes (trazo `1.75px–2px`, tamaño `18px–20px`) para mostrar/ocultar contraseña, validar campos o enlazar al acceso de usuario.