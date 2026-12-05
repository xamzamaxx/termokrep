import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SUPPORTED_LOCALES } from '../i18n/types';

interface HeaderProps {
  cartPacksCount: number;
  onOpenCart: () => void;
}

export function Header({ cartPacksCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  const navLinks = [
    { href: '#catalog', label: t.header.catalog },
    { href: '#calculator', label: t.header.calculator },
    { href: '#wall-guide', label: t.header.wallGuide },
    { href: '#delivery', label: t.header.delivery },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F7F7F5]/95 backdrop-blur-sm border-b border-[#E2E2DE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-6">
        <a
          href="#top"
          className="text-xl font-bold tracking-tight text-[#181A1F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9531E]"
        >
          {t.brandName}
        </a>

        <nav aria-label={t.header.navAriaLabel} className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4A4E56] hover:text-[#181A1F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9531E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.languageSwitcher.ariaLabel}
            className="inline-flex items-center p-0.5 rounded-lg bg-[#ECECE9] border border-[#D4D4CF] shrink-0"
          >
            {SUPPORTED_LOCALES.map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={active}
                  aria-label={t.languageSwitcher.names[code]}
                  className={`px-2 py-1.5 text-xs font-semibold uppercase tracking-wide rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E] ${
                    active
                      ? 'bg-white text-[#181A1F] shadow-xs'
                      : 'text-[#4A4E56] hover:text-[#181A1F]'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={t.header.openCartAria(cartPacksCount)}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 text-sm font-semibold text-white bg-[#181A1F] hover:bg-[#2B2F38] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9531E]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t.header.cart}</span>
            <span className="tabular-nums font-mono text-xs text-[#E5E7EB]">
              ({cartPacksCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.header.closeMenuAria : t.header.openMenuAria}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D4D4CF] bg-white text-[#181A1F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9531E]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label={t.header.mobileNavAriaLabel}
          className="md:hidden border-t border-[#E2E2DE] bg-white px-4 py-3 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-2 text-sm font-medium text-[#181A1F] hover:bg-[#F7F7F5] rounded-md"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
