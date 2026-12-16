# LUNIA — فروشگاه آنلاین عینک

بازسازی مدرن و فول‌استک وب‌سایت عینک **LUNIA** با Next.js 16، NestJS و MongoDB.
رابط کاربری کاملاً فارسی و راست‌به‌چپ است و شامل کاتالوگ محصولات، صفحه جزئیات محصول،
سبد خرید، فروشگاه‌یاب، فرم تماس و مشاور هوشمند انتخاب عینک می‌شود.

> این پروژه بر پایه قالب متن‌باز [AI Website Cloner Template](https://github.com/JCodesMore/ai-website-cloner-template)
> ساخته شده و برای اهداف آموزشی/نمونه‌سازی است.

---

## فهرست

- [امکانات](#امکانات)
- [پشته فناوری](#پشته-فناوری)
- [ساختار پروژه](#ساختار-پروژه)
- [پیش‌نیازها](#پیشنیازها)
- [اجرای محلی بدون Docker](#اجرای-محلی-بدون-docker)
- [اجرای کامل با Docker](#اجرای-کامل-با-docker)
- [متغیرهای محیطی](#متغیرهای-محیطی)
- [اسکریپت‌ها](#اسکریپتها)
- [مسیرهای API](#مسیرهای-api)
- [نکات پیاده‌سازی](#نکات-پیادهسازی)
- [مجوز](#مجوز)

---

## امکانات

- **صفحه اصلی / کاتالوگ آفتابی** با فیلتر بر اساس فرم فریم (گرد، مربع، مستطیل، خلبانی، فرم صورت)
- **کاتالوگ عینک طبی** در مسیر `/product-category/optical`
- **صفحه جزئیات محصول** با تولید استاتیک همه محصولات (`/product/[slug]`)
- **سبد خرید** با ذخیره‌سازی در `localStorage` و ثبت سفارش از طریق API
- **فروشگاه‌یاب** با جستجو بر اساس شهر، شعاع و تعداد نتایج
- **فرم تماس** متصل به API
- **مشاور هوشمند عینک** (`/ai-stylist`): تحلیل تصویر صورت با OpenAI Vision و در صورت نبود کلید،
  پیشنهاد محلی بر اساس فرم صورت انتخابی
- صفحات **درباره ما**، **مجله** و **تماس با ما**
- طراحی ریسپانسیو، تایپوگرافی فارسی و طراحی مبتنی بر Tailwind CSS v4

## پشته فناوری

| بخش | فناوری |
| --- | --- |
| فرانت‌اند | Next.js 16 (App Router)، React 19، TypeScript strict |
| استایل | Tailwind CSS v4، shadcn/ui (Base UI)، Lucide Icons |
| بک‌اند | NestJS 11، Mongoose 8، class-validator |
| دیتابیس | MongoDB 8 |
| هوش مصنوعی | OpenAI Vision (اختیاری) |
| استقرار | Docker / docker compose |

## ساختار پروژه

```text
.
├── src/
│   ├── app/                        # مسیرهای Next.js
│   │   ├── page.tsx                # صفحه اصلی (کاتالوگ آفتابی)
│   │   ├── product/[slug]/         # جزئیات محصول (SSG)
│   │   ├── product-category/sun/   # کاتالوگ آفتابی
│   │   ├── product-category/optical/ # کاتالوگ طبی
│   │   ├── cart/                   # سبد خرید
│   │   ├── ai-stylist/             # مشاور هوشمند
│   │   ├── store-finder/           # فروشگاه‌یاب
│   │   ├── contact-us/             # تماس با ما
│   │   ├── about/                  # درباره ما
│   │   └── journal/                # مجله
│   └── components/
│       ├── sites/web-eyewear/      # کامپوننت‌ها و داده‌های محصولات
│       └── ui/                     # کامپوننت‌های پایه shadcn/ui
├── public/
│   ├── images/                     # تصاویر محصولات و بنرها
│   ├── sites/                      # دارایی‌های اختصاصی سایت
│   └── videos/
├── server/                         # سرویس NestJS
│   └── src/
│       ├── products/               # محصولات + seed اولیه
│       ├── stores/                 # فروشگاه‌ها
│       ├── orders/                 # سفارش‌ها
│       ├── contact/                # پیام‌های تماس
│       ├── ai-stylist/             # تحلیل تصویر با OpenAI
│       └── health/                 # health check
├── docs/                           # مستندات تحقیق و مراجع طراحی
├── docker-compose.yml              # mongo + api + frontend
├── Dockerfile                      # ایمیج فرانت‌اند
└── server/Dockerfile               # ایمیج API
```

## پیش‌نیازها

- **Node.js 24** یا بالاتر (`.nvmrc` = `24`) و npm
- **MongoDB 8** برای بخش API (یا Docker برای راه‌اندازی خودکار)
- **کلید OpenAI** فقط در صورت نیاز به تحلیل واقعی تصویر (اختیاری)

> بدون MongoDB و API، رابط کاربری و کاتالوگ محصولات (که داده‌هایشان استاتیک است) بالا می‌آیند،
> اما فروشگاه‌یاب، فرم تماس، ثبت سفارش و مشاور هوشمند خطا می‌دهند.

## اجرای محلی بدون Docker

**۱) فرانت‌اند** (پورت `3000`):

```bash
npm install
npm run dev
```

**۲) سرویس API** (پورت `4000`) در ترمینال دوم:

```bash
cd server
npm install
cp .env.example .env      # سپس مقادیر را در صورت نیاز ویرایش کنید
npm run start:dev
```

**۳) MongoDB** باید روی `mongodb://localhost:27017/lunia` در دسترس باشد.

سپس سایت در <http://localhost:3000> و سلامت API در <http://localhost:4000/api/health> قابل بررسی است.

## اجرای کامل با Docker

```bash
cp .env.example .env.local
docker compose up --build
```

سرویس‌های `mongo`، `api` و `frontend` به‌ترتیب روی پورت‌های `27017`، `4000` و `3000` بالا می‌آیند.

## متغیرهای محیطی

### فرانت‌اند (`.env.local`)

| متغیر | پیش‌فرض | توضیح |
| --- | --- | --- |
| `BACKEND_URL` | `http://localhost:4000` | آدرس سرویس API برای rewrite مسیرهای `/api/*` |

### بک‌اند (`server/.env`)

| متغیر | پیش‌فرض | توضیح |
| --- | --- | --- |
| `PORT` | `4000` | پورت سرویس API |
| `MONGO_URI` | `mongodb://localhost:27017/lunia` | آدرس اتصال MongoDB |
| `CORS_ORIGIN` | `http://localhost:3000` | مبدأهای مجاز (با کاما جدا می‌شوند) |
| `OPENAI_API_KEY` | — | کلید OpenAI برای تحلیل تصویر صورت |
| `OPENAI_VISION_MODEL` | `gpt-4.1-mini` | مدل Vision مورد استفاده |

> فایل‌های `.env` و `.env.local` در `.gitignore` هستند؛ فقط نمونه‌ها (`.env.example`) در مخزن قرار دارند.

## اسکریپت‌ها

| دستور | توضیح |
| --- | --- |
| `npm run dev` | اجرای Next.js در حالت توسعه |
| `npm run build` | بیلد پروداکشن فرانت‌اند |
| `npm start` | اجرای بیلد پروداکشن |
| `npm run lint` | بررسی ESLint |
| `npm run typecheck` | بررسی TypeScript |
| `npm run check` | lint + typecheck + build فرانت‌اند |
| `npm run dev:api` | اجرای NestJS در حالت watch |
| `npm run build:api` | بیلد سرویس API |
| `npm run start:api` | اجرای بیلد API |
| `npm run typecheck:api` | بررسی TypeScript سرویس API |
| `npm run check:all` | همه بررسی‌های فرانت‌اند و بک‌اند |

## مسیرهای API

| متد | مسیر | توضیح |
| --- | --- | --- |
| `GET` | `/api/health` | وضعیت سرویس |
| `GET` | `/api/products` | فهرست محصولات (با صفحه‌بندی/فیلتر) |
| `GET` | `/api/products/:slug` | جزئیات یک محصول |
| `GET` | `/api/stores?location=تهران&radius=25&limit=10` | جستجوی فروشگاه |
| `POST` | `/api/contact` | ثبت پیام تماس |
| `POST` | `/api/orders` | ثبت سفارش |
| `POST` | `/api/ai/stylist` | تحلیل تصویر صورت و پیشنهاد عینک |

## نکات پیاده‌سازی

- محصولات فرانت‌اند از `src/components/sites/web-eyewear/product-data.ts` (۳۲ محصول) خوانده می‌شوند
  و صفحات جزئیات در زمان بیلد به‌صورت استاتیک تولید می‌شوند.
- سبد خرید فقط در مرورگر (`localStorage` با کلید `lunia-cart`) نگه‌داری می‌شود و هنگام ثبت سفارش
  به API ارسال می‌شود.
- درخواست‌های `/api/*` از طریق `rewrites` در `next.config.ts` به `BACKEND_URL` هدایت می‌شوند.
- اگر `OPENAI_API_KEY` تنظیم نشده باشد، مشاور هوشمند در حالت محلی و بر اساس فرم صورت پاسخ می‌دهد
  (`source: "local"`).
- داده‌های اولیه محصولات و فروشگاه‌ها در `server/src/products/product.seed.ts` قرار دارد.

## مجوز

این پروژه تحت مجوز [MIT](LICENSE) منتشر شده است.
حق قالب پایه متعلق به © 2025 [JCodesMore](https://github.com/JCodesMore/ai-website-cloner-template) است.
