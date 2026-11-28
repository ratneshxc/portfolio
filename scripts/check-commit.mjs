import { readFile } from 'node:fs/promises';
const [, , file] = process.argv;
const message = await readFile(file, 'utf8');
if (
  !/^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([^)]+\))?!?: \S/.test(message)
) {
  console.error('Use a Conventional Commit subject, for example docs: update CV links');
  process.exitCode = 1;
}
