import { access } from 'node:fs/promises';
import { loadEnv } from 'vite';
import { z } from 'zod';
import { englishCvPath } from '../src/content/public-assets';
import { education, experience, profile, work } from '../src/content/portfolio';
import {
  educationSchema,
  experienceSchema,
  httpsUrl,
  profileSchema,
  workSchema,
} from '../src/content/schema';

const env = loadEnv('production', process.cwd(), '');
profileSchema.parse(profile);
educationSchema.parse(education);
for (const entry of experience) experienceSchema.parse(entry);
for (const entry of work) workSchema.parse(entry);
z.enum(['true', 'false', '']).optional().parse(env.VITE_SHOW_PHONE);
const ids = new Set();
for (const entry of [...experience, ...work]) {
  if (ids.has(entry.id)) throw new Error('Duplicate ID: ' + entry.id);
  ids.add(entry.id);
}
for (const entry of experience) {
  for (const id of entry.highlights ?? []) {
    if (!work.some((project) => project.id === id)) throw new Error('Unknown project: ' + id);
  }
}
const required = ['VITE_SITE_URL', 'VITE_GITHUB_REPO'];
const pending = required.filter((key) => !env[key]);
for (const key of [...required, 'VITE_GITHUB_PROFILE']) if (env[key]) httpsUrl.parse(env[key]);
for (const key of ['VITE_CV_EN', 'VITE_CV_FR', 'VITE_CV_AR']) {
  const path = env[key] || (key === 'VITE_CV_EN' ? englishCvPath : undefined);
  if (path) {
    if (!/^cv\/[a-zA-Z0-9._-]+\.pdf$/.test(path)) throw new Error('Invalid CV path: ' + key);
    await access('public/' + path);
  }
}
if (pending.length > 0) {
  const message = 'Pending release inputs: ' + pending.join(', ');
  if (env.CI_STRICT_PLACEHOLDERS === 'true') throw new Error(message);
  console.warn(message);
}
