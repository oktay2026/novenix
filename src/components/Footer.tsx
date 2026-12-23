import {Download} from 'lucide-react';
import {COMPANY_INFO} from '../data/novenixData';

export function Footer() {
  return (
    <footer className="w-full bg-[#0B1220] text-slate-300">
      <div className="mx-auto max-w-[1280px] px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#1F2B42] pb-12 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <a
              href="#ust"
              className="font-display text-xl font-bold tracking-[-0.03em] text-white"
            >
              {COMPANY_INFO.brand}
            </a>
            <p className="max-w-sm text-[14px] leading-[1.65] text-slate-400">
              {COMPANY_INFO.legalName}. Elektronik Ar-Ge, gömülü sistemler,
              akıllı dolap teknolojileri ve endüstriyel otomasyon çözümleri.
            </p>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="text-[13px] font-semibold text-white">Kurumsal</h3>
            <ul className="space-y-2 text-[14px] text-slate-400">
              <li>
                <a href="#yetenekler" className="transition-colors hover:text-white">
                  Yetenekler
                </a>
              </li>
              <li>
                <a href="#urunler" className="transition-colors hover:text-white">
                  Ürünler
                </a>
              </li>
              <li>
                <a href="#sektorler" className="transition-colors hover:text-white">
                  Sektörler
                </a>
              </li>
              <li>
                <a href="#surec" className="transition-colors hover:text-white">
                  Süreç
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h3 className="text-[13px] font-semibold text-white">Markalar</h3>
            <ul className="space-y-2 text-[14px] text-slate-400">
              <li>
                <a href="#urunler" className="transition-colors hover:text-white">
                  NovXLockers
                </a>
              </li>
              <li>
                <a href="#urunler" className="transition-colors hover:text-white">
                  Solderprof
                </a>
              </li>
              <li>
                <a href="#urunler" className="transition-colors hover:text-white">
                  Savunma Sistemleri
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="text-[13px] font-semibold text-white">İletişim</h3>
            <div className="space-y-2 text-[14px] leading-[1.6] text-slate-400">
              <p>{COMPANY_INFO.address}</p>
              <p className="font-mono text-[13px] text-slate-300 tabular-nums">
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={COMPANY_INFO.emailHref} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-[13px] text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.legalName}</p>
          <div className="flex items-center gap-5">
            <a
              href="/novenix-web-site.zip"
              download="novenix-web-site.zip"
              className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Siteyi İndir (.zip)</span>
            </a>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <p>{COMPANY_INFO.city}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
