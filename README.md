# Zion website

## Run it
1. Install Node.js (nodejs.org) if you don't have it.
2. In this folder, run:  npm install
3. Then run:            npm run dev
4. Open the link it prints (usually http://localhost:5173)

## Things you can edit
- src/config.ts   -> contact email, app store link, social links, driver subscription price
- public/fonts/   -> drop your Open Sans Hebrew .ttf files here (see README.txt inside)
- public/zion-logo.png -> drop your official logo here (until then a text "ZION" is shown)

## Publish
npm run build   (creates a "dist" folder you can upload to any web host)
