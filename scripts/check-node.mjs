const [major, minor] = process.versions.node.split('.').map(Number);

if (major !== 22 || minor < 12) {
  console.error(
    'The portfolio requires Node.js 22.12 or newer in the Node 22 line. ' +
      'This terminal is using Node.js ' +
      process.versions.node +
      '. ' +
      'Switch to Node 22 and rerun the command. See README.md for setup.',
  );
  process.exitCode = 1;
}
