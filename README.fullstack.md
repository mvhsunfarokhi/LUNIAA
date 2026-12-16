# LUNIA full-stack local run

این نسخهٔ LUNIA با سه بخش اجرا می‌شود:

- `Next.js` در پورت `3000` برای رابط کاربری
- `NestJS` در پورت `4000` برای API
- `MongoDB` در پورت `27017` برای محصولات، پیام‌های تماس و سفارش‌ها

## اجرای محلی بدون Docker

```bash
# فرانت
npm install
npm run dev

# API، در ترمینال دوم
cd server
npm install
cp .env.example .env
npm run start:dev
```

در این حالت MongoDB باید روی `mongodb://localhost:27017/lunia` در دسترس باشد.

## اجرای کامل با Docker

```bash
cp .env.example .env.local
docker compose up --build
```

سپس فرانت در [http://localhost:3000](http://localhost:3000) و API در [http://localhost:4000/api/health](http://localhost:4000/api/health) در دسترس است.

برای فعال‌کردن تحلیل تصویری واقعی مشاور هوشمند، `OPENAI_API_KEY` را در `.env.local` قرار دهید. بدون کلید، حالت پیشنهاد محلی بر اساس فرم صورت فعال می‌ماند.

## مسیرهای API

- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:slug`
- `GET /api/stores?location=تهران&radius=25&limit=10`
- `POST /api/contact`
- `POST /api/orders`
- `POST /api/ai/stylist`

`npm run check:all` بررسی‌های فرانت و build/typecheck سرویس Nest را اجرا می‌کند.
