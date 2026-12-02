import { readFile, readdir } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const assets = new URL('../dist/assets/', import.meta.url);
const files = await readdir(assets);
for (const [extension, limit] of [
  ['.js', 150000],
  ['.css', 30000],
]) {
  const compressed = await Promise.all(
    files
      .filter((name) => name.endsWith(extension) && !name.startsWith('posthog-client-'))
      .map(async (name) => gzipSync(await readFile(new URL(name, assets))).length),
  );
  const size = compressed.reduce((total, length) => total + length, 0);
  console.log(extension + ': ' + size + ' bytes gzip (budget ' + limit + ')');
  if (!size || size > limit) process.exitCode = 1;
}
