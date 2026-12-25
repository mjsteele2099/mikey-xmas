# Secret Santa Custom Golf Bag Reveal 🎄⛳

A mobile-first, festive Christmas Next.js (App Router) reveal & interactive golf bag configurator designed for iPhone Safari viewing after scanning a QR code hidden inside a joke gift-wrapped box.

Zero backend, zero database, zero environment variables — ready for one-click deployment on Vercel.

## Quick Customization

### 1. Drop in your custom bag & logo PNGs
The app gracefully shows stylized fallback graphics until you add your real screenshots and logos at these exact paths:

- **Bags (`public/bags/`):**
  - `public/bags/vessel-white-custom.png` — Option 1 ("Uncle's Pick": Vessel Player V White)
  - `public/bags/vessel-black-custom.png` — Option 2 ("The Stealth Look": Vessel Player V Black)
  - `public/bags/sun-mountain-white-custom.png` — Option 3 ("The Lightweight Setup": Sun Mountain Eclipse White)
- **Logos (`public/logos/`):**
  - `public/logos/ghost-tree.png` — The Ghost Tree
  - `public/logos/turner-hill.png` — Turner Hill
  - `public/logos/fox-hopyard.png` — Fox Hopyard
  - `public/logos/penny.png` — Penny (*The Goodest Girl • Certified Tour Caddy*)

### 2. Edit specs, copy, or optional SMS phone number
All bag options, specs, colors, logo metadata, and Uncle's optional SMS number live in one file:
- `src/data/bags.ts`

### 3. Print or screenshot the QR code for the joke box
After deploying to Vercel, visit **`/qr`** on your live URL to print or download a high-resolution **"Scan to Unwrap Your Real Gift"** QR code card pointing to your production site.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (and [http://localhost:3000/qr](http://localhost:3000/qr) for the printable QR card).
