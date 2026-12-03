# PC Villarrica

Sitio web del Partido Comunista de Chile en Villarrica. Incluye la portada, la sección de noticias, la página «Quiénes somos» y una sección de militancia con enlace al portal de afiliación del Servel. Es una aplicación de una sola página construida con Vue 3, Vuetify 4 y Vite 8, publicada en Firebase Hosting.

## Stack

| Área         | Tecnología                                        |
| ------------ | ------------------------------------------------- |
| Framework    | Vue 3.5                                           |
| Componentes  | Vuetify 4.3                                       |
| Enrutamiento | Vue Router 5.6                                    |
| Build        | Vite 8.4                                          |
| Pruebas      | Vitest 5.1 + Vue Test Utils 2.6 + jsdom 31        |
| Calidad      | ESLint 10 (flat config) + Prettier 3.10           |
| Seguridad    | DOMPurify 3.5 + cabeceras CSP en Firebase Hosting |
| Runtime      | Node.js 24                                        |

## Requisitos

- Node.js 24 (ver `.nvmrc`).
- npm 11 o superior.
- Una cuenta con acceso al proyecto de Firebase `pc-villarrica` para desplegar.

## Instalación

```sh
npm ci
```

`npm ci` instala exactamente las versiones del `package-lock.json`. No se debe usar otro gestor ni editar el lockfile a mano.

## Scripts

| Comando                | Descripción                                                          |
| ---------------------- | -------------------------------------------------------------------- |
| `npm run dev`          | Levanta el servidor de desarrollo de Vite.                           |
| `npm run build`        | Genera el sitio de producción en `dist/`.                            |
| `npm run preview`      | Sirve localmente el contenido de `dist/`.                            |
| `npm run lint`         | Ejecuta ESLint sobre todo el proyecto.                               |
| `npm run lint:fix`     | Ejecuta ESLint y corrige lo que sea seguro.                          |
| `npm run format`       | Aplica Prettier a todo el proyecto.                                  |
| `npm run format:check` | Verifica el formato sin modificar archivos.                          |
| `npm test`             | Ejecuta Vitest en modo interactivo.                                  |
| `npm run test:run`     | Ejecuta la suite una vez, pensada para CI.                           |
| `npm run audit:prod`   | Audita solo dependencias de producción.                              |
| `npm run audit:ci`     | Audita todo el árbol y falla ante vulnerabilidades altas o críticas. |

## Pruebas

La suite cubre la sanitización del contenido del RSS, la validación de enlaces, el servicio de noticias, el ciclo de carga y reintento, los enlaces sociales del pie, la tarjeta de militancia con su enlace al Servel y el montaje de la aplicación con Vuetify y Vue Router.

```sh
npm run test:run
```

Las pruebas se ejecutan en `jsdom`. Vuetify se procesa con `server.deps.inline` para que sus hojas de estilo funcionen dentro de Vitest.

## Seguridad

### Auditoría de dependencias

```sh
npm run audit:prod
npm run audit:ci
```

- `audit:prod` debe reportar 0 vulnerabilidades.
- `audit:ci` falla ante vulnerabilidades altas o críticas.

Al momento de esta actualización quedan 5 avisos moderados en dependencias de desarrollo de `@vue/test-utils` y su cadena (`js-beautify`, `glob`, `minimatch`, `editorconfig`). No forman parte del bundle de producción y se revisan mediante Dependabot. El detalle y la justificación están en el ADR.

### Contenido del RSS

Las descripciones del feed se sanitizan con DOMPurify antes de renderizarse. Los enlaces externos se validan para aceptar solo `http` y `https`, y se abren con `rel="noopener noreferrer"`. No se debe renderizar contenido del RSS con `v-html` sin pasar por `src/utils/sanitize.js`.

### Cabeceras de Firebase Hosting

`firebase.json` define las siguientes cabeceras para todas las respuestas:

- `Content-Security-Policy` con allowlist para Google Analytics y la API del RSS.
- `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`.
- `Strict-Transport-Security` y `Cross-Origin-Opener-Policy`.

El bootstrap de Google Analytics vive en `public/gtag-init.js` para evitar scripts inline y permitir una CSP sin `unsafe-inline` en `script-src`. `style-src` sí admite `unsafe-inline` porque Vuetify aplica estilos dinámicos.

### Dependabot

`.github/dependabot.yml` revisa semanalmente las dependencias de npm y las GitHub Actions. Los cambios minor y patch se agrupan; los cambios de versión mayor se revisan de forma manual. No hay auto-merge.

## Despliegue

El sitio se publica en Firebase Hosting desde `dist/`.

- Cada push a `master` compila y despliega el canal `live` mediante `.github/workflows/firebase-hosting-merge.yml`.
- Cada Pull Request genera un preview channel mediante `.github/workflows/firebase-hosting-pull-request.yml`.
- `.github/workflows/ci.yml` ejecuta lint, formato, pruebas, build y auditorías en cada push y Pull Request.

Los workflows usan `npm ci`, Node desde `.nvmrc` y verifican la seguridad antes de desplegar.

Para desplegar manualmente:

```sh
npm ci
npm run build
npx firebase-tools deploy --only hosting
```

## Flujo de trabajo

- No se trabaja directamente sobre `master`.
- Las ramas usan los prefijos `feat/`, `fix/` o `chore/`.
- Los commits siguen Conventional Commits y se escriben en inglés.
- Todo Pull Request se abre contra `master` e incluye las secciones `Description`, `Changes` y `QA` en inglés.
- Cada funcionalidad o corrección incorpora sus pruebas en el mismo cambio.
- Se recomienda configurar la protección de `master` para exigir el workflow de CI antes de mergear.

## Documentación

- [`docs/adr/0001-actualizacion-stack-2026.md`](docs/adr/0001-actualizacion-stack-2026.md): decisiones, riesgos aceptados y seguimiento de la actualización.
