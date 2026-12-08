import { mkdir, copyFile, cp, rm } from 'node:fs/promises';
import { dirname } from 'node:path';
import trainingFiles from './training-files.json' with { type: 'json' };

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await copyFile('index.html', 'dist/index.html');
await cp('assets', 'dist/assets', { recursive: true });
await cp('build', 'dist/build', { recursive: true });
for (const [source, destination] of Object.entries(trainingFiles)) {
  if (!destination.startsWith('training/') || destination.includes('..')) throw new Error('Invalid training output path');
  await mkdir(dirname('dist/' + destination), { recursive: true });
  await copyFile(source, 'dist/' + destination);
}
console.log('Built Future Makers agency site in dist/');
