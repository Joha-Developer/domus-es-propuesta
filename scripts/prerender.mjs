import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('Error: dist/index.html no existe. Ejecuta primero vite build.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(templatePath, 'utf8');

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function renderWithTitle(html, title) {
  const safeTitle = escapeHtml(title);
  if (/<title>[\s\S]*?<\/title>/i.test(html)) {
    return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  }
  return html.replace('</head>', `  <title>${safeTitle}</title>\n  </head>`);
}

function writeRouteHtml(routePath, title) {
  const cleanRoute = routePath.replace(/^\/+|\/+$/g, '');
  if (!cleanRoute) return;
  const targetDir = path.join(distDir, cleanRoute);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), renderWithTitle(templateHtml, title), 'utf8');
}

// 1. Extraer las 18 rutas de producto desde brasa.ts, babynap.ts y catalogLandings.ts
const productFiles = [
  path.join(rootDir, 'src/data/brasa.ts'),
  path.join(rootDir, 'src/data/babynap.ts'),
  path.join(rootDir, 'src/data/catalogLandings.ts'),
];

const productRoutes = [];
const productPattern = /id:\s*'([a-z0-9-]+)',\s*\n\s*seoTitle:\s*'([^']+)'/g;
for (const file of productFiles) {
  const content = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = productPattern.exec(content)) !== null) {
    productRoutes.push({ route: `/${match[1]}`, title: match[2] });
  }
}

// 2. Extraer las 10 categorías desde catalog.ts
const catalogContent = fs.readFileSync(path.join(rootDir, 'src/data/catalog.ts'), 'utf8');
const categoryRoutes = [];
const categoryPattern = /slug:\s*'([a-z0-9-]+)',\s*\n\s*label:\s*'([^']+)'/g;
let catMatch;
while ((catMatch = categoryPattern.exec(catalogContent)) !== null) {
  categoryRoutes.push({
    route: `/categoria/${catMatch[1]}`,
    title: `${catMatch[2]} — Domus-ES`,
  });
}

// 3. Extraer las 9 páginas legales / atención al cliente desde infoPages.ts
const infoContent = fs.readFileSync(path.join(rootDir, 'src/data/infoPages.ts'), 'utf8');
const infoRoutes = [];
const infoPattern = /route:\s*'(\/[a-z0-9-]+)',[\s\S]*?seoTitle:\s*'([^']+)'/g;
let infoMatch;
while ((infoMatch = infoPattern.exec(infoContent)) !== null) {
  infoRoutes.push({
    route: infoMatch[1],
    title: infoMatch[2],
  });
}

const staticRoutes = [
  { route: '/catalogo', title: 'Catálogo completo | Domus-ES' },
];

const allRoutes = [...staticRoutes, ...productRoutes, ...categoryRoutes, ...infoRoutes];

for (const entry of allRoutes) {
  writeRouteHtml(entry.route, entry.title);
}

// 4. Generar dist/404.html y dist/.nojekyll
fs.writeFileSync(
  path.join(distDir, '404.html'),
  renderWithTitle(templateHtml, 'Página no encontrada (404) — Domus-ES'),
  'utf8'
);
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

console.log(
  `Pre-renderizado completado: ${allRoutes.length} rutas (${staticRoutes.length} catálogo, ${productRoutes.length} productos, ${categoryRoutes.length} categorías, ${infoRoutes.length} legales/ayuda) + 404.html + .nojekyll.`
);
