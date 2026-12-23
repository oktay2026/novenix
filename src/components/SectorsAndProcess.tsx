import {useState} from 'react';
import {ArrowRight, Check} from 'lucide-react';
import {PROCESS_STEPS, SECTORS} from '../data/novenixData';

interface SectorsAndProcessProps {
  onInquireTopic: (topic: string) => void;
}

export function SectorsAndProcess({onInquireTopic}: SectorsAndProcessProps) {
  const [selectedSectorId, setSelectedSectorId] = useState(SECTORS[0].id);
  const currentSector =
    SECTORS.find((sector) => sector.id === selectedSectorId) ?? SECTORS[0];

  return (
    <>
      {/* Sectors Section */}
      <section id="sektorler" className="w-full border-b border-[#DCE2EA] bg-[#F6F8FB] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[13px] font-medium text-[#0256B3]">Sektörel Deneyim</p>
            <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0F172A]">
              Kritik gereksinimlere sahip sektörler için mühendislik.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left selector list */}
            <div
              role="tablist"
              aria-label="Hizmet verilen sektörler"
              className="flex flex-col divide-y divide-[#DCE2EA] overflow-hidden rounded-lg border border-[#DCE2EA] bg-white lg:col-span-4"
            >
              {SECTORS.map((sector, idx) => {
                const isActive = sector.id === currentSector.id;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedSectorId(sector.id)}
                    className={`flex min-h-[56px] w-full items-center justify-between px-6 py-4 text-left text-[15px] font-medium transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#0F172A] text-white'
                        : 'text-[#334155] hover:bg-[#EDF1F6] hover:text-[#0F172A]'
                    }`}
                  >
                    <span className="truncate">
                      <span
                        className={`mr-2.5 font-mono text-[13px] tabular-nums ${
                          isActive ? 'text-[#7DB4F5]' : 'text-[#64748B]'
                        }`}
                      >
                        0{idx + 1}.
                      </span>
                      {sector.name}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-opacity duration-150 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right active brief panel */}
            <div
              role="tabpanel"
              className="flex flex-col justify-between gap-8 rounded-lg border border-[#DCE2EA] bg-white p-8 lg:col-span-8 lg:p-10"
            >
              <div className="space-y-5">
                <p className="text-[13px] font-medium text-[#64748B]">
                  {currentSector.exampleScope}
                </p>
                <h3 className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0F172A]">
                  {currentSector.headline}
                </h3>
                <p className="max-w-[62ch] text-[16px] leading-[1.65] text-[#475569]">
                  {currentSector.summary}
                </p>

                <ul className="space-y-3 border-t border-[#EDF1F6] pt-6">
                  {currentSector.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-3 text-[15px] leading-[1.55] text-[#0F172A]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0256B3]"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE2EA] pt-6">
                <span className="text-[13px] text-[#64748B]">
                  Bu sektör için özel mimari ve teknik danışmanlık
                </span>
                <button
                  type="button"
                  onClick={() => onInquireTopic(`${currentSector.name} Projesi`)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0256B3] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#01428A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Görüşme Planla</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="surec" className="w-full border-b border-[#DCE2EA] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-[13px] font-medium text-[#0256B3]">Çalışma Modeli</p>
              <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0F172A]">
                Şeffaf ve ölçülebilir dört adımlı Ar-Ge süreci.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-[1.6] text-[#475569]">
              Her faz sonunda doğrulanmış teknik çıktılar ve test raporları paylaşılır.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#DCE2EA] pt-10 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="font-mono text-[14px] font-medium text-[#0256B3] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[#0F172A]">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#475569]">
                    {step.description}
                  </p>
                </div>

                <p className="border-t border-[#EDF1F6] pt-3 text-[13px] font-medium text-[#64748B]">
                  Çıktı: {step.output}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
