# Layered Image Opacity Viewer — Blend Modes

Versi ini menambahkan **per-layer blend mode** menggunakan CSS `mix-blend-mode`.

## Struktur
```
.
├── index.html
├── styles.css
└── app.js
```

## Catatan Blend
- Butuh dukungan browser modern (Chrome/Edge/Firefox/Safari).
- Container menggunakan `isolation: isolate;` agar blending terjadi di dalam kanvas.
- Mode tersedia: normal, multiply, screen, overlay, darken, lighten, color-dodge, color-burn, hard-light, soft-light, difference, exclusion, hue, saturation, color, luminosity.

## Jalankan & Deploy
Ikuti langkah sama seperti versi sebelumnya (GitHub → Vercel, static).