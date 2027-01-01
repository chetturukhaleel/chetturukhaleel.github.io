# Chetturu Khaleel — AI Creative

Static portfolio built with Astro and Node 24. Run `npm ci`, `npm run check` and `npm run build`. GitHub Actions builds and deploys the static output to GitHub Pages. The site URL is configured in `astro.config.mjs`; Amplify configuration is retained for a future hosting migration.

Public media resides in `public/media`. Add an asset only after publication rights, required attribution and any audio, performer or third-party rights are established. Update the explicit allowlist in `src/lib/media.mjs` when adding an approved asset. Video is loaded on demand; its poster and video file must both be present. Re-run content, accessibility, security and browser checks before deploying any media change.
