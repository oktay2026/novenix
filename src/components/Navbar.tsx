import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {COMPANY_INFO} from '../data/novenixData';

interface NavbarProps {
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  {label: 'Yetenekler', href: '#yetenekler'},
  {label: 'Ürünler', href: '#urunler'},
  {label: 'Sektörler', href: '#sektorler'},
  {label: 'Süreç', href: '#surec'},
  {label: 'Hakkımızda', href: '#iletisim'},
];

export function Navbar({onRequestQuote}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 h-16 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#DCE2EA] bg-white/95 backdrop-blur-md'
          : 'border-[#DCE2EA]/80 bg-[#F6F8FB]/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#ust"
          className="font-display text-xl font-bold tracking-[-0.03em] text-[#0F172A] whitespace-nowrap shrink-0"
        >
          {COMPANY_INFO.brand}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Ana menü"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0F172A] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-[#0256B3] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0256B3] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#01428A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Teklif Al
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DCE2EA] bg-white text-[#0F172A] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="border-b border-[#DCE2EA] bg-white px-6 py-5 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobil menü">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center border-b border-[#EDF1F6] text-[15px] font-medium text-[#0F172A] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestQuote();
              }}
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0256B3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#01428A] cursor-pointer"
            >
              Teklif Al
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
