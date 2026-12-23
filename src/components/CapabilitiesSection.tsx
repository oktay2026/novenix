import {ArrowUpRight} from 'lucide-react';
import {CAPABILITIES, type CapabilityItem} from '../data/novenixData';
import {ResilientImage} from './ResilientImage';

interface CapabilitiesSectionProps {
  onSelectCapability: (item: CapabilityItem) => void;
}

export function CapabilitiesSection({onSelectCapability}: CapabilitiesSectionProps) {
  const [featured, ...rest] = CAPABILITIES;

  return (
    <section id="yetenekler" className="w-full border-b border-[#DCE2EA] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-[13px] font-medium text-[#0256B3]">Mühendislik Yetkinlikleri</p>
            <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0F172A]">
              Donanım, yazılım ve mekaniği tek çatı altında birleştiriyoruz.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-[1.6] text-[#475569]">
            Ayrı tedarikçiler arasındaki koordinasyon kaybını azaltın; her disiplinin
            teslimat kapsamını incelemek için bir başlık seçin.
          </p>
        </div>

        {/* Asymmetric bento layout */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured capability spanning 7 cols */}
          <button
            type="button"
            onClick={() => onSelectCapability(featured)}
            className="group flex flex-col overflow-hidden rounded-lg border border-[#DCE2EA] bg-[#F6F8FB] text-left transition-colors duration-200 hover:border-[#0256B3] lg:col-span-7 cursor-pointer"
          >
            {featured.image && (
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#DCE2EA] bg-[#0B1220]">
                <ResilientImage
                  src={featured.image}
                  alt={featured.imageAlt ?? featured.title}
                  fallbackLabel={featured.title}
                  dark
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between gap-6 p-7">
              <div className="space-y-3">
                <p className="text-[12px] font-medium text-[#64748B]">
                  {featured.meta}
                </p>
                <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#0F172A]">
                  <span className="mr-2 font-mono text-[16px] font-medium text-[#0256B3] tabular-nums">
                    {featured.index}
                  </span>
                  {featured.title}
                </h3>
                <p className="max-w-[58ch] text-[15px] leading-[1.65] text-[#475569]">
                  {featured.shortDesc}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#DCE2EA] pt-4 text-sm font-medium text-[#0F172A] group-hover:text-[#0256B3]">
                <span>Kapsam ve teknik özellikleri gör</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          </button>

          {/* Right stacked capabilities spanning 5 cols */}
          <div className="flex flex-col divide-y divide-[#DCE2EA] overflow-hidden rounded-lg border border-[#DCE2EA] bg-white lg:col-span-5">
            {rest.slice(0, 2).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCapability(item)}
                className="group flex flex-1 flex-col justify-between gap-5 p-7 text-left transition-colors duration-150 hover:bg-[#F6F8FB] cursor-pointer"
              >
                <div className="space-y-2.5">
                  <p className="text-[12px] font-medium text-[#64748B]">{item.meta}</p>
                  <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[#0F172A]">
                    <span className="mr-2 font-mono text-[15px] font-medium text-[#0256B3] tabular-nums">
                      {item.index}
                    </span>
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#475569]">
                    {item.shortDesc}
                  </p>
                </div>

                <div className="flex items-center justify-between text-sm font-medium text-[#0F172A] group-hover:text-[#0256B3]">
                  <span>Teknik detaylar</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Bottom 2 balanced cards */}
          {rest.slice(2).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCapability(item)}
              className="group flex flex-col justify-between gap-5 rounded-lg border border-[#DCE2EA] bg-[#F6F8FB] p-7 text-left transition-colors duration-150 hover:border-[#0256B3] lg:col-span-6 cursor-pointer"
            >
              <div className="space-y-2.5">
                <p className="text-[12px] font-medium text-[#64748B]">{item.meta}</p>
                <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[#0F172A]">
                  <span className="mr-2 font-mono text-[15px] font-medium text-[#0256B3] tabular-nums">
                    {item.index}
                  </span>
                  {item.title}
                </h3>
                <p className="max-w-[54ch] text-[15px] leading-[1.6] text-[#475569]">
                  {item.shortDesc}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#DCE2EA] pt-4 text-sm font-medium text-[#0F172A] group-hover:text-[#0256B3]">
                <span>Kapsam ve teslimatları gör</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
