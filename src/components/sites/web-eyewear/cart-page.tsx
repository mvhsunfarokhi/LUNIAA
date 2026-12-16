"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import {
  clearCart,
  getCartCount,
  readCart,
  removeCartItem,
  updateCartQuantity,
  type CartItem,
} from "@/components/sites/web-eyewear/cart";
import {
  WebEyewearFooter,
  WebEyewearHeader,
} from "@/components/sites/web-eyewear/site-shell";

function priceToNumber(price: string) {
  const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
  const normalized = price
    .replace(/[۰-۹]/g, (digit) => String(persianDigits.indexOf(digit)))
    .replace("تومان", "")
    .replace(/[٬,]/g, "")
    .trim();

  return Number(normalized) || 0;
}

function formatPrice(value: number) {
  return value.toLocaleString("fa-IR") + " تومان";
}

function CartItemRow({
  item,
  onChangeQuantity,
  onRemove,
}: {
  item: CartItem;
  onChangeQuantity: (quantity: number) => void;
  onRemove: () => void;
}) {
  return (
    <li className="cart-item">
      <a className="cart-item-image" href={"/product/" + item.slug + "/"}>
        <Image src={item.image} alt={item.name} width={280} height={280} />
      </a>
      <div className="cart-item-info">
        <a href={"/product/" + item.slug + "/"}>
          <h2>{item.name}</h2>
        </a>
        <p>{item.kind === "sun" ? "عینک آفتابی" : "عینک طبی"}</p>
        <strong>{item.price}</strong>
      </div>
      <div className="cart-item-actions">
        <div className="quantity-control">
          <button
            type="button"
            onClick={() => onChangeQuantity(Math.max(1, item.quantity - 1))}
            aria-label={"کاهش تعداد " + item.name}
          >
            <Minus size={14} strokeWidth={1.6} aria-hidden="true" />
          </button>
          <output aria-live="polite">{item.quantity.toLocaleString("fa-IR")}</output>
          <button
            type="button"
            onClick={() => onChangeQuantity(item.quantity + 1)}
            aria-label={"افزایش تعداد " + item.name}
          >
            <Plus size={14} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
        <span className="cart-item-total">{formatPrice(priceToNumber(item.price) * item.quantity)}</span>
        <button className="remove-cart-item" type="button" onClick={onRemove} aria-label={"حذف " + item.name}>
          <Trash2 size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

export function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    const refresh = () => setItems(readCart());
    refresh();
    window.addEventListener("lunia-cart-updated", refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener("lunia-cart-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const subtotal = items.reduce(
    (total, item) => total + priceToNumber(item.price) * item.quantity,
    0,
  );

  const handleClear = () => {
    clearCart();
    setItems([]);
    setCheckoutMessage("");
  };

  const handleCheckout = async () => {
    setCheckoutMessage("");
    setIsCheckingOut(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, total: subtotal }),
      });
      const data = (await response.json()) as { message?: string; error?: string | string[] };

      if (!response.ok) {
        throw new Error(Array.isArray(data.error) ? data.error.join("، ") : data.error || "ثبت سفارش انجام نشد.");
      }

      clearCart();
      setItems([]);
      setCheckoutMessage(data.message || "سفارش شما ثبت شد.");
    } catch (requestError) {
      setCheckoutMessage(requestError instanceof Error ? requestError.message : "ثبت سفارش انجام نشد.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="web-eyewear-page">
      <WebEyewearHeader />
      <main className="cart-main">
        <nav className="product-breadcrumb" aria-label="مسیر سبد خرید">
          <a href="/product-category/sun/">خانه</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">سبد خرید</span>
        </nav>

        <h1>سبد خرید</h1>

        {items.length === 0 ? (
          <section className="cart-empty">
            <p>سبد خرید شما هنوز خالی است.</p>
            <a className="cart-continue-button" href="/product-category/sun/">
              مشاهدهٔ مجموعهٔ آفتابی
            </a>
          </section>
        ) : (
          <div className="cart-layout">
            <section className="cart-items-section" aria-labelledby="cart-items-title">
              <div className="cart-section-heading">
                <h2 id="cart-items-title">محصولات انتخاب‌شده</h2>
                <span>{getCartCount(items).toLocaleString("fa-IR")} محصول</span>
              </div>
              <ul className="cart-items-list">
                {items.map((item) => (
                  <CartItemRow
                    key={item.slug}
                    item={item}
                    onChangeQuantity={(quantity) => setItems(updateCartQuantity(item.slug, quantity))}
                    onRemove={() => setItems(removeCartItem(item.slug))}
                  />
                ))}
              </ul>
              <button className="clear-cart-button" type="button" onClick={handleClear}>
                خالی کردن سبد خرید
              </button>
            </section>

            <aside className="cart-summary">
              <h2>خلاصهٔ سفارش</h2>
              <div className="cart-summary-row">
                <span>جمع کل</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p>هزینهٔ ارسال و پرداخت در مرحلهٔ بعد محاسبه می‌شود.</p>
              <button type="button" onClick={handleCheckout} disabled={isCheckingOut}>
                {isCheckingOut ? "در حال ثبت…" : "ادامهٔ ثبت سفارش"}
              </button>
              {checkoutMessage && <small role="status">{checkoutMessage}</small>}
            </aside>
          </div>
        )}
      </main>
      <WebEyewearFooter />
    </div>
  );
}
