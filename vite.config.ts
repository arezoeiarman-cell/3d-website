import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const isPreview = process.env.BASE44_PREVIEW_MODE === '1';
const sandboxHostDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    // The sandbox proxies the dev server through `<port>-<sandbox id>.<domain>`.
    allowedHosts: sandboxHostDomain
      ? ['localhost', '127.0.0.1', `.${sandboxHostDomain}`]
      : true,
    // HMR is served by the preview proxy on the public HTTPS origin.
    hmr: isPreview ? { protocol: 'wss', clientPort: 443 } : undefined,
    watch: { usePolling: isPreview },
  },
});
