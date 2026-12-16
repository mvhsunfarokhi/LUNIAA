"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import {
  WebEyewearFooter,
  WebEyewearHeader,
} from "@/components/sites/web-eyewear/site-shell";
import { getLocalProductHref } from "@/components/sites/web-eyewear/product-links";

type FilterName = "All" | "Round" | "Square" | "Rectangular" | "Pilot" | "Faces";

type Product = {
  name: string;
  price: string;
  category: Exclude<FilterName, "All" | "Faces">;
  image: string;
  hoverImage: string;
  href: string;
};

const sourceRoot = "https://www.web-eyewear.com";
const assetRoot = "/sites/web-eyewear/products";

const products: Product[] = [
  {
    name: "WE0403",
    price: "۳٬۴۵۰٬۰۰۰ تومان",
    category: "Round",
    image: `${assetRoot}/WE0403_15K_08-1-768x768.jpg`,
    hoverImage: `${assetRoot}/WE0403_15K_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0403-15k/`,
  },
  {
    name: "WE0403",
    price: "۳٬۴۵۰٬۰۰۰ تومان",
    category: "Round",
    image: `${assetRoot}/WE0403_09B_08-1-768x768.jpg`,
    hoverImage: `${assetRoot}/WE0403_09B_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0403-09b/`,
  },
  {
    name: "WE0403",
    price: "۳٬۴۵۰٬۰۰۰ تومان",
    category: "Round",
    image: `${assetRoot}/WE0403_37E_08-1-768x768.jpg`,
    hoverImage: `${assetRoot}/WE0403_37E_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0403-37e/`,
  },
  {
    name: "WE0402",
    price: "۳٬۶۵۰٬۰۰۰ تومان",
    category: "Round",
    image: `${assetRoot}/WE0402_01A_08-1-768x768.jpg`,
    hoverImage: `${assetRoot}/WE0402_01A_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0402-2/`,
  },
  {
    name: "WE0402",
    price: "۳٬۶۵۰٬۰۰۰ تومان",
    category: "Round",
    image: `${assetRoot}/WE0402_52N_08-1-768x768.jpg`,
    hoverImage: `${assetRoot}/WE0402_52N_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0402/`,
  },
  {
    name: "WE0402",
    price: "۳٬۶۵۰٬۰۰۰ تومان",
    category: "Round",
    image: `${assetRoot}/Sito3-768x768.webp`,
    hoverImage: `${assetRoot}/WE0402_05W_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0402-3/`,
  },
  {
    name: "WE0401",
    price: "۳٬۶۵۰٬۰۰۰ تومان",
    category: "Rectangular",
    image: `${assetRoot}/Sito-768x768.webp`,
    hoverImage: `${assetRoot}/WE0401_50V_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0401-50v/`,
  },
  {
    name: "WE0401",
    price: "۳٬۶۵۰٬۰۰۰ تومان",
    category: "Rectangular",
    image: `${assetRoot}/WE0401_20E_08-1-768x768.jpg`,
    hoverImage: `${assetRoot}/WE0401_20E_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0401-2/`,
  },
  {
    name: "WE0401",
    price: "۳٬۶۵۰٬۰۰۰ تومان",
    category: "Rectangular",
    image: `${assetRoot}/WE0401_01A_08-1-768x768.jpg`,
    hoverImage: `${assetRoot}/WE0401_01A_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0401/`,
  },
  {
    name: "WE5467-CL",
    price: "۳٬۰۰۰٬۰۰۰ تومان",
    category: "Square",
    image: `${assetRoot}/WE5467_001_08-768x768.jpg`,
    hoverImage: `${assetRoot}/WE5467_001_01-768x768.jpg`,
    href: `${sourceRoot}/product/we5467-cl-01v/`,
  },
  {
    name: "WE5468-CL",
    price: "۳٬۰۰۰٬۰۰۰ تومان",
    category: "Round",
    image: `${assetRoot}/WE5468_001_08-768x768.jpg`,
    hoverImage: `${assetRoot}/WE5468_001_01-768x768.jpg`,
    href: `${sourceRoot}/product/we5468-cl-01v/`,
  },
  {
    name: "WE0328",
    price: "۳٬۴۵۰٬۰۰۰ تومان",
    category: "Round",
    image: `${assetRoot}/WE0328_41V_08-1-768x768.jpg`,
    hoverImage: `${assetRoot}/WE0328_41V_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0328-41v/`,
  },
  {
    name: "WE0328",
    price: "۳٬۴۵۰٬۰۰۰ تومان",
    category: "Round",
    image: `${assetRoot}/WE0328_41N_08-1-768x768.jpg`,
    hoverImage: `${assetRoot}/WE0328_41N_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0328-41n/`,
  },
  {
    name: "WE0400",
    price: "۴٬۸۰۰٬۰۰۰ تومان",
    category: "Pilot",
    image: `${assetRoot}/WE0400_02J-4-WEB_EYEWEAR-039-1-768x768.jpg`,
    hoverImage: `${assetRoot}/WE0400_02J_01-1-768x768.jpg`,
    href: `${sourceRoot}/product/we0400-02j/`,
  },
  {
    name: "WE0400",
    price: "۴٬۲۰۰٬۰۰۰ تومان",
    category: "Pilot",
    image: `${assetRoot}/WE0400_02A_08-1-1800x1800.jpg`,
    hoverImage: `${assetRoot}/WE0400_02A_01-1.jpg`,
    href: `${sourceRoot}/product/we0400-02a/`,
  },
  {
    name: "WE0399",
    price: "۴٬۲۰۰٬۰۰۰ تومان",
    category: "Pilot",
    image: `${assetRoot}/WE0399_01A_08-1-1800x1800.jpg`,
    hoverImage: `${assetRoot}/WE0399_01A_01-1.jpg`,
    href: `${sourceRoot}/product/we0399-01a/`,
  },
];

const filters: FilterName[] = ["All", "Round", "Square", "Rectangular", "Pilot", "Faces"];

const filterLabels: Record<FilterName, string> = {
  All: "همه",
  Round: "گرد",
  Square: "مربع",
  Rectangular: "مستطیل",
  Pilot: "خلبانی",
  Faces: "فرم صورت",
};

function ProductCard({ product }: { product: Product }) {
  return (
    <li className="product-card">
      <a
        className="product-visual"
        href={getLocalProductHref(product.href)}
        target="_blank"
        rel="noreferrer"
        aria-label={`مشاهدهٔ ${product.name}`}
      >
        <Image
          className="product-image product-image-main"
          src={product.image}
          alt={product.name}
          width={768}
          height={768}
          sizes="(max-width: 991px) 50vw, 25vw"
          priority={product === products[0] || product === products[1] || product === products[2] || product === products[3]}
        />
        <Image
          className="product-image product-image-secondary"
          src={product.hoverImage}
          alt=""
          width={768}
          height={768}
          sizes="(max-width: 991px) 50vw, 25vw"
        />
      </a>
      <div className="product-meta">
        <a href={getLocalProductHref(product.href)}>
          <h2>{product.name}</h2>
        </a>
        <span className="sr-only">{product.price.replace("SRP", "قیمت پیشنهادی")}</span>
      </div>
    </li>
  );
}

export function SunCatalog() {
  const [activeFilter, setActiveFilter] = useState<FilterName>("All");
  const [search, setSearch] = useState("");

  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesFilter =
        activeFilter === "All" || activeFilter === "Faces" || product.category === activeFilter;
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch) ||
        filterLabels[product.category].toLowerCase().includes(normalizedSearch);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  const selectFilter = (filter: FilterName) => {
    setActiveFilter(filter);
  };

  return (
    <div className="web-eyewear-page">
      <WebEyewearHeader
        activeSection="sun"
        searchValue={search}
        onSearchChange={setSearch}
        catalogue={{
          section: "sun",
          activeFilter,
          filters: filters.map((filter) => ({ value: filter, label: filterLabels[filter] })),
          onFilterChange: (value) => selectFilter(value as FilterName),
        }}
      />

      <div className="category-strip" role="tablist" aria-label="فرم‌های عینک آفتابی">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={activeFilter === filter}
            className={activeFilter === filter ? "selected" : ""}
            onClick={() => selectFilter(filter)}
          >
            {filterLabels[filter]}
          </button>
        ))}
      </div>

      <main className="site-main">
        <ul className="product-grid">
          {visibleProducts.length > 0 ? (
            visibleProducts.map((product, index) => <ProductCard key={`${product.href}-${index}`} product={product} />)
          ) : (
            <li className="empty-results">محصولی پیدا نشد.</li>
          )}
        </ul>

        <nav className="pagination" aria-label="صفحه‌بندی محصولات">
          <span className="page-current" aria-current="page">
            ۱
          </span>
          <a href="/product-category/sun/?page=2">
            ۲
          </a>
          <a href="/product-category/sun/?page=3">
            ۳
          </a>
          <a href="/product-category/sun/?page=4">
            ۴
          </a>
          <a href="/product-category/sun/?page=5">
            ۵
          </a>
          <a href="/product-category/sun/?page=2" aria-label="صفحهٔ بعد">
            <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </nav>
      </main>

      <WebEyewearFooter />
    </div>
  );
}
