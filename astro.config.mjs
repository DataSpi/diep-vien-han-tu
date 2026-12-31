import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Gắn tên miền riêng thì đổi `site` và bỏ `base`.
export default defineConfig({
  site: 'https://dataspi.github.io',
  base: '/diep-vien-han-tu',
  trailingSlash: 'always',
  integrations: [mdx()],
});
