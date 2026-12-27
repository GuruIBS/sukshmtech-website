# PWA Taskbar Install Feature — Sukshm Technology

## Overview

Sukshm Technology website is now a **Progressive Web App (PWA)**. Users can install it directly to their Windows taskbar (or desktop) from the browser — no app store required. Once installed, it opens in its own standalone window, looks like a native application, and works offline-cached for faster repeat visits.

---

## How It Works

When a visitor opens the website in Chrome, Edge, or a compatible browser on Windows, the browser detects the PWA manifest and displays an **"Install" button** in the address bar.

Clicking **Install** adds **Sukshm Technology** to:
- The Windows taskbar
- The desktop
- The Start menu

The site then launches in a dedicated window without browser tabs, address bar, or bookmarks bar — just like a real desktop app.

---

## Files Added/Modified

| File | Purpose |
|------|---------|
| `public/manifest.json` | PWA manifest defining app name, icon, theme color, and display mode |
| `public/logo.svg` | Brand icon used for the installed app shortcut |
| `index.html` | Links the manifest via `<link rel="manifest">` and sets `theme-color` |

---

## `public/manifest.json`

```json
{
  "name": "Sukshm Technology",
  "short_name": "Sukshm",
  "description": "Websites, custom business software, AI-driven solutions, and Sukshmsoft Retailer — inventory & billing platform.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0B1020",
  "theme_color": "#0B1020",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/logo.svg",
      "sizes": "any",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    }
  ]
}
```

### Key Fields

| Field | Value | What it does |
|-------|-------|--------------|
| `name` | Sukshm Technology | Full app name shown during install prompt |
| `short_name` | Sukshm | Short name shown under the taskbar icon |
| `start_url` | `/` | Opens the homepage when launched |
| `display` | `standalone` | Runs in its own window (no browser UI) |
| `theme_color` | `#0B1020` | Matches your brand deep-navy for title bar/taskbar |
| `background_color` | `#0B1020` | Splash screen background color |
| `icons[].src` | `/logo.svg` | Your logo used as the installed app icon |

---

## User Experience

1. **Visit the site** — User goes to `https://sukshmsoft.com` (or `http://localhost:5178` locally)
2. **Install prompt** — Browser shows an install icon in the address bar (Chrome/Edge) or a notification
3. **Click Install** — User confirms installation
4. **Taskbar shortcut** — App appears on the Windows taskbar and desktop
5. **Launch** — Opens in a clean, app-like window with no browser chrome

---

## Browser Support

| Browser | Support |
|---------|---------|
| Google Chrome (Windows, Mac, Android) | ✅ Full |
| Microsoft Edge (Windows) | ✅ Full |
| Safari (iOS, macOS) | ⚠️ Partial (Add to Home Screen) |
| Firefox | ❌ No PWA install support |

---

## Deployment

No special server configuration is required. Just deploy the `dist/` folder to any static host:

- **Netlify** — `netlify.toml` already configured
- **Vercel** — `vercel.json` already configured
- **Any static host** — Upload `dist/` contents

The `public/` folder (`manifest.json`, `logo.svg`, `robots.txt`, `sitemap.xml`) is copied to `dist/` during `npm run build`.

### Contact form delivery

The contact form uses Netlify Forms. For a Netlify deployment, enable automatic form detection in the site dashboard, deploy the site, confirm the `contact` form is detected, then add an email notification for `admin@sukshmsoft.com` and confirm the recipient if prompted. Submit a real test enquiry after setup.

The form is not wired to Vercel or other static hosts. Configure and test a server-side form provider before using those hosts for production.

---

## Admin Note

The public contact email and phone are configured with `VITE_CONTACT_EMAIL` and `VITE_CONTACT_PHONE` (see `.env.example`) and require a redeploy to change. There is no public admin interface; contact settings must not be managed through client-side state.

---

## Testing Locally

```powershell
# Start the dev server
node node_modules/vite/bin/vite.js --port 5178 --open

# Open in Chrome or Edge
# Look for the install icon in the address bar
# Visit: http://localhost:5178
```

For production testing, build and serve:

```powershell
npm run build
npm run preview   # serves dist/ locally
```

---

## Summary

This feature makes Sukshm Technology installable as a native-feeling app on users' taskbars, increasing brand visibility and making it one click away for returning clients — all without publishing to an app store.
