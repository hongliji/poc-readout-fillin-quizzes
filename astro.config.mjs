import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

function resolvePagesConfig() {
  const explicitSite = process.env.ASTRO_SITE_URL?.trim();
  const explicitBase = process.env.ASTRO_BASE_PATH?.trim();

  // 1. Explicit env overrides (e.g. from actions/configure-pages or manual build)
  if (explicitBase) {
    return {
      site: explicitSite || undefined,
      base: explicitBase.startsWith('/') ? explicitBase : `/${explicitBase}`,
    };
  }
  if (explicitSite) {
    return {
      site: explicitSite,
      base: '/',
    };
  }

  // 2. Automatic GitHub Actions detection via GITHUB_REPOSITORY ("owner/repo")
  const repoFull = process.env.GITHUB_REPOSITORY?.trim();
  if (repoFull && repoFull.includes('/')) {
    const [owner, repo] = repoFull.split('/');
    const isRootPagesRepo =
      repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;
    return {
      site: `https://${owner}.github.io`,
      base: isRootPagesRepo ? '/' : `/${repo}`,
    };
  }

  // 3. Local dev/build fallback
  return {
    site: undefined,
    base: '/',
  };
}

const { site, base } = resolvePagesConfig();

export default defineConfig({
  output: 'static',
  ...(site ? { site } : {}),
  base,
  vite: {
    plugins: [tailwindcss()],
  },
});
