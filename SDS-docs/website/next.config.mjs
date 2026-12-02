import { fileURLToPath } from 'node:url';

export default {
  agentRules: false,
  experimental: { agentUpgrade: 'security' },
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
  poweredByHeader: false,
};
