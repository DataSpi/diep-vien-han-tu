import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const chu = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/chu' }),
  schema: ({ image }) =>
    z.object({
      phon: z.string(),
      gian: z.string(),
      pinyin: z.string(),
      hanViet: z.string(),
      nghia: z.string(),
      tomTat: z.string(),
      video: z.url().optional(),
      hinh: z.array(z.object({ ten: z.string(), anh: image(), ghiChu: z.string(), nguon: z.url() })).default([]),
      // Các chữ cùng họ thanh phù, nhắc tới trong bài
      ho: z
        .array(
          z.object({
            phon: z.string(),
            gian: z.string(),
            pinyin: z.string(),
            hanViet: z.string(),
            nghia: z.string(),
            goiNghia: z.string(),
          }),
        )
        .default([]),
      nguon: z.array(z.object({ ten: z.string(), url: z.url() })).min(1),
    }),
});

export const collections = { chu };
