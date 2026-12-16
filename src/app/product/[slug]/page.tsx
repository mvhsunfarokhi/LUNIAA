import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailPage } from "@/components/sites/web-eyewear/product-detail";
import {
  getProductBySlug,
  productDetails,
} from "@/components/sites/web-eyewear/product-data";

export function generateStaticParams() {
  return productDetails.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  return {
    title: product ? product.name + " | LUNIA" : "محصول | LUNIA",
    description: product
      ? "جزئیات و خرید " + product.name + " از مجموعهٔ LUNIA"
      : "جزئیات محصولات LUNIA",
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailPage product={product} />;
}
