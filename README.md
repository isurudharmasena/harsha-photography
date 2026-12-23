# Harsha Photography — Portfolio Website

Photography portfolio for **Harsha Photography** (Isuru Dharmasena · Winnipeg, Manitoba), built with React, Vite, and Tailwind CSS and configured for automatic deployment on **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev
```

## Updating Content & Photos

- Edit `src/data/portfolioData.js` to add/remove photos, update categories, edit bio/contact copy, or change session descriptions.
- To host your own high-res images directly in this repository, place them in `public/images/` and reference them as `./images/your-photo.jpg`.

## Deploying & Updating on GitHub Pages

Every push to the `main` branch automatically triggers `.github/workflows/deploy.yml`, which builds `dist/` and publishes it to GitHub Pages.

To update your live site after making edits:

```bash
git add .
git commit -m "Update portfolio photos"
git push
```

GitHub Actions will rebuild and republish your site automatically within ~1 minute.
