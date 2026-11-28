import { z } from 'zod';

const month = z.iso.date().refine((value) => value.endsWith('-01'));
export const periodSchema = z
  .object({ start: month, end: month.nullable() })
  .refine(({ start, end }) => end === null || end >= start, 'End must follow start');
export const idSchema = z.string().regex(/^[a-z][a-z0-9-]*$/);
export const httpsUrl = z.url({ protocol: /^https$/ });

export const profileSchema = z
  .object({
    name: z.string().min(1),
    city: z.string().min(1),
    country: z.string().min(1),
    email: z.email(),
    phone: z.string().regex(/^\+[0-9 ]+$/),
    linkedin: httpsUrl,
    years: z.number().int().positive(),
    team: z.number().int().positive(),
    peak: z.number().int().positive(),
    onboarding: z.string().regex(/^\d+–\d+$/),
    onboardingTarget: z.number().int().positive(),
    deliveryWeeks: z.number().int().positive(),
    deliveryDays: z.string().regex(/^\d+–\d+$/),
  })
  .refine(({ peak, team }) => peak >= team, 'Peak team size cannot be lower than current size');

export const experienceSchema = z
  .object({
    id: idSchema,
    employer: z.string().min(1),
    highlights: z.array(idSchema).optional(),
  })
  .and(periodSchema);

export const workSchema = z
  .object({
    id: idSchema,
    title: z.string().min(1),
    confidential: z.literal(true),
    publicUrl: z.never().optional(),
  })
  .and(periodSchema);

export const educationSchema = z
  .object({
    institution: z.string().min(1),
    title: z.string().min(1),
    start: z.number().int(),
    end: z.number().int(),
  })
  .refine(({ start, end }) => end >= start, 'Education dates are reversed');
