# Install Sukshmsoft Technologies

## Overview

The website is an installable Progressive Web App (PWA). On supported browsers, visitors can install it on a phone, tablet, or computer from the **Install app** button or the browser menu. It opens in a standalone app window without requiring an app-store download.

The service worker caches the app shell and same-origin resources as they are visited, allowing repeat visits to load when offline. Contact forms and external services still require a network connection.

## How installation works

The browser displays its native install prompt when available. The site button also provides browser-specific steps for browsers that require manual installation, including Safari's **Add to Home Screen** flow on iPhone and iPad. Installation requires HTTPS (localhost is accepted for development) and a browser that supports PWA installation.

| Browser | Install path |
|---------|--------------|
| Chrome / Edge (desktop and Android) | Native install prompt when eligible |
| Safari (iPhone / iPad) | Share menu → Add to Home Screen |
| Other browsers | Use a browser that supports PWA installation; the site button provides guidance |

## Files

| File | Purpose |
|------|---------|
| `public/manifest.json` | App name, standalone display, and installation metadata |
| `public/icons/icon-192.png`, `public/icons/icon-512.png` | Square app icons used by installation surfaces |
| `public/service-worker.js` | App-shell and visited-resource caching for offline repeat visits |
| `src/main.jsx` | Registers the service worker in production |
| `src/components/PWAInstallButton.jsx` | Native install prompt and platform-specific instructions |
| `src/components/Navbar.jsx` | Desktop and mobile install actions |
| `index.html` | Links the manifest and sets the browser theme color |

## Testing

```powershell
npm run build
npm run preview
```

Open the preview in Chrome or Edge and choose **Install app**. Localhost is treated as a secure origin for development. To test Safari, deploy to HTTPS and use **Share → Add to Home Screen** on an iPhone or iPad.

The service worker is registered only in production builds. It caches resources as they are visited and falls back to the cached app shell for offline navigation; it does not make contact form submissions or external services available offline.

Installation is always controlled by the user's browser and requires confirmation. A website cannot silently install or download an app to a visitor's device.
