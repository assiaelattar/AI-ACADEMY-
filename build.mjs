import { mkdir, copyFile, cp, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await copyFile('index.html', 'dist/index.html');
await cp('assets', 'dist/assets', { recursive: true });
await cp('build', 'dist/build', { recursive: true });
console.log('Built Future Makers agency site in dist/');
