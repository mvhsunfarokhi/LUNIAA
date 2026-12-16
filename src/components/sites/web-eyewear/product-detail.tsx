"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import {
  getRelatedProducts,
  type ProductDetail as Product,
} from "@/components/sites/web-eyewear/product-data";
import { addProductToCart } from "@/components/sites/web-eyewear/cart";
import {
  WebEyewearFooter,
  WebEyewearHeader,
} from "@/components/sites/web-eyewear/site-shell";

function categoryHref(product: Product) {
  return product.kind === "sun" ? "/product-category/sun/" : "/product-category/optical/";
}

function ProductTile({ product }: { product: Product }) {
  return (
    <li className="related-product">
      <a href={"/product/" + product.slug + "/"}>
        <div className="related-product-image">
          <Image
            src={product.image}
            alt={product.name}
            width={768}
            height={768}
            sizes="(max-width: 991px) 50vw, 25vw"
          />
        </div>
        <div className="related-product-meta">
          <strong>{product.name}</strong>
          <span>{product.price}</span>
        </div>
      </a>
    </li>
  );
}

export function ProductDetailPage({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const relatedProducts = getRelatedProducts(product);
  const categoryLabel = product.kind === "sun" ? "عینک آفتابی" : "عینک طبی";

  const decrement = () => {
    setQuantity((current) => Math.max(1, current - 1));
    setIsAdded(false);
  };

  const increment = () => {
    setQuantity((current) => current + 1);
    setIsAdded(false);
  };

  const handleAddToCart = () => {
    addProductToCart(product, quantity);
    setIsAdded(true);
  };

  return (
    <div className="web-eyewear-page">
      <WebEyewearHeader activeSection={product.kind} />

      <main className="product-detail-main">
        <nav className="product-breadcrumb" aria-label="مسیر محصول">
          <a href={categoryHref(product)}>{categoryLabel}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <section className="product-detail-grid">
          <div className="product-detail-gallery">
            <div className="product-detail-image-wrap">
              <Image
                src={product.image}
                alt={product.name}
                width={1200}
                height={1200}
                sizes="(max-width: 991px) 100vw, 50vw"
                priority
              />
            </div>
            <div className="product-detail-image-wrap">
              <Image
                src={product.hoverImage}
                alt={product.name + " نمای دوم"}
                width={1200}
                height={1200}
                sizes="(max-width: 991px) 100vw, 50vw"
              />
            </div>
          </div>

          <aside className="product-detail-panel">
            <p className="product-detail-kicker">{categoryLabel}</p>
            <h1>{product.name}</h1>
            <p className="product-detail-code">کد محصول: {product.slug}</p>
            <div className="product-detail-price">
              <strong>{product.price}</strong>
              <span>قیمت پیشنهادی</span>
            </div>
            <p className="product-detail-description">
              فریمی ماندگار با طراحی ایتالیایی، مناسب استفادهٔ روزمره و ساخته‌شده برای دیدن جهان با نگاهی تازه.
            </p>

            <div className="product-choice">
              <span>فرم انتخابی</span>
              <strong>{product.category}</strong>
            </div>

            <div className="product-quantity">
              <span>تعداد</span>
              <div className="quantity-control">
                <button type="button" onClick={decrement} aria-label="کاهش تعداد">
                  <Minus size={15} strokeWidth={1.6} aria-hidden="true" />
                </button>
                <output aria-live="polite">{quantity.toLocaleString("fa-IR")}</output>
                <button type="button" onClick={increment} aria-label="افزایش تعداد">
                  <Plus size={15} strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            </div>

            <button className="add-to-cart-button" type="button" onClick={handleAddToCart}>
              <ShoppingBag size={17} strokeWidth={1.5} aria-hidden="true" />
              {isAdded ? "به سبد خرید اضافه شد" : "افزودن به سبد خرید"}
            </button>
            {isAdded && (
              <p className="cart-feedback" role="status">
                {quantity.toLocaleString("fa-IR")} عدد از این محصول در سبد خرید شماست.
              </p>
            )}
            {isAdded && (
              <a className="view-cart-link" href="/cart/">
                مشاهدهٔ سبد خرید
              </a>
            )}

            <a className="back-to-catalog" href={categoryHref(product)}>
              بازگشت به مجموعهٔ {categoryLabel}
            </a>
          </aside>
        </section>

        <section className="related-products" aria-labelledby="related-products-title">
          <h2 id="related-products-title">محصولات مرتبط</h2>
          <ul>
            {relatedProducts.map((relatedProduct) => (
              <ProductTile key={relatedProduct.slug} product={relatedProduct} />
            ))}
          </ul>
        </section>
      </main>

      <WebEyewearFooter />
    </div>
  );
}
