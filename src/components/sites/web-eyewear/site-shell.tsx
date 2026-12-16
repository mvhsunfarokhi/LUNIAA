"use client";

import Image from "next/image";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { getCartCount, readCart } from "@/components/sites/web-eyewear/cart";

export type CatalogueFilter = {
  value: string;
  label: string;
};

export type SiteSection = "about" | "sun" | "optical" | "journal" | "storeFinder" | "contact" | "aiStylist";

type CatalogueConfig = {
  section: "sun" | "optical";
  activeFilter: string;
  filters: CatalogueFilter[];
  onFilterChange: (value: string) => void;
};

type HeaderProps = {
  activeSection?: SiteSection;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  catalogue?: CatalogueConfig;
};

const links = {
  about: "/about/",
  sun: "/product-category/sun/",
  optical: "/product-category/optical/",
  journal: "/journal/",
  storeFinder: "/store-finder/",
  contact: "/contact-us/",
  aiStylist: "/ai-stylist/",
};

export function WebEyewearHeader({
  activeSection,
  searchValue,
  onSearchChange,
  catalogue,
}: HeaderProps) {
  const [localSearch, setLocalSearch] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCatalogueOpen, setIsCatalogueOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const currentSearch = searchValue ?? localSearch;

  useEffect(() => {
    const refreshCartCount = () => setCartCount(getCartCount(readCart()));
    refreshCartCount();
    window.addEventListener("lunia-cart-updated", refreshCartCount);
    window.addEventListener("storage", refreshCartCount);

    return () => {
      window.removeEventListener("lunia-cart-updated", refreshCartCount);
      window.removeEventListener("storage", refreshCartCount);
    };
  }, []);

  const updateSearch = (value: string) => {
    onSearchChange?.(value);
    if (searchValue === undefined) {
      setLocalSearch(value);
    }
  };

  const selectFilter = (value: string) => {
    catalogue?.onFilterChange(value);
    setIsMenuOpen(false);
    setIsCatalogueOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-shell">
        <a className="brand-cell" href={links.sun} aria-label="خانهٔ LUNIA">
          <Image
            src="/sites/lunia/lunia-wordmark.png"
            alt="LUNIA"
            width={2172}
            height={724}
            priority
          />
        </a>

        <nav className="desktop-nav" aria-label="ناوبری اصلی">
          <a className={activeSection === "about" ? "active" : ""} href={links.about}>
            درباره ما
          </a>
          <a className={activeSection === "sun" ? "active" : ""} href={links.sun}>
            آفتابی
          </a>
          <a className={activeSection === "optical" ? "active" : ""} href={links.optical}>
            طبی
          </a>
          <a className={activeSection === "journal" ? "active" : ""} href={links.journal}>
            مجله
          </a>
          <label className="desktop-search">
            <input
              type="search"
              value={currentSearch}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="جست‌وجو"
              aria-label="جست‌وجوی محصولات"
            />
            <Search size={13} strokeWidth={1.7} aria-hidden="true" />
          </label>
          <a className={activeSection === "storeFinder" ? "active" : ""} href={links.storeFinder}>
            یافتن فروشگاه
          </a>
          <a className="cart-link" href="/cart/">
            سبد خرید
            <span className="cart-count" aria-label={cartCount.toLocaleString("fa-IR") + " محصول"}>
              {cartCount.toLocaleString("fa-IR")}
            </span>
          </a>
        </nav>

        <button
          className="catalogue-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-catalogue"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
          <span>کاتالوگ</span>
        </button>
        <a className="mobile-cart-shortcut" href="/cart/" aria-label="سبد خرید">
          <ShoppingBag size={18} strokeWidth={1.5} aria-hidden="true" />
          <span className="cart-count">{cartCount.toLocaleString("fa-IR")}</span>
        </a>
      </div>

      {isMenuOpen && (
        <nav className="mobile-catalogue" id="mobile-catalogue" aria-label="منوی کاتالوگ">
          <a className={activeSection === "about" ? "active" : ""} href={links.about} onClick={() => setIsMenuOpen(false)}>
            درباره ما
          </a>

          {catalogue?.section === "sun" ? (
            <div className="mobile-menu-group">
              <button type="button" onClick={() => setIsCatalogueOpen((open) => !open)}>
                <span className={activeSection === "sun" ? "active" : ""}>آفتابی</span>
                <ChevronDown
                  size={15}
                  strokeWidth={1.5}
                  className={isCatalogueOpen ? "rotate" : ""}
                  aria-hidden="true"
                />
              </button>
              {isCatalogueOpen && (
                <div className="mobile-submenu">
                  {catalogue.filters.map((filter) => (
                    <button
                      key={filter.value}
                      type="button"
                      className={catalogue.activeFilter === filter.value ? "selected" : ""}
                      onClick={() => selectFilter(filter.value)}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <a className={activeSection === "sun" ? "active" : ""} href={links.sun} onClick={() => setIsMenuOpen(false)}>
              آفتابی
            </a>
          )}

          {catalogue?.section === "optical" ? (
            <div className="mobile-menu-group">
              <button type="button" onClick={() => setIsCatalogueOpen((open) => !open)}>
                <span className={activeSection === "optical" ? "active" : ""}>طبی</span>
                <ChevronDown
                  size={15}
                  strokeWidth={1.5}
                  className={isCatalogueOpen ? "rotate" : ""}
                  aria-hidden="true"
                />
              </button>
              {isCatalogueOpen && (
                <div className="mobile-submenu">
                  {catalogue.filters.map((filter) => (
                    <button
                      key={filter.value}
                      type="button"
                      className={catalogue.activeFilter === filter.value ? "selected" : ""}
                      onClick={() => selectFilter(filter.value)}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <a
              className={activeSection === "optical" ? "active" : ""}
              href={links.optical}
              onClick={() => setIsMenuOpen(false)}
            >
              طبی
            </a>
          )}

          <a className={activeSection === "journal" ? "active" : ""} href={links.journal} onClick={() => setIsMenuOpen(false)}>
            مجله
          </a>
          <a className={activeSection === "aiStylist" ? "active" : ""} href={links.aiStylist} onClick={() => setIsMenuOpen(false)}>
            مشاور هوشمند
          </a>
          <a
            className={activeSection === "storeFinder" ? "active" : ""}
            href={links.storeFinder}
            onClick={() => setIsMenuOpen(false)}
          >
            یافتن فروشگاه
          </a>
          <a className="cart-link" href="/cart/" onClick={() => setIsMenuOpen(false)}>
            <span>سبد خرید</span>
            <span className="cart-count" aria-label={cartCount.toLocaleString("fa-IR") + " محصول"}>
              {cartCount.toLocaleString("fa-IR")}
            </span>
          </a>
          <label className="mobile-search">
            <input
              type="search"
              value={currentSearch}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="جست‌وجوی محصولات"
              aria-label="جست‌وجوی محصولات"
            />
            <Search size={23} strokeWidth={1.5} aria-hidden="true" />
          </label>
        </nav>
      )}
    </header>
  );
}

export function WebEyewearFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <section>
          <h2>درباره ما</h2>
          <a href={links.contact}>
            تماس با ما
          </a>
          <a href={links.journal}>مجله</a>
        </section>
        <section>
          <h2>نشانی</h2>
          <p className="footer-address">تهران، مجتمع مسئولیت ASP، پلاک ۲۴</p>
        </section>
      </div>
      <div className="copyright">
        © LUNIA - Marcolin Spa - Z.i. Villanova 4, 32013 Longarone (BL) - P.IVA 00298010257 - C.F. 01774690273 -
        <a href="https://www.web-eyewear.com/privacy-policy/" target="_blank" rel="noreferrer">
          سیاست حریم خصوصی
        </a>{" "}
        -
        <a href="https://www.web-eyewear.com/cookie-policy/" target="_blank" rel="noreferrer">
          سیاست کوکی‌ها
        </a>
      </div>
    </footer>
  );
}
