import fs from 'node:fs';

const src = fs.readFileSync('creovibe-liquid-glass-storyarc-web.html', 'utf8');

const css = [...src.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n');
const scripts = [...src.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const body = src
  .match(/<body[^>]*>([\s\S]*)<\/body>/)[1]
  .replace(/<script>[\s\S]*?<\/script>/g, '');

fs.mkdirSync('src/styles', { recursive: true });
fs.mkdirSync('src/scripts', { recursive: true });

fs.writeFileSync('src/styles/global.css', css);
fs.writeFileSync('src/scripts/site.js', scripts.join('\n\n'));
fs.writeFileSync(
  'src/pages/index.astro',
  `---\nimport Base from '../layouts/Base.astro';\n---\n<Base>\n${body}\n</Base>\n`
);
console.log('Done: CSS, JS, and page markup split.');