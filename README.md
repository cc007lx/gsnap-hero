# GSNAP hero

A static hero site: a full-bleed black hero ("Make Webflow move.") with a faint
canvas starfield, a real-time 3D Mars (Three.js), and a scroll-driven second
section where Mars flies to center, zooms in, and colonization copy reveals.

No build step — plain HTML/CSS/JS. `index.html` is the entry point.

## Structure
- `index.html` — the site
- `assets/three.min.js` — Three.js r128 (MIT), vendored
- `assets/mars_color_2k.jpg` — Mars surface map (Solar System Scope, CC BY 4.0)

## Run locally
Any static server works. On this machine (no Node/Python) a small PowerShell
server is provided:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .claude/serve.ps1
# then open http://localhost:4599
```

## Deploy
Static — deploys to Vercel as-is (framework preset: **Other**, no build command).
