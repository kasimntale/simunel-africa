import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'simunel-static-preview',
        configurePreviewServer(server) {
          const output = path.resolve(server.config.root, server.config.build.outDir);
          server.middlewares.use((request, response, next) => {
            if (!['GET', 'HEAD'].includes(request.method ?? '')) return next();
            const pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
            if (/\.[^/]+$/.test(pathname)) return next();
            const page = path.join(output, pathname, 'index.html');
            const found = page.startsWith(output + path.sep) && existsSync(page);
            const file = found ? page : path.join(output, '404.html');
            if (!existsSync(file)) return next();
            response.statusCode = found ? 200 : 404;
            response.setHeader('Content-Type', 'text/html; charset=utf-8');
            response.end(request.method === 'HEAD' ? undefined : readFileSync(file));
          });
        },
      },
    ],
    resolve: { alias: { '@': path.resolve(process.cwd(), '.') } },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
