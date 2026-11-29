import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

const releaseInputs = {
  VITE_SITE_URL: '',
  VITE_GITHUB_PROFILE: '',
  VITE_GITHUB_REPO: '',
  VITE_CV_EN: '',
  VITE_CV_FR: '',
  VITE_CV_AR: '',
};

function checkContent(strict: boolean) {
  return spawnSync(process.execPath, ['--import', 'tsx', 'scripts/check-content.ts'], {
    encoding: 'utf8',
    env: { ...process.env, ...releaseInputs, CI_STRICT_PLACEHOLDERS: String(strict) },
  });
}

describe('release content checks', () => {
  it('reports pending release assets during preview', () => {
    const result = checkContent(false);
    expect(result.status).toBe(0);
    expect(result.stderr).toContain('Pending release inputs');
  });

  it('rejects a release with incomplete public assets', () => {
    const result = checkContent(true);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('VITE_GITHUB_REPO');
  });
});
