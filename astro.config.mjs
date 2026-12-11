// @ts-check
import { defineConfig } from 'astro/config';

// SITE and BASE are set by the GitHub Pages workflow.
// For a user site (username.github.io) BASE is "/"; for a project site it is "/<repo>/".
export default defineConfig({
  site: process.env.SITE || 'https://example.github.io',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
  build: { format: process.env.BUILD_FORMAT === 'file' ? 'file' : 'directory' },
});
