import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist/client', { recursive: true });
await mkdir('dist/server', { recursive: true });
for (const file of ['index.html', 'styles.css', 'script.js', 'og.png']) {
  try { await cp(file, `dist/client/${file}`); } catch (error) { if (file !== 'og.png') throw error; }
}
await writeFile('dist/server/index.js', `export default { async fetch(request, env) { return env.ASSETS.fetch(request); } };\n`);
await mkdir('dist/.openai', { recursive: true });
await writeFile('dist/.openai/hosting.json', JSON.stringify({ assets: { directory: './client' } }, null, 2));
