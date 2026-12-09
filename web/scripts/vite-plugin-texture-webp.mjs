import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const VIRTUAL_ID = 'virtual:texture-assets';
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_ID}`;

function toWebpName(filename) {
  return filename.replace(/\.(png|jpe?g)$/i, '.webp');
}

async function encodeToWebpBuffer(srcPath, cfg, isBuild) {
  let pipeline = sharp(srcPath);
  if (cfg.stripAlpha) {
    // removeAlpha() drops the alpha channel directly without premultiplying/blending RGB
    pipeline = pipeline.removeAlpha();
  }
  const lossless = Boolean(cfg.lossless);
  const nearLossless = Boolean(cfg.nearLossless);
  const quality = cfg.quality ?? (lossless ? 100 : 85);
  const effort = cfg.effort ?? (isBuild ? 6 : 4);

  return pipeline
    .webp({
      lossless,
      nearLossless,
      quality,
      smartSubsample: Boolean(cfg.smartSubsample),
      effort,
    })
    .toBuffer();
}

function formatKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

/**
 * Vite plugin that converts configured `public/assets/` textures to WebP
 * on demand during `vite dev` and during `vite build` (`closeBundle`),
 * exposing resolved filenames via `virtual:texture-assets`.
 */
export function textureWebpPlugin(textureConfig = {}) {
  let resolvedConfig = null;
  const devCache = new Map();

  return {
    name: 'trostian-texture-webp',

    configResolved(config) {
      resolvedConfig = config;
    },

    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
      return null;
    },

    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return null;
      const mapping = {};
      for (const [origName, cfg] of Object.entries(textureConfig)) {
        mapping[origName] = cfg?.webp ? toWebpName(origName) : origName;
      }
      return [
        `export const TEXTURE_FILES = ${JSON.stringify(mapping, null, 2)};`,
        `export function resolveTextureAsset(name) { return TEXTURE_FILES[name] ?? name; }`,
      ].join('\n');
    },

    configureServer(server) {
      const webpLookup = new Map();
      for (const [origName, cfg] of Object.entries(textureConfig)) {
        if (cfg?.webp) {
          webpLookup.set(toWebpName(origName), { origName, cfg });
        }
      }
      if (webpLookup.size === 0) return;

      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          next();
          return;
        }
        const urlPath = (req.url || '').split('?')[0];
        const marker = '/assets/';
        const markerIdx = urlPath.lastIndexOf(marker);
        if (markerIdx === -1) {
          next();
          return;
        }
        const reqName = urlPath.slice(markerIdx + marker.length);
        const entry = webpLookup.get(reqName);
        if (!entry) {
          next();
          return;
        }

        const publicDir = server.config.publicDir;
        const srcPath = path.join(publicDir, 'assets', entry.origName);
        if (!fs.existsSync(srcPath)) {
          next();
          return;
        }

        try {
          const stat = fs.statSync(srcPath);
          const cacheKey = `${reqName}:${stat.mtimeMs}:${stat.size}`;
          let buf = devCache.get(cacheKey);
          if (!buf) {
            for (const key of devCache.keys()) {
              if (key.startsWith(`${reqName}:`)) devCache.delete(key);
            }
            buf = await encodeToWebpBuffer(srcPath, entry.cfg, false);
            devCache.set(cacheKey, buf);
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'image/webp');
          res.setHeader('Content-Length', buf.length);
          res.setHeader('Cache-Control', 'no-cache');
          if (req.method === 'HEAD') {
            res.end();
          } else {
            res.end(buf);
          }
        } catch (err) {
          next(err);
        }
      });
    },

    async closeBundle() {
      if (!resolvedConfig || resolvedConfig.command !== 'build') return;

      const publicDir = resolvedConfig.publicDir || path.resolve(resolvedConfig.root, 'public');
      const outDir = path.resolve(resolvedConfig.root, resolvedConfig.build.outDir);
      const outAssetsDir = path.join(outDir, 'assets');

      let totalOrigBytes = 0;
      let totalOutBytes = 0;

      for (const [origName, cfg] of Object.entries(textureConfig)) {
        const srcPath = path.join(publicDir, 'assets', origName);
        if (!fs.existsSync(srcPath)) {
          console.warn(`[TEXTURE-WEBP] Missing source texture: ${srcPath}`);
          continue;
        }

        const origBytes = fs.statSync(srcPath).size;
        totalOrigBytes += origBytes;

        if (cfg?.webp) {
          const webpName = toWebpName(origName);
          const buf = await encodeToWebpBuffer(srcPath, cfg, true);
          fs.mkdirSync(outAssetsDir, { recursive: true });
          fs.writeFileSync(path.join(outAssetsDir, webpName), buf);

          const copiedOrigPath = path.join(outAssetsDir, origName);
          if (fs.existsSync(copiedOrigPath)) {
            fs.unlinkSync(copiedOrigPath);
          }

          const outBytes = buf.length;
          totalOutBytes += outBytes;
          const pct = origBytes > 0 ? (((outBytes - origBytes) / origBytes) * 100).toFixed(1) : '0.0';
          const modeLabel = cfg.lossless
            ? 'lossless'
            : `q=${cfg.quality ?? 85}${cfg.stripAlpha ? ', no-alpha' : ''}`;
          console.log(
            `[TEXTURE-WEBP] ${origName} -> ${webpName} (${formatKb(origBytes)} -> ${formatKb(outBytes)}, ${pct}%, ${modeLabel})`
          );
        } else {
          totalOutBytes += origBytes;
          console.log(`[TEXTURE-WEBP] ${origName} (kept original, ${formatKb(origBytes)})`);
        }
      }

      const totalSaved = totalOrigBytes - totalOutBytes;
      const totalPct = totalOrigBytes > 0 ? ((totalSaved / totalOrigBytes) * 100).toFixed(1) : '0.0';
      console.log(
        `[TEXTURE-WEBP] Total: ${formatKb(totalOrigBytes)} -> ${formatKb(totalOutBytes)} (-${formatKb(totalSaved)}, -${totalPct}%)`
      );
    },
  };
}
