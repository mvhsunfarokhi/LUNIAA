"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import {
  WebEyewearFooter,
  WebEyewearHeader,
} from "@/components/sites/web-eyewear/site-shell";
import { getLocalProductHref } from "@/components/sites/web-eyewear/product-links";

type FilterName = "All" | "Round" | "Square" | "Rectangular" | "Pilot" | "Mask" | "Faces";

type Product = {
  name: string;
  price: string;
  category: Exclude<FilterName, "All" | "Faces">;
  image: string;
  hoverImage: string;
  href: string;
};

const sourceRoot = "https://www.web-eyewear.com";
const assetRoot = "/sites/web-eyewear/optical";

const products: Product[] = [
  {
    name: "WE5483",
    price: "۴٬۲۰۰٬۰۰۰ تومان",
    category: "Rectangular",
    image: assetRoot + "/WE5483_092_08-1.jpg",
    hoverImage: assetRoot + "/WE5483_092_01-1.jpg",
    href: sourceRoot + "/product/we5483-092/",
  },
  {
    name: "WE5483",
    price: "۴٬۲۰۰٬۰۰۰ تومان",
    category: "Rectangular",
    image: assetRoot + "/WE5483_098_08-1.jpg",
    hoverImage: assetRoot + "/WE5483_098_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5483-098/",
  },
  {
    name: "WE5484",
    price: "۳٬۵۰۰٬۰۰۰ تومان",
    category: "Square",
    image: assetRoot + "/WE5484_001_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5484_001_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5484-001/",
  },
  {
    name: "WE5484",
    price: "۳٬۵۰۰٬۰۰۰ تومان",
    category: "Square",
    image: assetRoot + "/WE5484_020_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5484_020_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5484-020/",
  },
  {
    name: "WE5484",
    price: "۳٬۵۰۰٬۰۰۰ تومان",
    category: "Square",
    image: assetRoot + "/Frame-1-768x768.webp",
    hoverImage: assetRoot + "/WE5484_041_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5484-041/",
  },
  {
    name: "WE5484",
    price: "۳٬۵۰۰٬۰۰۰ تومان",
    category: "Square",
    image: assetRoot + "/WE5484_052_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5484_052_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5484-052/",
  },
  {
    name: "WE5485",
    price: "۳٬۵۰۰٬۰۰۰ تومان",
    category: "Square",
    image: assetRoot + "/WE5485_001_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5485_001_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5485-001/",
  },
  {
    name: "WE5485",
    price: "۳٬۵۰۰٬۰۰۰ تومان",
    category: "Square",
    image: assetRoot + "/WE5485_052_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5485_052_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5485-052/",
  },
  {
    name: "WE5485",
    price: "۳٬۵۰۰٬۰۰۰ تومان",
    category: "Square",
    image: assetRoot + "/WE5485_090_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5485_090_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5485-090/",
  },
  {
    name: "WE5485",
    price: "۳٬۵۰۰٬۰۰۰ تومان",
    category: "Square",
    image: assetRoot + "/WE5485_093_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5485_093_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5485-093/",
  },
  {
    name: "WE5486",
    price: "۳٬۷۵۰٬۰۰۰ تومان",
    category: "Square",
    image: assetRoot + "/WE5486_009_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5486_009_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5486-009/",
  },
  {
    name: "WE5486",
    price: "۳٬۷۵۰٬۰۰۰ تومان",
    category: "Square",
    image: assetRoot + "/WE5486_017_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5486_017_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5486-017/",
  },
  {
    name: "WE5486",
    price: "۳٬۷۵۰٬۰۰۰ تومان",
    category: "Square",
    image: assetRoot + "/WE5486_037_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5486_037_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5486-037/",
  },
  {
    name: "WE5487",
    price: "۳٬۷۵۰٬۰۰۰ تومان",
    category: "Round",
    image: assetRoot + "/WE5487_002_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5487_002_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5487-002/",
  },
  {
    name: "WE5487",
    price: "۳٬۷۵۰٬۰۰۰ تومان",
    category: "Round",
    image: assetRoot + "/WE5487_013_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5487_013_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5487-013/",
  },
  {
    name: "WE5487",
    price: "۳٬۷۵۰٬۰۰۰ تومان",
    category: "Round",
    image: assetRoot + "/WE5487_091_08-1-768x768.jpg",
    hoverImage: assetRoot + "/WE5487_091_01-1-768x768.jpg",
    href: sourceRoot + "/product/we5487-091/",
  },
];

const filters: FilterName[] = ["All", "Round", "Square", "Rectangular", "Pilot", "Mask", "Faces"];

const filterLabels: Record<FilterName, string> = {
  All: "همه",
  Round: "گرد",
  Square: "مربع",
  Rectangular: "مستطیل",
  Pilot: "خلبانی",
  Mask: "ماسک",
  Faces: "فرم صورت",
};

function ProductCard({ product, priority }: { product: Product; priority: boolean }) {
  return (
    <li className="product-card">
      <a
        className="product-visual"
        href={getLocalProductHref(product.href)}
        target="_blank"
        rel="noreferrer"
        aria-label={"مشاهدهٔ " + product.name}
      >
        <Image
          className="product-image product-image-main"
          src={product.image}
          alt={product.name}
          width={768}
          height={768}
          sizes="(max-width: 991px) 50vw, 25vw"
          priority={priority}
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

export function OpticalCatalog() {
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
        activeSection="optical"
        searchValue={search}
        onSearchChange={setSearch}
        catalogue={{
          section: "optical",
          activeFilter,
          filters: filters.map((filter) => ({ value: filter, label: filterLabels[filter] })),
          onFilterChange: (value) => selectFilter(value as FilterName),
        }}
      />

      <div className="category-strip optical-category-strip" role="tablist" aria-label="فرم‌های عینک طبی">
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
            visibleProducts.map((product, index) => (
              <ProductCard key={product.href + "-" + index} product={product} priority={index < 4} />
            ))
          ) : (
            <li className="empty-results">محصولی پیدا نشد.</li>
          )}
        </ul>

        <nav className="pagination" aria-label="صفحه‌بندی محصولات طبی">
          <span className="page-current" aria-current="page">
            ۱
          </span>
          {[2, 3, 4, 5, 6].map((page) => (
            <a key={page} href={"/product-category/optical/?page=" + page}>
              {page.toLocaleString("fa-IR")}
            </a>
          ))}
          <a href="/product-category/optical/?page=2" aria-label="صفحهٔ بعد">
            <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </nav>
      </main>

      <WebEyewearFooter />
    </div>
  );
}
