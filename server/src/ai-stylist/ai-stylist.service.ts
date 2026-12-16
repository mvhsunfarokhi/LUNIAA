import { Injectable } from "@nestjs/common";
import { seedProducts } from "../products/product.seed";
import { AnalyzeStylistDto } from "./dto/analyze-stylist.dto";

type FaceShape = AnalyzeStylistDto["faceShape"];

type StylistResult = {
  source: "ai" | "local";
  faceShape: FaceShape;
  title: string;
  description: string;
  styles: string[];
  productSlugs: string[];
  note?: string;
};

const faceShapeLabels: Record<FaceShape, string> = {
  oval: "بیضی",
  round: "گرد",
  square: "مربع",
  heart: "قلبی",
  long: "کشیده",
};

const fallbackRecommendations: Record<FaceShape, { styles: string[]; productSlugs: string[] }> = {
  oval: { styles: ["گرد", "مستطیل", "خلبانی"], productSlugs: ["we0403-15k", "we0401-50v", "we0400-02j"] },
  round: { styles: ["مستطیل", "مربع"], productSlugs: ["we0401-2", "we5467-cl-01v", "we5484-001"] },
  square: { styles: ["گرد", "خلبانی"], productSlugs: ["we0403-09b", "we0400-02a", "we5487-002"] },
  heart: { styles: ["گرد", "خلبانی"], productSlugs: ["we0402", "we0400-02j", "we5487-091"] },
  long: { styles: ["مربع", "خلبانی"], productSlugs: ["we5467-cl-01v", "we0400-02a", "we5485-052"] },
};

const knownSlugs: Set<string> = new Set(seedProducts.map((product) => product.slug));

function fallback(faceShape: FaceShape, note: string): StylistResult {
  const recommendation = fallbackRecommendations[faceShape];
  return {
    source: "local",
    faceShape,
    title: `فریم‌های پیشنهادی برای صورت ${faceShapeLabels[faceShape]}`,
    description: `برای فرم صورت ${faceShapeLabels[faceShape]}، فریم‌هایی با این تناسب‌ها می‌توانند انتخاب خوبی باشند. این پیشنهاد اولیه بر اساس فرم انتخاب‌شده آماده شده است.`,
    styles: recommendation.styles,
    productSlugs: recommendation.productSlugs,
    note,
  };
}

function outputText(payload: unknown) {
  if (!payload || typeof payload !== "object") return "";
  const record = payload as Record<string, unknown>;
  if (typeof record.output_text === "string") return record.output_text;
  const output = Array.isArray(record.output) ? record.output : [];
  const parts: string[] = [];
  for (const item of output) {
    if (!item || typeof item !== "object") continue;
    const content = (item as Record<string, unknown>).content;
    if (!Array.isArray(content)) continue;
    for (const part of content) {
      if (!part || typeof part !== "object") continue;
      const text = (part as Record<string, unknown>).text;
      if (typeof text === "string") parts.push(text);
    }
  }
  return parts.join("\n");
}

function parseJson(text: string) {
  const cleaned = text.replace(/```json|```/g, "").trim();
  for (const candidate of [cleaned, cleaned.match(/\{[\s\S]*\}/)?.[0] ?? ""]) {
    if (!candidate) continue;
    try {
      return JSON.parse(candidate) as Record<string, unknown>;
    } catch {
      // Try the next candidate.
    }
  }
  return null;
}

function stringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

@Injectable()
export class AiStylistService {
  async analyze(dto: AnalyzeStylistDto): Promise<StylistResult> {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return fallback(dto.faceShape, "برای تحلیل تصویری واقعی، OPENAI_API_KEY را در فایل .env.local تنظیم کنید.");
    }

    const catalogue = seedProducts.map(({ slug, name, category, kind }) => ({ slug, name, category, kind }));
    try {
      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_VISION_MODEL || "gpt-4.1-mini",
          max_output_tokens: 500,
          input: [
            {
              role: "user",
              content: [
                {
                  type: "input_text",
                  text: `تو مشاور استایل LUNIA هستی. عکس چهره را بررسی کن و با توجه به فرم انتخاب‌شده (${faceShapeLabels[dto.faceShape]})، به فارسی پیشنهاد بده. فقط JSON معتبر با کلیدهای title، description، styles و productSlugs برگردان. styles باید آرایه‌ای از دسته‌های قاب باشد و productSlugs فقط از فهرست محصولات زیر انتخاب شود: ${JSON.stringify(catalogue)}`,
                },
                { type: "input_image", image_url: dto.imageDataUrl, detail: "low" },
              ],
            },
          ],
        }),
      });

      if (!response.ok) {
        return fallback(dto.faceShape, "اتصال AI در دسترس نبود؛ پیشنهاد اولیه بر اساس فرم صورت آماده شد.");
      }

      const parsed = parseJson(outputText((await response.json()) as unknown));
      const defaults = fallbackRecommendations[dto.faceShape];
      const styles = stringArray(parsed?.styles);
      const productSlugs = stringArray(parsed?.productSlugs).filter((slug) => knownSlugs.has(slug)).slice(0, 4);

      return {
        source: "ai",
        faceShape: dto.faceShape,
        title: typeof parsed?.title === "string" ? parsed.title : `پیشنهاد LUNIA برای صورت ${faceShapeLabels[dto.faceShape]}`,
        description: typeof parsed?.description === "string" ? parsed.description : "چند فریم متناسب با فرم چهره‌ات را برایت انتخاب کرده‌ایم.",
        styles: styles.length ? styles.slice(0, 4) : defaults.styles,
        productSlugs: productSlugs.length ? productSlugs : defaults.productSlugs,
      };
    } catch {
      return fallback(dto.faceShape, "اتصال AI در دسترس نبود؛ پیشنهاد اولیه بر اساس فرم صورت آماده شد.");
    }
  }
}
