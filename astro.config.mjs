import { defineConfig } from 'astro/config';

export default defineConfig({
  trailingSlash: 'always',
  // 部署到 Cloudflare Pages 时改成你的正式域名
  site: 'https://maxpeng.pages.dev',
});
