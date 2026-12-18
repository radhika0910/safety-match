import { build } from 'esbuild';
import { existsSync } from 'node:fs';
import { cp, mkdir, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist');
await build({
  entryPoints: { app: 'src/main.js', scene: 'src/scene.js', styles: 'src/styles.css' },
  bundle: true, minify: true, format: 'iife', target: ['es2022'], outdir: 'dist',
  assetNames: 'fonts/[name]',
  loader: { '.woff2': 'dataurl' }, logLevel: 'warning',
});
await cp('index.html', 'dist/index.html');
if (existsSync('public')) {
  await cp('public', 'dist', { recursive: true });
}
console.log('Built into dist/');
