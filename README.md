# QR Anı Rotası

Next.js ile hazırlanmış QR kodlu anı/bulmaca rotası rehberi.

## Lokal çalıştırma

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

`next.config.mjs` statik export üretir; build çıktısı `out/` klasörüne yazılır.

## Vercel deploy

Bu proje statik Next.js export ürettiği için Vercel'de output directory `out` olmalıdır. `vercel.json` bunu otomatik ayarlar; Vercel Project Settings içinde eski `public` output directory ayarı varsa kaldır veya `out` olarak değiştir.

## Main branch deploy

`.github/workflows/deploy.yml` workflow'u `main` branch'ine push geldiğinde siteyi GitHub Pages'e deploy eder.

GitHub Pages için repo ayarlarında **Settings → Pages → Source → GitHub Actions** seçili olmalıdır.

Workflow, GitHub Pages proje URL'lerinde asset yollarının doğru çalışması için build sırasında `NEXT_PUBLIC_BASE_PATH` değerini otomatik olarak `/${{ github.event.repository.name }}` yapar. Custom domain veya kök domaine deploy edeceksen bu env değerini boş bırakacak şekilde workflow'u güncelleyebilirsin.
