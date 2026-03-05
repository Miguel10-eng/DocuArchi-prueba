# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
==================================================== PROMPT PARA GENERAR APPBUTTON CON DOCUMENTACION DEL MISMO =========================================================================================


PROMPT PROFESIONAL — Crear componente Button con nombre AppButton reutilizable Enterprise (React 19 + TS estricto + Ant Design)

Repositorio: DocuArchiCore.react
Rol: Arquitecto de Software y Desarrollador Frontend Senior (React + TypeScript)

=====================================================================
CONTEXTO TÉCNICO (OBLIGATORIO / NO MODIFICAR)

Proyecto Vite + React 19.

TypeScript estricto (strict: true).

ESM ("type": "module").

moduleResolution: bundler.

verbatimModuleSyntax: true.

Testing con Vitest (NO Jest).

Testing Library + jsdom.

Ant Design ya está instalado y configurado.

Mantener coherencia con la arquitectura SPA y estilos existentes.

No introducir nuevas dependencias sin justificar y sin ser estrictamente necesario.

Usar CSS Modules según convención del repositorio.

=====================================================================
OBJETIVO

Implementar un componente Button reutilizable, escalable y profesional, construido como wrapper sobre Ant Design, siguiendo buenas prácticas, Clean Architecture y SOLID.

Debe ser el botón estándar del proyecto y facilitar la consistencia visual Enterprise UI.

El nombre del componente debe ser:

AppButton

=====================================================================
REQUISITOS FUNCIONALES (OBLIGATORIOS)

API del componente (props)

Debe usar internamente Button y Tooltip de Ant Design.

No renderizar <button> nativo directamente.

Debe aceptar children.

Debe soportar:

variant:
"primary" | "secondary" | "success" | "warning" | "danger" | "ghost" | "link"

size:
"sm" | "md" | "lg"

loading: boolean

disabled: boolean

type:
"button" | "submit" | "reset"
(default "button")

leftIcon?: ReactNode

rightIcon?: ReactNode

fullWidth?: boolean

tooltip?: string

Debe extender:

ComponentProps<typeof AntButton>

sin perder tipado estricto.

Prohibido usar any.

Comportamiento

Si loading=true:

queda opcional la integración con el OperationBlockerContext.tsx

el botón queda deshabilitado

se muestra indicador visual de carga (AntD)

NO debe disparar onClick

Si disabled=true:

NO debe disparar onClick

Evitar doble submit.

Mantener soporte de teclado (Enter/Space).

Usar aria-disabled cuando aplique.

Si el botón solo tiene icono, exigir aria-label.

Accesibilidad

Mantener accesibilidad provista por Ant Design.

Tooltip accesible.

Focus visible.

Contraste correcto en cada variante.

Estética Enterprise UI

Bordes redondeados modernos y profesionales.

Diseño limpio, corporativo y consistente.

Icono + texto como patrón principal.

Colores semánticos alineados a la función:

primary → acción principal (azul corporativo)

success → confirmación (verde profesional)

warning → advertencia (naranja sobrio)

danger → acción destructiva (rojo controlado)

secondary → acción neutra (gris elegante)

Los colores deben mezclarse de forma profesional con la interfaz actual.

No usar colores saturados o que rompan la identidad visual.

Hover acorde al color.

Animaciones sutiles y profesionales (transiciones suaves, ligera elevación).

No usar animaciones exageradas.

No romper el theme global de Ant Design.

Código y documentación

El código debe estar comentado de manera profesional.

Incluir JSDoc en el componente y en la interfaz de props.

Explicar decisiones importantes:

mapeo de variantes

accesibilidad

control de loading

integración opcional con OperationBlockerContext

Comentarios técnicos claros, no redundantes.

Mantener estándares enterprise.

=====================================================================
REQUISITOS ARQUITECTÓNICOS (OBLIGATORIOS)

SoC:
Button solo UI y comportamiento; no lógica de negocio ni acceso a datos.

Bajo acoplamiento:
no depende de módulos específicos del dominio.

Alta cohesión:
todo lo del componente vive en una carpeta propia.

Vistas no deben importar directamente Ant Design.

Debe actuar como capa de abstracción sobre Ant Design.

SOLID:

SRP: un propósito claro (UI interactiva).

OCP: nuevas variantes se agregan sin romper la API.

ISP: props pequeñas y coherentes.

DIP: desacoplado de infraestructura.

=====================================================================
PRUEBAS (OBLIGATORIO)

Crear tests con Vitest + Testing Library (sin Jest).

Casos mínimos:

Renderiza children.

Ejecuta onClick cuando está habilitado.

No ejecuta onClick cuando disabled=true.

No ejecuta onClick cuando loading=true.

Default type="button" si no se pasa type.

Aplica aria-disabled cuando disabled o loading.

Renderiza leftIcon/rightIcon cuando se pasan.

Renderiza Tooltip cuando se pasa prop.

Mapea correctamente variant hacia Ant Design.

Snapshot NO obligatorio (preferir assertions de comportamiento).

=====================================================================
ENTREGABLES (OBLIGATORIOS)

Crear/actualizar archivos según convención del repo.

Antes de escribir código:

Inspecciona la estructura existente para ubicar componentes reutilizables
(ej: src/shared/components, src/components/common, etc.)

Inspecciona convención de estilos (CSS modules).

Inspecciona convención de export (barrel index).

Luego crea:

AppButton.tsx

AppButton.module.css

AppButton.test.tsx

index.ts (si el repo usa barrel exports)

README.md

DOCUMENTACIÓN PROFESIONAL (OBLIGATORIO)

Debe generarse un archivo README.md dentro de la carpeta del componente que documente profesionalmente el uso de AppButton.

La documentación debe ser clara, técnica y orientada a desarrolladores, siguiendo estándares de documentación enterprise.

El README debe incluir como mínimo:

1. Descripción del componente

Explicar qué es AppButton y por qué existe como wrapper de Ant Design.

Explicar que estandariza botones del sistema.

Explicar su rol en la arquitectura del proyecto.

2. Instalación / Importación

Cómo importar el componente desde el proyecto.

Ejemplo de importación correcta usando el barrel export.

3. API completa de props

Tabla profesional documentando:

prop
tipo
default
descripción
ejemplo

Incluir todas las props:

variant
size
loading
disabled
type
leftIcon
rightIcon
fullWidth
tooltip
children
y las heredadas de Ant Design.

4. Ejemplos de uso

Ejemplos listos para copiar:

Botón primario

Botón con icono

Botón con loading

Botón con tooltip

Botón fullWidth

Botón solo icono (con aria-label)

5. Integración profesional con OperationBlockerContext

Explicar cómo el AppButton puede integrarse con:

OperationBlockerContext.tsx

Explicar el patrón de uso en acciones asincrónicas.

Mostrar un ejemplo real de integración donde el botón:

deshabilita interacción

muestra loading

bloquea operaciones duplicadas.

Ejemplo de código claro y listo para copiar.

6. Buenas prácticas de uso

Cuándo usar cada variant.

Cuándo usar loading.

Cuándo usar disabled.

Cómo mantener accesibilidad correcta.

7. Ejemplo real de integración en una vista

Mostrar cómo integrar AppButton dentro de un componente de UI como:

OperationBlocketContent.tsx

Demostrar cómo el componente puede utilizar AppButton para acciones como:

confirmar

cancelar

ejecutar operación

bloquear operación mientras se procesa

El ejemplo debe ser profesional, claro y alineado con arquitectura enterprise.

La documentación debe estar escrita de forma clara, profesional y técnica, como si fuera parte de una design system interna de una empresa de software.

=====================================================================
INSTRUCCIÓN FINAL

Primero reporta brevemente:

ruta elegida para el componente y por qué (según convención detectada)

patrón de estilos detectado y aplicado

cómo se garantiza coherencia visual con la interfaz actual

Luego entrega el código completo de todos los archivos.

Finalmente, incluye ejemplos de uso listos para copiar y pegar.
