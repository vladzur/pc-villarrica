# ADR 0001: Actualización del stack y endurecimiento de seguridad

- Estado: Aceptado
- Fecha: 2026-12-03
- Alcance: dependencias, toolchain, pruebas, seguridad de la aplicación y CI/CD

## Contexto

El sitio usaba Vue 3.4, Vuetify 3.6, Vite 5 y ESLint 8. La auditoría de dependencias reportaba 16 vulnerabilidades: 1 crítica, 12 altas y 3 moderadas, incluidas vulnerabilidades directas en `vite` y `vue`. Además, el proyecto no tenía pruebas automatizadas, no ejecutaba controles de seguridad en CI y renderizaba HTML externo del RSS con `v-html` sin sanitización.

El objetivo es reducir el riesgo de seguridad, salir de versiones con soporte limitado y dejar una base mantenible para incorporar nuevos features.

## Decisión

1. Actualizar a las últimas versiones mayores disponibles:
   - Vue 3.5.47
   - Vuetify 4.3.6
   - Vue Router 5.6.1
   - Vite 8.4.1
   - ESLint 10.16.0
   - Vitest 5.1.2
2. No migrar a TypeScript en este cambio; se mantiene JavaScript para reducir el alcance y el riesgo de la actualización.
3. Eliminar Pinia y el store de ejemplo, porque no tenían uso. Se puede reintroducir cuando exista estado global real.
4. Incorporar Vitest, Vue Test Utils y jsdom con pruebas de sanitización, servicio de noticias, composable, vistas y montaje de la aplicación.
5. Sanitizar el HTML del RSS con DOMPurify y validar los enlaces externos.
6. Añadir cabeceras de seguridad en Firebase Hosting y externalizar el bootstrap de Google Analytics para eliminar scripts inline.
7. Añadir CI con lint, formato, pruebas, build y auditorías, además de Dependabot para npm y GitHub Actions.

## Consecuencias

### Positivas

- Se eliminan todas las vulnerabilidades altas y críticas.
- Las dependencias de producción quedan con 0 vulnerabilidades.
- El contenido no confiable del RSS ya no se renderiza sin sanitizar.
- La CSP reduce la superficie de ejecución de scripts.
- Hay una suite de pruebas que protege la carga de noticias y el montaje de la aplicación.
- CI y Dependabot permiten detectar regresiones y actualizaciones de forma continua.

### Costos y cambios visibles

- Vuetify 4 cambia tipografía, breakpoints, grid y el estilo por defecto de los botones. Se adaptaron las clases `text-h*` y se restauró el tema claro y las mayúsculas de los botones.
- Vuetify 4 eliminó el reset universal; se añadió un reset mínimo en `src/assets/main.css`.
- Vite 8 usa Rolldown y Oxc en lugar de esbuild y Rollup. La configuración del proyecto es mínima y el build fue validado.
- Vue Router 5 incorpora las utilidades de enrutamiento por archivos, pero el proyecto usa rutas manuales y no requiere cambios de API.

## Riesgos aceptados

- **5 vulnerabilidades moderadas de desarrollo:** provienen de `@vue/test-utils` y su cadena (`js-beautify`, `glob`, `minimatch`, `editorconfig`). No afectan al bundle de producción. No se fuerzan `overrides` para evitar roturas en las pruebas; Dependabot las revisa.
- **`style-src 'unsafe-inline'`:** es necesario por los estilos dinámicos de Vuetify. No se habilita `unsafe-inline` para scripts.
- **`img-src https:`:** permite imágenes remotas del RSS y de Google Analytics. El riesgo se limita a la carga de imágenes.
- **Dependencia de rss2json:** el feed se consume mediante un servicio de terceros. Si falla, la vista muestra un error y permite reintentar. Un proxy propio queda como mejora futura.
- **Sanitización selectiva:** algunas descripciones del RSS pueden perder formato al eliminar etiquetas no permitidas. Se prioriza la seguridad.

## Seguimiento

- Evaluar la migración a TypeScript en un cambio independiente.
- Revisar si `@vue/test-utils` publica una versión que elimine los avisos moderados de desarrollo.
- Evaluar el reemplazo de `@mdi/font` por iconos SVG para reducir el tamaño del bundle.
- Evaluar un proxy propio para el RSS y una política de privacidad para Google Analytics.
- Incorporar umbrales de cobertura cuando la suite tenga más recorrido.
