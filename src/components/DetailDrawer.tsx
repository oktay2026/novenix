import {useEffect} from 'react';
import {ArrowRight, Check, X} from 'lucide-react';
import type {CapabilityItem, ProductItem} from '../data/novenixData';
import {ResilientImage} from './ResilientImage';

export type DrawerSelection =
  | {kind: 'capability'; item: CapabilityItem}
  | {kind: 'product'; item: ProductItem}
  | null;

interface DetailDrawerProps {
  selection: DrawerSelection;
  onClose: () => void;
  onRequestQuote: (topic: string) => void;
}

export function DetailDrawer({selection, onClose, onRequestQuote}: DetailDrawerProps) {
  useEffect(() => {
    if (!selection) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selection, onClose]);

  if (!selection) return null;

  const isProduct = selection.kind === 'product';
  const title = isProduct ? selection.item.name : selection.item.title;
  const meta = isProduct
    ? `${selection.item.brand} · ${selection.item.categoryLabel}`
    : selection.item.meta;
  const description = isProduct ? selection.item.description : selection.item.fullDesc;
  const bulletTitle = isProduct ? 'Öne Çıkan Özellikler' : 'Teslimat Kapsamı';
  const bullets = isProduct ? selection.item.highlights : selection.item.deliverables;
  const specs = selection.item.specs;
  const inquiryTopic = selection.item.inquiryTopic;
  const image = selection.item.image;
  const imageAlt = selection.item.imageAlt ?? title;
  const imageClassName = isProduct ? selection.item.imageClassName : undefined;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#0B1220]/60 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div className="relative z-10 flex h-full w-full max-w-[560px] flex-col bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#DCE2EA] px-6 py-5 sm:px-8">
          <div className="space-y-1.5">
            <p className="text-[12px] font-medium text-[#0256B3]">{meta}</p>
            <h2
              id="detail-drawer-title"
              className="font-display text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0F172A]"
            >
              {!isProduct && (
                <span className="mr-2 font-mono text-[16px] font-medium text-[#0256B3] tabular-nums">
                  {selection.item.index}
                </span>
              )}
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Detay panelini kapat"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#DCE2EA] text-[#334155] transition-colors hover:bg-[#F6F8FB] hover:text-[#0F172A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {image && (
            <div className="mb-6 aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#DCE2EA] bg-[#0B1220]">
              <ResilientImage
                src={image}
                alt={imageAlt}
                fallbackLabel={title}
                dark
                className={`h-full w-full object-cover ${
                  imageClassName ?? 'object-center'
                }`}
              />
            </div>
          )}

          <p className="text-[15px] leading-[1.7] text-[#334155]">{description}</p>

          {/* Technical spec table */}
          <div className="mt-8">
            <h3 className="font-display text-[15px] font-semibold text-[#0F172A]">
              Teknik Özellikler
            </h3>
            <dl className="mt-3 divide-y divide-[#DCE2EA] border-y border-[#DCE2EA]">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-[13px] font-medium text-[#64748B] sm:col-span-5">
                    {spec.label}
                  </dt>
                  <dd className="font-mono text-[13px] text-[#0F172A] tabular-nums sm:col-span-7">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Deliverables / Highlights */}
          <div className="mt-8">
            <h3 className="font-display text-[15px] font-semibold text-[#0F172A]">
              {bulletTitle}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-[#334155]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0256B3]"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE2EA] bg-[#F6F8FB] px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#DCE2EA] bg-white px-4 py-2 text-sm font-medium text-[#334155] transition-colors hover:bg-[#EDF1F6] hover:text-[#0F172A] cursor-pointer"
          >
            Kapat
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote(inquiryTopic);
            }}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#0256B3] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#01428A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Bu Çözüm İçin Teklif İste</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
