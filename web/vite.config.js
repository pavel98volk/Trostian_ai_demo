import { defineConfig } from 'vite';
import textureConfig from './textures.config.mjs';
import { textureWebpPlugin } from './scripts/vite-plugin-texture-webp.mjs';
import { binaryAssetsPlugin } from './scripts/vite-plugin-binary-assets.mjs';

export default defineConfig({
  base: './',
  plugins: [textureWebpPlugin(textureConfig), binaryAssetsPlugin()],
  build: {
    outDir: 'dist',
    minify: 'esbuild',
    cssMinify: true,
    sourcemap: false,
  },
});
