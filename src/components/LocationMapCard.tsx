import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsExternalUrl,
} from '../utils/mapsEmbed';

export function LocationMapCard() {
  const { locale, t } = useLanguage();
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const embedUrl = buildGoogleMapsEmbedUrl({
    apiKey: mapsApiKey,
    query: CONTACT_INFO.address,
    zoom: 16,
    language: locale,
    region: 'KG',
  });
  const externalMapUrl = buildGoogleMapsExternalUrl(CONTACT_INFO.address);

  return (
    <div className="mt-6 rounded-xl border border-[#E2E2DE] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      <div className="lg:col-span-4 p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E2E2DE]">
        <div>
          <h3 className="text-lg font-bold text-[#181A1F]">
            {t.locationMap.heading}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4A4E56]">
            {t.locationMap.description}
          </p>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="w-4 h-4 text-[#D9531E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#5C6068]">
                  {t.locationMap.addressLabel}
                </dt>
                <dd className="text-[#181A1F] font-medium">{t.address}</dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone
                className="w-4 h-4 text-[#D9531E] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#5C6068]">
                  {t.locationMap.phoneLabel}
                </dt>
                <dd>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="font-mono font-semibold text-[#181A1F] hover:text-[#D9531E] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="mt-6 pt-4 border-t border-[#E2E2DE]">
          <a
            href={externalMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D9531E] hover:underline"
          >
            <span>{t.locationMap.openRouteLink}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="lg:col-span-8 h-80 sm:h-96 min-h-[320px] w-full bg-[#ECECE9]">
        {embedUrl ? (
          <iframe
            title={t.locationMap.iframeTitle}
            src={embedUrl}
            className="w-full h-full border-0 block"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
            <MapPin className="w-8 h-8 text-[#D9531E] mb-3" aria-hidden="true" />
            <p className="text-sm font-semibold text-[#181A1F]">{t.address}</p>
            <p className="mt-1 text-xs text-[#5C6068] max-w-md">
              {t.locationMap.fallbackHint}
            </p>
            <a
              href={externalMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D9531E] text-white text-sm font-semibold hover:bg-[#BF4415] transition-colors"
            >
              <span>{t.locationMap.fallbackButton}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
