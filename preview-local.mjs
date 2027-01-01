// Local-only preview. Keep the compressed recordings out of the release directory.
import { cp, copyFile, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const out = '.local-preview';
const sources = { Water_Game: 'River', Cloak: 'Camouflage', Blue: 'BlueVFX' };
await cp('dist', out, { recursive: true });
const videos = new Set();
for (const path of await readdir('dist', { recursive: true })) {
  if (!path.endsWith('.html')) continue;
  const html = await readFile(join('dist', path), 'utf8');
  const local = html.replace(/https:\/\/video\.milespeng\.com\/(\w+)\.mp4/g, (_, id) => {
    const file = (sources[id] || id) + '.mp4';
    videos.add(file);
    return '/video/' + file;
  });
  await writeFile(join(out, path), local);
}
for (const file of videos) {
  const folder = file.endsWith('_v2.mp4') ? 'web_v2' : 'compressed';
  await copyFile(join('../Document/Video', folder, file), join(out, 'video', file));
}
