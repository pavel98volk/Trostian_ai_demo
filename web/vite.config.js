import { defineConfig } from 'vite';
import textureConfig from './textures.config.mjs';
import { textureWebpPlugin } from './scripts/vite-plugin-texture-webp.mjs';

export default defineConfig({
  base: './',
  plugins: [textureWebpPlugin(textureConfig)],
  build: {
    outDir: 'dist',
    minify: 'esbuild',
    cssMinify: true,
    sourcemap: false,
  },
});
