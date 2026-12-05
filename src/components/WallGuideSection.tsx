import { CONTACT_INFO, IMAGES } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { LocationMapCard } from './LocationMapCard';
import { ResilientImage } from './ResilientImage';

export function WallGuideSection() {
  const { t } = useLanguage();

  return (
    <>
      <section id="wall-guide" className="scroll-mt-16 py-14 lg:py-20 border-b border-[#E2E2DE] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#E2E2DE] bg-[#ECECE9]">
                <ResilientImage
                  src={IMAGES.heroNailgun}
                  alt={t.wallGuide.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181A1F]">
                {t.wallGuide.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A4E56]">
                {t.wallGuide.description}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.wallGuide.wallTypes.map((item) => (
              <div
                key={item.index}
                className="p-6 rounded-xl border border-[#E2E2DE] bg-[#F7F7F5]"
              >
                <div className="text-xs font-mono text-[#5C6068] tabular-nums">
                  {item.index} · {item.depth}
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#181A1F]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4E56]">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="delivery" className="scroll-mt-16 py-14 lg:py-16 bg-[#F7F7F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-[#181A1F]">
              {t.wallGuide.deliveryHeading}
            </h2>
            <a
              href={CONTACT_INFO.phoneHref}
              className="text-base font-bold font-mono text-[#D9531E] hover:underline whitespace-nowrap"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.wallGuide.deliveryTerms.map((term) => (
              <div
                key={term.title}
                className="p-6 rounded-xl border border-[#E2E2DE] bg-white"
              >
                <h3 className="text-base font-bold text-[#181A1F]">{term.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4E56]">{term.text}</p>
              </div>
            ))}
          </div>
          <LocationMapCard />
        </div>
      </section>
    </>
  );
}
