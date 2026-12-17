// The unified course is served directly from index.html on GitHub Pages.
// Keep this command useful for a local verification before publishing.
import {spawnSync} from 'node:child_process';
const check = spawnSync(process.execPath, ['tests/academy_test.mjs'], {
  cwd: new URL('.', import.meta.url),
  stdio: 'inherit'
});
if (check.error) throw check.error;
process.exitCode = check.status ?? 1;
