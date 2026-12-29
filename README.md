# PAOL Website

Sitio estático en inglés para Predictive Analytics and Optimization Lab, Universidad de Chile. Implementación mínima de Astro con TypeScript estricto, CSS propio y Content Collections. No requiere servicios de pago.

## Requisitos y ejecución

Node.js 24.24.0 LTS y npm (Astro 7.5.1 requiere Node >=22.23.4). Git 2.53.0 fue detectado. Como Node no estaba instalado en PATH, se descargó una distribución portable oficial en `.tools/` y se verificó su SHA-256 contra el manifiesto oficial. Esta carpeta es local y está ignorada.

En PowerShell, desde esta carpeta:

```powershell
# Solo si se usa el runtime portable de este workspace:
$env:Path = "$PWD\.tools\node-v24.24.0-win-x64;$env:Path"
$env:ASTRO_TELEMETRY_DISABLED = '1'
npm.cmd ci
npm.cmd run dev
```

Abrir http://localhost:4321/. Para detener, Ctrl+C. En una nueva computadora instalar Node LTS compatible y omitir la línea de PATH.

```powershell
npm.cmd run check
npm.cmd run build
node scripts/check-output.mjs
npm.cmd run preview
```

Preview sirve `dist/` normalmente en http://localhost:4321/. La consola informa el puerto real si está ocupado.

## Estructura

- `src/content.config.ts`: loaders y esquemas Zod.
- `src/content/{people,publications,projects,news}/`: un Markdown por entrada.
- `src/components/`: Header, Navigation, Footer, Hero, tarjetas, enlaces, SEO, encabezados y estados vacíos.
- `src/layouts/`: documento HTML común.
- `src/pages/`: Home, People, Research, Publications, News, Contact y 404. Noticias con ruta dinámica estática.
- `src/styles/global.css`: variables, estilos compartidos y responsive.
- `src/utils/site.ts`: identidad, navegación y roles.
- `public/images/{team,research,news,logos}/`, `public/documents/`: recursos locales.
- `.github/workflows/deploy.yml`: compilación, validación y despliegue manual.
- `CONTENT_STATUS.md`: procedencia y pendientes editoriales.

## Editar contenido

Copiar `template.md` de la colección correspondiente a un nombre descriptivo, reemplazar todos los placeholders y fechas, y cambiar `draft: true` a `false` solo tras verificar los datos. El archivo de plantilla original permanece como borrador. No hay contenido académico ficticio publicado.

- **Integrante**: `name`, `role`, `position`, `interests`; opcionales `email`, `photo`, `links`, `order`. Los roles permitidos están en el esquema. `photo` usa una ruta como `/images/team/nombre.webp`; obtener permiso antes. `links` contiene objetos `label` y `url`, con etiquetas Google Scholar, ORCID, GitHub, LinkedIn o Website.
- **Publicación**: `title`, `authors` (lista en orden), `venue`, `year`; opcionales `doi` sin prefijo URL, `pdf` y `code` como URLs completas. Se agrupan automáticamente por año descendente.
- **Proyecto**: `title`, `summary`, `status` (`active` o `completed`), `featured`, listas `funding` y `collaborators`, `url` opcional. `featured: true` lo incluye en Home.
- **Noticia**: `title`, `summary`, `date` ISO, `category` y cuerpo Markdown. Categorías: Lab news, Conference, Publication, People, Academic activity. El nombre de archivo determina `/news/nombre/`; evitar espacios. Se ordenan por fecha descendente.

Los cuerpos Markdown se muestran en el detalle de noticias. En personas, publicaciones y proyectos se muestran los campos estructurados. `locale` admite `en` y `es`; hoy las páginas solo muestran inglés. Para incorporar español: añadir `es` a Astro i18n, crear rutas `/es/`, traducir navegación/textos y filtrar por `es`; no se incluye un selector de idioma inactivo.

Para añadir líneas de investigación específicas, reemplazar la sección provisional de Research por una colección adicional cuando exista contenido aprobado. Los cuatro tipos de contenido solicitados ya se administran sin modificar componentes.

## Diseño y recursos

Modificar colores en `:root` de `src/styles/global.css`; `--font` y `--serif` controlan las tipografías. Se usan fuentes del sistema, sin solicitudes externas. Header muestra el logo PAOL aportado por el usuario en `public/images/logos/Logo_PAOL.jpeg`; Footer conserva la marca tipográfica. Añadir logos aprobados en `public/images/logos/`, reemplazar esa marca y proporcionar texto alternativo y dimensiones. No se descargaron imágenes de terceros. El gráfico de portada es SVG original decorativo, sin dependencia externa.

## Git y publicación, después de aprobar el resultado local

Repositorio local en rama `main`, remoto `origin` configurado como https://github.com/PAOL-University-of-Chile/paol-university-of-chile.github.io.git. Se verificó vacío mediante `git ls-remote` antes de crear archivos. No se realizó commit, push ni modificación remota.

Tras aprobación explícita y revisión de `git diff`/`git status`:

```powershell
git add .
git commit -m "Build initial PAOL website"
git push -u origin main
```

En GitHub, una persona autorizada selecciona Settings → Pages → Source: GitHub Actions. Después ejecuta manualmente “Build and deploy PAOL” en Actions. El workflow solo tiene `workflow_dispatch`: subir código por sí solo no publica. No usa configure-pages ni cambia settings automáticamente. Para futuras actualizaciones repetir validación, commit, push y ejecución manual con aprobación correspondiente.

`site` apunta al dominio final y `base: '/'` porque es un sitio de organización, sin subdirectorio de repositorio. El workflow usa npm ci y el lockfile para reproducibilidad, valida tipos, genera dist y usa acciones oficiales de GitHub para artefactos y despliegue.

## Otra cuenta autorizada

La organización debe conceder permisos de escritura a la nueva cuenta y permisos de despliegue al entorno github-pages si aplica. Clonar el mismo remoto, autenticarse mediante Git Credential Manager o SSH y configurar nombre/correo **locales** con `git config user.name` y `git config user.email`. No guardar tokens en archivos. Instalar Node, ejecutar npm ci y seguir el mismo flujo de revisión. No cambiar origin al repositorio personal ni sustituir el dominio institucional.

## Referencias técnicas

- https://docs.astro.build/en/install-and-setup/
- https://docs.astro.build/en/guides/content-collections/
- https://docs.astro.build/en/guides/deploy/github/
- https://nodejs.org/dist/v24.24.0/SHASUMS256.txt

La versión de Astro se consultó en el registro oficial npm y quedó fijada en package.json. Ver resultados y límites de comprobación en VALIDATION.md.
