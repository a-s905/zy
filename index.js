import { readFile, stat } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Local Wallpaper Engine subscription used as the intro backdrop on this machine.
// Override with the row config `mediaPath`; when the file is absent the Client
// falls back to the built-in original illustration. The asset is never copied
// into the package or uploaded.
const DEFAULT_MEDIA = 'D:\\Steam\\steamapps\\workshop\\content\\431960\\3161756441\\preview.gif';

const TYPES = {
  '.gif': 'image/gif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

export const inject = ['webServer'];

// Optional private override, never committed: media.local.json next to this file.
function localMediaPath() {
  try {
    const here = path.dirname(fileURLToPath(import.meta.url));
    const raw = JSON.parse(readFileSync(path.join(here, 'media.local.json'), 'utf8'));
    return typeof raw.mediaPath === 'string' ? raw.mediaPath.trim() : '';
  } catch {
    return '';
  }
}

export function apply(ctx, config = {}) {
  const configured = typeof config.mediaPath === 'string' ? config.mediaPath.trim() : '';
  const file = configured || localMediaPath() || DEFAULT_MEDIA;
  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: '/xlnv-media/scene',
    async resource() {
      try {
        const info = await stat(file);
        if (!info.isFile()) return new Response(null, { status: 404 });
        const data = await readFile(file);
        const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
        return new Response(data, {
          headers: {
            'Content-Type': type,
            'Content-Length': String(data.length),
            'Cache-Control': 'no-store',
          },
        });
      } catch {
        return new Response(null, { status: 404 });
      }
    },
  }));
}
