import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dist = path.join(__dirname, 'dist');

const app = express();
const port = process.env.PORT || 3000;

app.disable('x-powered-by');
app.set('trust proxy', true);

// Content Security Policy: only our own files plus the services the site really uses.
// New external service (e.g. analytics, a map embed) → add its address to the matching line.
const CSP = [
  "default-src 'self'",
  // Bentral booking widget; Google Analytics only loads after cookie consent.
  "script-src 'self' https://www.bentral.com https://*.bentral.com https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline' https://www.bentral.com https://*.bentral.com",
  // Photos come from several image hosts (Booking.com, Unsplash, image CDN).
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://www.bentral.com",
  "connect-src 'self' https://formspree.io https://www.bentral.com https://*.bentral.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  "frame-src https://www.bentral.com https://*.bentral.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://formspree.io https://www.bentral.com https://*.bentral.com",
  'upgrade-insecure-requests',
].join('; ');

app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', CSP);
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  next();
});

// Only the methods a static site needs.
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  next();
});

app.use(
  express.static(dist, {
    dotfiles: 'ignore',
    index: false,
    setHeaders(res, filePath) {
      // Vite puts a content hash in every file name under /assets → cache for a year.
      if (filePath.includes(`${path.sep}assets${path.sep}`)) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      else if (/\.(avif|webp|png|jpe?g|svg|ico|woff2?|mp4|webm)$/i.test(filePath)) res.setHeader('Cache-Control', 'public, max-age=2592000');
    },
  }),
);

// Missing files must not fall back to the app page (avoids serving HTML as JS/CSS/images).
app.get(/\.[a-z0-9]{2,5}$/i, (req, res) => res.status(404).type('text/plain').send('Not found'));

// SPA fallback: index.html, always revalidated so a new deploy shows up immediately.
app.get('*', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(dist, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server is running on port ${port}`);
});
