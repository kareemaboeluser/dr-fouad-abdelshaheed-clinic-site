# د. فؤاد عبد الشهيد — demo build 28

Unofficial design proposal built by Instinct as a portfolio piece. Not commissioned, not the clinic's site.

Arabic RTL, self-hosted fonts, no CDN, no analytics, no third-party images, readable without JavaScript.

## Build
Source in `source/src`. Bundle with esbuild (`main.tsx` + `style.css` + `assets/*.woff2`) into `main.js`, `main.css`, `assets/`.

## Facts
Every clinic fact on the page (name, title, address, phone, hours, services, profile lines) is from the clinic's own Wix site. Hours and services are quoted as published. Prices are not published by the clinic and are not shown.
