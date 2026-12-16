import {
  getProductBySlug,
  type ProductDetail,
} from "@/components/sites/web-eyewear/product-data";

export type CartItem = ProductDetail & {
  quantity: number;
};

const storageKey = "lunia-cart";

export function readCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(storageKey);
    const parsed = stored ? JSON.parse(stored) : [];
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map((item) => {
      const currentProduct = getProductBySlug(item.slug);
      return currentProduct
        ? { ...currentProduct, quantity: Number(item.quantity) || 1 }
        : item;
    });
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(items));
  window.dispatchEvent(new Event("lunia-cart-updated"));
}

export function addProductToCart(product: ProductDetail, quantity: number) {
  const cart = readCart();
  const existing = cart.find((item) => item.slug === product.slug);
  const next = existing
    ? cart.map((item) =>
        item.slug === product.slug
          ? { ...item, quantity: item.quantity + quantity }
          : item,
      )
    : [...cart, { ...product, quantity }];

  saveCart(next);
  return next;
}

export function updateCartQuantity(slug: string, quantity: number) {
  const next = readCart()
    .map((item) => (item.slug === slug ? { ...item, quantity } : item))
    .filter((item) => item.quantity > 0);

  saveCart(next);
  return next;
}

export function removeCartItem(slug: string) {
  const next = readCart().filter((item) => item.slug !== slug);
  saveCart(next);
  return next;
}

export function clearCart() {
  saveCart([]);
}

export function getCartCount(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}
