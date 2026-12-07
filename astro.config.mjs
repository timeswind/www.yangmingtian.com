// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://yangmingtian.com',
  output: 'server',
  trailingSlash: 'never',
  image: {
    // The site has no content images, so the /_image endpoint is replaced with a 404.
    service: { entrypoint: 'astro/assets/services/noop' },
    endpoint: { route: '/_image', entrypoint: './src/image-endpoint.ts' },
  },
  adapter: cloudflare({
    imageService: 'custom',
    platformProxy: {
      enabled: true,
    },
    sessionKVBindingName: 'SESSION',
  }),
});
