import { z } from 'zod';

export const contentInputSchema = z.object({
  id: z.string().uuid().optional(),
  coverMediaId: z.union([z.string().uuid(), z.literal('')]).optional().default(''),
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  type: z.enum(['place','experience','accommodation','restaurant','provider','guide','circuit','event','article']),
  categorySlug: z.string().trim().max(80).optional().default(''),
  status: z.enum(['draft','in_review','approved']).default('draft'),
  featured: z.boolean().default(false),
  zone: z.string().trim().max(160).optional().default(''),
  address: z.string().trim().max(250).optional().default(''),
  latitude: z.number().min(-90).max(90).nullable().optional(),
  longitude: z.number().min(-180).max(180).nullable().optional(),
  sourceUrl: z.string().url().max(500),
  nameFr: z.string().trim().min(2).max(160),
  summaryFr: z.string().trim().max(400).default(''),
  descriptionFr: z.string().max(20000).default(''),
  nameEn: z.string().trim().max(160).default(''),
  summaryEn: z.string().trim().max(400).default(''),
  descriptionEn: z.string().max(20000).default(''),
  seoTitleFr: z.string().trim().max(70).optional().default(''),
  seoDescriptionFr: z.string().trim().max(180).optional().default(''),
  seoTitleEn: z.string().trim().max(70).optional().default(''),
  seoDescriptionEn: z.string().trim().max(180).optional().default(''),
  phone: z.string().trim().max(60).optional().default(''),
  whatsapp: z.string().trim().max(60).optional().default(''),
  email: z.union([z.string().email(), z.literal('')]).optional().default(''),
  website: z.union([z.string().url(), z.literal('')]).optional().default(''),
});

export type ContentInput = z.infer<typeof contentInputSchema>;
