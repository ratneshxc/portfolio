import { describe, expect, it } from 'vitest';
import {
  educationSchema,
  experienceSchema,
  httpsUrl,
  idSchema,
  periodSchema,
  profileSchema,
  workSchema,
} from './schema';
import { education, experience, profile, work } from './portfolio';

describe('publication content', () => {
  it('uses unique, valid IDs and monthly date ranges', () => {
    const ids = [...experience, ...work].map((entry) => {
      expect(periodSchema.safeParse(entry).success).toBe(true);
      return idSchema.parse(entry.id);
    });
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('rejects reversed periods and non-public URL schemes', () => {
    expect(periodSchema.safeParse({ start: '2025-02-01', end: '2024-02-01' }).success).toBe(false);
    expect(httpsUrl.safeParse('http://example.org').success).toBe(false);
  });

  it('maps each timeline highlight to a selected-work card', () => {
    for (const role of experience)
      for (const id of role.highlights ?? []) {
        expect(work.find((entry) => entry.id === id)?.achievements.length).toBeGreaterThan(0);
      }
  });
});

it('validates the public profile and confidential work records', () => {
  expect(profileSchema.safeParse(profile).success).toBe(true);
  expect(profileSchema.safeParse({ ...profile, github: 'not a URL' }).success).toBe(false);
  expect(educationSchema.safeParse(education).success).toBe(true);
  for (const entry of experience) expect(experienceSchema.safeParse(entry).success).toBe(true);
  for (const entry of work) {
    expect(workSchema.safeParse(entry).success).toBe(true);
    expect(workSchema.safeParse({ ...entry, publicUrl: 'https://example.org' }).success).toBe(
      false,
    );
  }
});
