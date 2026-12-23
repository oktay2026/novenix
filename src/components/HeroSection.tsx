import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {COMPANY_INFO, HERO_PILLARS, MEDIA_ASSETS} from '../data/novenixData';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  onStartProject: () => void;
}

export function HeroSection({onStartProject}: HeroSectionProps) {
  return (
    <section id="ust" className="w-full border-b border-[#DCE2EA] bg-[#F6F8FB]">
      <div className="mx-auto max-w-[1280px] px-6 pt-12 pb-12 lg:px-10 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-6">
              <p className="text-[13px] font-medium tracking-[0.01em] text-[#475569]">
                <span>{COMPANY_INFO.city}</span>
                <span className="mx-2 text-[#94A3B8]" aria-hidden="true">
                  ·
                </span>
                <span>Elektronik Ar-Ge Laboratuvarı</span>
              </p>

              <h1 className="font-display text-[clamp(2.25rem,3.9vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0F172A]">
                Fikirden üretime, uçtan uca elektronik Ar-Ge.
              </h1>

              <p className="max-w-[52ch] text-[16px] leading-[1.65] text-[#475569]">
                Novenix Teknoloji; savunma, havacılık, akıllı şehirler ve endüstriyel
                üretim için şematik PCB tasarımından gömülü yazılıma, mekanik analizden
                seri üretime kadar entegre mühendislik sistemleri geliştirir.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0256B3] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#01428A] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Projenizi Başlatın</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#urunler"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#0F172A] underline decoration-[#94A3B8] underline-offset-4 transition-colors duration-150 hover:text-[#0256B3] hover:decoration-[#0256B3] whitespace-nowrap shrink-0"
              >
                <span>Ürün Ailesini İncele</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right visual anchor */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-lg border border-[#DCE2EA] bg-[#EDF1F6] aspect-[16/10] lg:aspect-auto lg:min-h-[440px]">
              <ResilientImage
                src={MEDIA_ASSETS.heroLab}
                alt="Novenix Teknoloji Ataşehir elektronik Ar-Ge laboratuvarında devre kartı doğrulama çalışması"
                fallbackLabel="Novenix Elektronik Ar-Ge Laboratuvarı"
                priority
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column hairline discipline strip below the hero split */}
        <div className="mt-12 grid grid-cols-1 border-t border-[#DCE2EA] pt-7 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          {HERO_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.label}
              className={`py-3 sm:py-2 ${
                idx > 0 ? 'lg:border-l lg:border-[#DCE2EA] lg:pl-8' : ''
              }`}
            >
              <p className="font-display text-[15px] font-semibold tracking-[-0.01em] text-[#0F172A]">
                {pillar.label}
              </p>
              <p className="mt-1 text-[13px] leading-[1.5] text-[#64748B]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
