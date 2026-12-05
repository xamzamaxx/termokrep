import { CONTACT_INFO } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#E2E2DE] bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <div className="text-lg font-bold text-[#181A1F]">{t.brandName}</div>
          <p className="mt-1 text-sm text-[#5C6068]">{t.address}</p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#4A4E56]">
          <a href="#catalog" className="hover:text-[#181A1F] transition-colors whitespace-nowrap">
            {t.footer.catalog}
          </a>
          <a href="#calculator" className="hover:text-[#181A1F] transition-colors whitespace-nowrap">
            {t.footer.calculator}
          </a>
          <a href="#wall-guide" className="hover:text-[#181A1F] transition-colors whitespace-nowrap">
            {t.footer.wallGuide}
          </a>
          <a href="#delivery" className="hover:text-[#181A1F] transition-colors whitespace-nowrap">
            {t.footer.delivery}
          </a>
        </div>

        <div className="text-sm font-medium text-[#181A1F] tabular-nums flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <a
            href={CONTACT_INFO.phoneHref}
            className="font-mono text-[#D9531E] hover:underline whitespace-nowrap"
          >
            {CONTACT_INFO.phoneDisplay}
          </a>
          <span className="text-xs text-[#5C6068]">{t.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
