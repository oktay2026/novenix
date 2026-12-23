import {useMemo, useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  PRODUCT_FILTERS,
  PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from '../data/novenixData';
import {ResilientImage} from './ResilientImage';

interface ProductsSectionProps {
  onSelectProduct: (product: ProductItem) => void;
}

export function ProductsSection({onSelectProduct}: ProductsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>('all');

  const visibleProducts = useMemo(() => {
    if (activeFilter === 'all') return PRODUCTS;
    return PRODUCTS.filter((product) => product.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="urunler"
      className="w-full border-b border-[#1F2B42] bg-[#0B1220] py-20 text-slate-100 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-[13px] font-medium tracking-[0.01em] text-[#7DB4F5]">
              Ürün ve Marka Ailesi
            </p>
            <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
              Sahada çalışan tescilli sistemlerimiz.
            </h2>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Ürün kategorisi filtresi"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#1F2B42] bg-[#121C2F] p-1"
          >
            {PRODUCT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0256B3] text-white'
                      : 'text-slate-300 hover:bg-[#1A2740] hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product cards grid */}
        <div
          className={`mt-12 grid grid-cols-1 gap-6 ${
            visibleProducts.length === 1
              ? 'lg:grid-cols-1'
              : visibleProducts.length === 2
                ? 'md:grid-cols-2'
                : 'lg:grid-cols-3'
          }`}
        >
          {visibleProducts.map((product) => {
            const isSingle = visibleProducts.length === 1;
            return (
              <article
                key={product.id}
                className={`group overflow-hidden rounded-lg border border-[#1F2B42] bg-[#121C2F] transition-colors duration-200 hover:border-[#4C8EE0] ${
                  isSingle ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#0F172A] ${
                    isSingle
                      ? 'aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[360px]'
                      : 'aspect-[4/3] w-full border-b border-[#1F2B42]'
                  }`}
                >
                  <ResilientImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackLabel={`${product.brand} — ${product.name}`}
                    dark
                    className={`h-full w-full object-cover transition-transform duration-300 ${
                      product.imageClassName
                        ? `${product.imageClassName} group-hover:brightness-105`
                        : 'object-center group-hover:scale-[1.03]'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B1220]/70 to-transparent"
                  />
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between gap-6 p-7 ${
                    isSingle ? 'lg:col-span-6 lg:p-10' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <p className="text-[12px] font-medium tracking-[0.01em] text-slate-400">
                      <span className="text-slate-200">{product.brand}</span>
                      <span className="mx-2 text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span>{product.categoryLabel}</span>
                    </p>
                    <h3 className="font-display text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] text-white">
                      {product.name}
                    </h3>
                    <p className="text-[15px] leading-[1.65] tracking-[0.005em] text-slate-300">
                      {isSingle ? product.description : product.summary}
                    </p>

                    {isSingle && (
                      <ul className="space-y-2 border-t border-[#1F2B42] pt-5 text-[14px] text-slate-200">
                        {product.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4C8EE0]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-[#1F2B42] pt-4">
                    <span className="font-mono text-[12px] text-slate-400 tabular-nums">
                      {product.specs.length} teknik özellik
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[#7DB4F5] transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Teknik Föyü Aç</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
