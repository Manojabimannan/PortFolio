# Manoj A — Cinematic Tech Portfolio

Avatar / Avengers-inspired 3D cinematic portfolio with voiceover, separate project URLs, JSON API, and LinkedIn marquee assets.

## Quick Start

```bash
cd C:\Users\manoj\Downloads\manoj-cinematic-portfolio
python -m http.server 5500
```

Open: **http://localhost:5500**

## What's Included

| Feature | Details |
|---------|---------|
| **3D Cinematic Background** | Three.js particle field + holographic rings (mouse-reactive) |
| **AI Voiceover** | Browser speech synthesis — click "Cinematic Voiceover" |
| **Separate Project URLs** | `/projects/mysaleza.html`, `/projects/experthealth.html`, `/projects/nexuserp.html` |
| **Versatile JSON API** | `/api/portfolio.json`, `/api/projects.json`, `/api/projects/{slug}.json` |
| **LinkedIn Marquee** | `assets/linkedin-marquee.png` — upload to LinkedIn Profile → Add profile section → Recommended → Background |
| **Cinematic Avatar** | `assets/profile-cinematic.png` |

## LinkedIn Marquee Upload

1. Go to LinkedIn → Profile → **Add profile section** → **Recommended** → **Add a background photo**
2. Upload `assets/linkedin-marquee.png`
3. Recommended size: **1584 × 396 px**

## Deploy Options

- **GitHub Pages** — push folder, enable Pages on `main`
- **Netlify / Vercel** — drag-and-drop the folder
- **AWS S3 + CloudFront** — static hosting

## API Usage (for integrations)

```bash
curl http://localhost:5500/api/portfolio.json
curl http://localhost:5500/api/projects.json
curl http://localhost:5500/api/projects/mysaleza.json
```

Any frontend, mobile app, or AI agent can consume these endpoints.

## Customize

- Edit `api/portfolio.json` for profile, skills, voiceover script
- Edit `api/projects.json` and `api/projects/*.json` for projects
- Replace `assets/profile-cinematic.png` with your real photo (add CSS filter for holographic look)
- Update LinkedIn/GitHub URLs in `index.html` contact section

## Note on Experience

Resume reflects **2+ years** professional experience. Stats (25+ APIs, 500+ users, 99.9% uptime) are from your Softwig role.

## Next Steps (Optional Upgrades)

1. **Professional video** — Use Runway, Pika, or HeyGen with your photo for a true cinematic reel
2. **Custom domain** — e.g. `manoja.dev` via Namecheap + Netlify
3. **Resume PDF download** — add `assets/ManojA_Resume.pdf` and a download button
