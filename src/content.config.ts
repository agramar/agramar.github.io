import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    category: z.string().default('General'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const platforms = ['iOS', 'Android', 'Web', 'macOS', 'Windows', 'Linux', 'CLI'] as const;
export const statusLabel = { live: '출시', beta: '베타', wip: '개발 중', archived: '종료' } as const;

const apps = defineCollection({
  // 앱 하나 = 폴더 하나: src/content/apps/<slug>/index.md (+ 이미지 파일)
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/apps', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      category: z.string().default('기타'),
      icon: image().optional(),
      screenshots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      platforms: z.array(z.enum(platforms)).default([]),
      status: z.enum(['live', 'beta', 'wip', 'archived']).default('live'),
      stack: z.array(z.string()).default([]),
      links: z
        .object({
          // 이 사이트의 public/ 에 넣은 앱은 '/tetris/' 처럼 사이트 안 경로로 적습니다.
          web: z.union([z.url(), z.string().regex(/^\/(?!\/)/)]).optional(),
          appStore: z.url().optional(),
          playStore: z.url().optional(),
          download: z.url().optional(),
          github: z.url().optional(),
        })
        .default({}),
      date: z.coerce.date(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog, apps };
