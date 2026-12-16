"use client";

import { FormEvent, useState } from "react";
import {
  WebEyewearFooter,
  WebEyewearHeader,
  type SiteSection,
} from "@/components/sites/web-eyewear/site-shell";

type InfoPageName = "about" | "journal" | "storeFinder" | "contact";

const pageCopy: Record<InfoPageName, { title: string; section: SiteSection }> = {
  about: { title: "درباره ما", section: "about" },
  journal: { title: "مجله", section: "journal" },
  storeFinder: { title: "یافتن فروشگاه", section: "storeFinder" },
  contact: { title: "تماس با ما", section: "contact" },
};

function PageIntro({ title }: { title: string }) {
  return (
    <div className="info-heading">
      <h1>{title}</h1>
      <nav className="breadcrumb" aria-label="مسیر صفحه">
        <a href="/product-category/sun/">خانه</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
    </div>
  );
}

function AboutContent() {
  return (
    <article className="about-copy">
      <section className="info-section">
        <h2>مانیفست برند</h2>
        <p>
          LUNIA با میل به ارائهٔ مجموعه‌ای بی‌نقص برای کسانی شکل گرفته است که برای کشف و تجربهٔ بیشتر، یک قدم
          فراتر می‌روند. ما کنجکاوهای همیشگی، جست‌وجوگران پیوسته، رویاپردازان و سازندگان رویا را گرامی می‌داریم؛
          کسانی که می‌خواهند جهان را روشن، تازه و رها از پیش‌فرض‌ها ببینند.
        </p>
        <p>
          از فرم‌های مینیمال تا قاب‌های چشمگیر، با سیلوئت‌های متنوع و روزمره، کیفیت مارکولین و طراحی ایتالیایی همراه
          شده‌ایم. ما برای کسانی که با اشتیاق سبک شخصی خود را دنبال می‌کنند، اصولی ماندگار می‌سازیم؛ در هر فصل، لحظه
          و مسیر زندگی.
        </p>
      </section>

      <section className="info-section">
        <h2>ویژگی‌های برند</h2>
        <ul className="plain-list">
          <li>کلاسیک‌های مدرن و خوش‌سلیقه</li>
          <li>مهر کیفیت مارکولین</li>
          <li>طراحی ایتالیایی</li>
          <li>سیلوئت‌های متنوع برای استفادهٔ روزمره</li>
        </ul>
      </section>

      <section className="info-section">
        <h2>ارزش‌های برند</h2>
        <ul className="plain-list">
          <li>کاوش و کشف؛ درون و بیرون</li>
          <li>لذت مشترک، ساده و در دسترس از زندگی</li>
        </ul>
      </section>

      <section className="info-section">
        <h2>لحن برند</h2>
        <ul className="plain-list">
          <li>حال خوب و فراگیر</li>
          <li>صمیمی و بی‌تکلف</li>
          <li>الهام‌بخش و انرژی‌بخش</li>
        </ul>
      </section>
    </article>
  );
}

function JournalContent() {
  return (
    <section className="journal-empty" aria-labelledby="journal-title">
      <p className="info-kicker">LUNIA</p>
      <h2 id="journal-title">مجلهٔ LUNIA</h2>
      <p>داستان‌ها، ایده‌ها و نگاه‌های تازه دربارهٔ طراحی، سبک و کشف جهان.</p>
      <span>مطالب جدید به‌زودی منتشر می‌شوند.</span>
    </section>
  );
}

function StoreFinderContent() {
  const [location, setLocation] = useState("");
  const [radius, setRadius] = useState("25");
  const [resultCount, setResultCount] = useState("10");
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState("");
  const [stores, setStores] = useState<Array<{ name: string; address: string; city: string; phone: string; distanceKm: number }>>([]);

  const submitSearch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSearched(true);
    setError("");
    setIsSearching(true);

    try {
      const params = new URLSearchParams({ location, radius, limit: resultCount });
      const response = await fetch("/api/stores?" + params.toString());
      const data = (await response.json()) as { stores?: typeof stores; error?: string | string[] };

      if (!response.ok) {
        throw new Error(Array.isArray(data.error) ? data.error.join("، ") : data.error || "جست‌وجوی فروشگاه انجام نشد.");
      }

      setStores(data.stores || []);
    } catch (requestError) {
      setStores([]);
      setError(requestError instanceof Error ? requestError.message : "جست‌وجوی فروشگاه انجام نشد.");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <section className="store-finder-content">
      <form className="finder-form" onSubmit={submitSearch}>
        <div className="finder-location">
          <label htmlFor="store-location">موقعیت شما</label>
          <input
            id="store-location"
            type="text"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="شهر یا نشانی را وارد کنید"
          />
        </div>
        <div className="finder-controls">
          <label>
            شعاع جست‌وجو
            <select value={radius} onChange={(event) => setRadius(event.target.value)}>
              <option value="10">۱۰ کیلومتر</option>
              <option value="25">۲۵ کیلومتر</option>
              <option value="50">۵۰ کیلومتر</option>
              <option value="100">۱۰۰ کیلومتر</option>
            </select>
          </label>
          <label>
            تعداد نتایج
            <select value={resultCount} onChange={(event) => setResultCount(event.target.value)}>
              <option value="10">۱۰ نتیجه</option>
              <option value="25">۲۵ نتیجه</option>
              <option value="50">۵۰ نتیجه</option>
            </select>
          </label>
          <button type="submit">جست‌وجو</button>
        </div>
      </form>

      <a className="skip-map-link" href="#wpsl-result-list">
        عبور از نقشه و رفتن به نتایج
      </a>

      <div className="store-map" role="img" aria-label="نقشهٔ فروشگاه‌ها">
        <span>نقشهٔ فروشگاه‌ها</span>
        <small>برای دیدن فروشگاه‌های نزدیک، موقعیت خود را جست‌وجو کنید.</small>
      </div>

      <section id="wpsl-result-list" className="finder-results">
        <h2>نتایج جست‌وجو</h2>
        {hasSearched ? (
          <>
            <p>
              جست‌وجو برای «{location || "موقعیت فعلی"}» در شعاع {radius} کیلومتر انجام شد؛ {stores.length} فروشگاه
              پیدا شد.
            </p>
            {isSearching && <p>در حال جست‌وجو…</p>}
            {error && <p className="finder-error" role="alert">{error}</p>}
            {!isSearching && !error && stores.length > 0 && (
              <ul className="finder-results-list">
                {stores.map((store) => (
                  <li className="finder-store" key={store.name}>
                    <strong>{store.name}</strong>
                    <span>{store.address}</span>
                    <small>{store.phone} · {store.distanceKm.toLocaleString("fa-IR")} کیلومتر فاصله</small>
                  </li>
                ))}
              </ul>
            )}
          </>
        ) : (
          <p>برای پیدا کردن نزدیک‌ترین فروشگاه، شهر یا نشانی خود را وارد کنید.</p>
        )}
      </section>
    </section>
  );
}

function ContactContent() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });
      const data = (await response.json()) as { message?: string; error?: string | string[] };

      if (!response.ok) {
        throw new Error(Array.isArray(data.error) ? data.error.join("، ") : data.error || "ارسال پیام انجام نشد.");
      }

      form.reset();
      setSubmitted(true);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "ارسال پیام انجام نشد.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-content" aria-labelledby="contact-form-title">
      <div className="contact-form-wrap">
        <h2 id="contact-form-title">می‌توانید از اینجا با ما در ارتباط باشید:</h2>
        <form className="contact-form" onSubmit={submitContact}>
          <div className="contact-field-grid">
            <label>
              نام و نام خانوادگی*
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              ایمیل*
              <input name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <label className="contact-message">
            پیام شما*
            <textarea name="message" rows={7} required />
          </label>
          <label className="contact-consent">
            <input name="privacy" type="checkbox" required />
            <span>
              با <a href="/privacy-policy/">سیاست حریم خصوصی</a> موافقم
            </span>
          </label>
          {error && <p className="contact-error" role="alert">{error}</p>}
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "در حال ارسال…" : "ارسال پیام"}
          </button>
          {submitted && <p className="contact-success" role="status">پیام شما با موفقیت ثبت شد.</p>}
        </form>
      </div>

      <aside className="contact-details">
        <p className="info-kicker">LUNIA</p>
        <h2>راه‌های ارتباطی</h2>
        <p>برای پرسش دربارهٔ محصولات، سفارش‌ها و همکاری، پیام خود را برای ما بفرستید.</p>
        <address>تهران، مجتمع مسئولیت ASP، پلاک ۲۴</address>
      </aside>
    </section>
  );
}

export function InfoPage({ page }: { page: InfoPageName }) {
  const copy = pageCopy[page];

  return (
    <div className="web-eyewear-page">
      <WebEyewearHeader activeSection={copy.section} />
      <main className={"info-main info-main-" + page}>
        <PageIntro title={copy.title} />
        {page === "about" && <AboutContent />}
        {page === "journal" && <JournalContent />}
        {page === "storeFinder" && <StoreFinderContent />}
        {page === "contact" && <ContactContent />}
      </main>
      <WebEyewearFooter />
    </div>
  );
}
