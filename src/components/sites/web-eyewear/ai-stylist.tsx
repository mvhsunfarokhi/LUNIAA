"use client";

import Image from "next/image";
import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import {
  getProductBySlug,
  type ProductDetail,
} from "@/components/sites/web-eyewear/product-data";
import {
  WebEyewearFooter,
  WebEyewearHeader,
} from "@/components/sites/web-eyewear/site-shell";

type FaceShape = "oval" | "round" | "square" | "heart" | "long";

type StylistResult = {
  source: "ai" | "local";
  faceShape: FaceShape;
  title: string;
  description: string;
  styles: string[];
  productSlugs: string[];
  note?: string;
};

const faceShapes: Array<{ value: FaceShape; label: string; hint: string }> = [
  { value: "oval", label: "بیضی", hint: "پیشانی و چانه متعادل" },
  { value: "round", label: "گرد", hint: "خطوط نرم و متوازن" },
  { value: "square", label: "مربع", hint: "فک مشخص و زاویه‌دار" },
  { value: "heart", label: "قلبی", hint: "پیشانی پهن‌تر از چانه" },
  { value: "long", label: "کشیده", hint: "طول صورت بیشتر از عرض" },
];

export function AiStylistPage() {
  const [imageDataUrl, setImageDataUrl] = useState("");
  const [imageName, setImageName] = useState("");
  const [faceShape, setFaceShape] = useState<FaceShape | "">("");
  const [result, setResult] = useState<StylistResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const recommendedProducts = useMemo(() => {
    if (!result) return [];

    return result.productSlugs
      .map((slug) => getProductBySlug(slug))
      .filter((product): product is ProductDetail => Boolean(product));
  }, [result]);

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setError("");
    setResult(null);

    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("لطفاً یک فایل تصویری انتخاب کنید.");
      return;
    }
    if (file.size > 4_000_000) {
      setError("حجم عکس باید کمتر از ۴ مگابایت باشد.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageDataUrl(reader.result);
        setImageName(file.name);
      }
    };
    reader.onerror = () => setError("خواندن عکس انجام نشد. دوباره تلاش کنید.");
    reader.readAsDataURL(file);
  };

  const analyzePhoto = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setResult(null);

    if (!imageDataUrl) {
      setError("اول یک عکس از چهره‌ات آپلود کن.");
      return;
    }
    if (!faceShape) {
      setError("فرم صورتت را انتخاب کن.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/ai/stylist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageDataUrl, faceShape }),
      });
      const data = (await response.json()) as StylistResult | { error?: string };

      if (!response.ok || !("productSlugs" in data)) {
        throw new Error("error" in data && data.error ? data.error : "تحلیل عکس انجام نشد.");
      }

      setResult(data);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "تحلیل عکس انجام نشد.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="web-eyewear-page">
      <WebEyewearHeader activeSection="aiStylist" />
      <main className="info-main ai-stylist-main">
        <div className="info-heading">
          <h1>مشاور هوشمند</h1>
          <nav className="breadcrumb" aria-label="مسیر صفحه">
            <a href="/product-category/sun/">خانه</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">مشاور هوشمند</span>
          </nav>
        </div>

        <section className="ai-stylist-shell" aria-labelledby="ai-stylist-title">
          <div className="ai-stylist-intro">
            <p className="info-kicker">LUNIA AI</p>
            <h2 id="ai-stylist-title">فریم مناسب چهره‌ات را پیدا کن</h2>
            <p>
              یک عکس واضح آپلود کن، فرم صورتت را انتخاب کن و چند پیشنهاد از مجموعهٔ LUNIA بگیر.
            </p>
            <small>عکس فقط برای همین تحلیل استفاده می‌شود و در سایت ذخیره نمی‌شود.</small>
          </div>

          <form className="ai-stylist-form" onSubmit={analyzePhoto}>
            <label className="ai-upload-box" htmlFor="ai-face-photo">
              <span className="ai-upload-label">عکس چهره</span>
              {imageDataUrl ? (
                <Image
                  className="ai-photo-preview"
                  src={imageDataUrl}
                  alt="پیش‌نمایش عکس انتخاب‌شده"
                  width={240}
                  height={280}
                  unoptimized
                />
              ) : (
                <span className="ai-upload-placeholder">برای انتخاب عکس کلیک کن</span>
              )}
              <input id="ai-face-photo" type="file" accept="image/*" onChange={handlePhotoChange} />
              {imageName && <span className="ai-file-name">{imageName}</span>}
            </label>

            <fieldset className="face-shape-fieldset">
              <legend>فرم صورتت را انتخاب کن</legend>
              <div className="face-shape-options">
                {faceShapes.map((shape) => (
                  <button
                    key={shape.value}
                    type="button"
                    className={faceShape === shape.value ? "selected" : ""}
                    onClick={() => {
                      setFaceShape(shape.value);
                      setResult(null);
                    }}
                  >
                    <strong>{shape.label}</strong>
                    <span>{shape.hint}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            {error && <p className="ai-error" role="alert">{error}</p>}
            <button className="ai-analyze-button" type="submit" disabled={isLoading}>
              {isLoading ? "در حال تحلیل عکس…" : "تحلیل و پیشنهاد فریم"}
            </button>
          </form>
        </section>

        {result && (
          <section className="ai-result" aria-live="polite">
            <div className="ai-result-copy">
              <span className="ai-result-badge">
                {result.source === "ai" ? "تحلیل هوش مصنوعی" : "پیشنهاد اولیه"}
              </span>
              <h2>{result.title}</h2>
              <p>{result.description}</p>
              <p>
                <strong>فرم‌های پیشنهادی فریم:</strong> {result.styles.join("، ")}
              </p>
              {result.note && <small>{result.note}</small>}
            </div>

            <div className="ai-recommendation-grid">
              {recommendedProducts.map((product) => (
                <a className="ai-product-card" key={product.slug} href={`/product/${product.slug}/`}>
                  <Image src={product.image} alt={product.name} width={320} height={320} />
                  <span>{product.name}</span>
                  <small>{product.price}</small>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
      <WebEyewearFooter />
    </div>
  );
}
