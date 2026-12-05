import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  PRODUCTS,
  type PinType,
  type Product,
  type WallBaseFilter,
} from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProduct } from '../i18n/translations';
import { formatSom } from '../utils/fastenerCalculator';
import { ResilientImage } from './ResilientImage';

interface CatalogSectionProps {
  onAddToCart: (product: Product, packSize: number, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
}

export function CatalogSection({ onAddToCart, onSelectProduct }: CatalogSectionProps) {
  const { locale, t } = useLanguage();
  const [wallFilter, setWallFilter] = useState<WallBaseFilter>('all');
  const [pinFilter, setPinFilter] = useState<'all' | PinType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const wallTabs: Array<{ id: WallBaseFilter; label: string }> = [
    { id: 'all', label: t.catalog.wallTabs.all },
    { id: 'concrete_brick', label: t.catalog.wallTabs.concrete_brick },
    { id: 'aerated', label: t.catalog.wallTabs.aerated },
    { id: 'balcony', label: t.catalog.wallTabs.balcony },
  ];

  const pinTabs: Array<{ id: 'all' | PinType; label: string }> = [
    { id: 'all', label: t.catalog.pinTabs.all },
    { id: 'plastic', label: t.catalog.pinTabs.plastic },
    { id: 'metal_thermal', label: t.catalog.pinTabs.metal_thermal },
  ];

  const localizedProducts = useMemo(
    () => PRODUCTS.map((product) => getLocalizedProduct(product, locale)),
    [locale]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedProducts.filter((product) => {
      const matchesWall =
        wallFilter === 'all' || product.wallBases.includes(wallFilter);
      const matchesPin = pinFilter === 'all' || product.pinType === pinFilter;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.shortTitle.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        String(product.lengthMm).includes(q);
      return matchesWall && matchesPin && matchesQuery;
    });
  }, [localizedProducts, wallFilter, pinFilter, searchQuery]);

  const handleQuickAdd = (product: Product) => {
    const defaultPack = product.packs[1] ?? product.packs[0];
    onAddToCart(product, defaultPack.size, 1);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section id="catalog" className="scroll-mt-16 py-14 lg:py-20 border-b border-[#E2E2DE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181A1F]">
              {t.catalog.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4A4E56] max-w-[60ch]">
              {t.catalog.subtitle}
            </p>
          </div>

          <div className="w-full lg:w-72">
            <label htmlFor="catalog-search" className="sr-only">
              {t.catalog.searchLabel}
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#5C6068] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#D4D4CF] rounded-lg text-[#181A1F] placeholder:text-[#787D87] focus:outline-2 focus:outline-[#D9531E] focus:border-[#D9531E]"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E2E2DE]">
          <div
            role="group"
            aria-label={t.catalog.wallFilterAria}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#ECECE9] rounded-lg w-fit"
          >
            {wallTabs.map((tab) => {
              const active = wallFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWallFilter(tab.id)}
                  aria-pressed={active}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E] ${
                    active
                      ? 'bg-white text-[#181A1F] shadow-xs'
                      : 'text-[#4A4E56] hover:text-[#181A1F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label={t.catalog.pinFilterAria}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#ECECE9] rounded-lg w-fit"
          >
            {pinTabs.map((tab) => {
              const active = pinFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPinFilter(tab.id)}
                  aria-pressed={active}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E] ${
                    active
                      ? 'bg-white text-[#181A1F] shadow-xs'
                      : 'text-[#4A4E56] hover:text-[#181A1F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-14 text-center bg-white border border-[#E2E2DE] rounded-xl mt-8 px-6">
            <p className="text-base font-semibold text-[#181A1F]">
              {t.catalog.emptyTitle}
            </p>
            <p className="mt-1 text-sm text-[#5C6068]">
              {t.catalog.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={() => {
                setWallFilter('all');
                setPinFilter('all');
                setSearchQuery('');
              }}
              className="mt-5 px-4 py-2 text-sm font-semibold text-white bg-[#181A1F] hover:bg-[#2B2F38] rounded-lg transition-colors cursor-pointer"
            >
              {t.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const starterPack = product.packs[0];
              const standardPack = product.packs[1] ?? product.packs[0];
              const isAdded = recentlyAddedId === product.id;

              return (
                <article
                  key={product.id}
                  data-testid={`product-card-${product.id}`}
                  className="bg-white border border-[#E2E2DE] rounded-xl overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={t.catalog.openSpecsAria(product.shortTitle)}
                    className="block w-full aspect-[4/3] bg-[#ECECE9] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E]"
                  >
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      fallbackTitle={product.shortTitle}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#5C6068]">
                        <span className="truncate">{product.categoryLabel}</span>
                        <span className="font-mono shrink-0">{product.sku}</span>
                      </div>

                      <h3 className="mt-2 text-base font-semibold leading-snug text-[#181A1F]">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-[#D9531E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E]"
                        >
                          {product.shortTitle}
                        </button>
                      </h3>

                      <p className="mt-2 text-xs text-[#5C6068] tabular-nums">
                        {t.catalog.anchorLabel} {product.anchorDepthMm} {t.unitMm} ·{' '}
                        {t.catalog.insulationLabel} {product.insulationMinMm}–
                        {product.insulationMaxMm} {t.unitMm} · {product.stockStatus}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#E2E2DE] flex items-center justify-between gap-3">
                      <div>
                        <div className="text-base font-bold text-[#181A1F] tabular-nums">
                          {formatSom(standardPack.priceSom, locale)}
                        </div>
                        <div className="text-xs text-[#5C6068] tabular-nums">
                          {t.catalog.perPackNote(
                            standardPack.size,
                            formatSom(starterPack.priceSom, locale)
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          aria-label={t.catalog.moreAboutAria(product.shortTitle)}
                          className="px-3 py-2 text-xs font-medium text-[#181A1F] bg-[#F7F7F5] hover:bg-[#ECECE9] border border-[#D4D4CF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E]"
                        >
                          {t.catalog.details}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product)}
                          aria-label={t.catalog.addToCartAria(product.shortTitle)}
                          className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E] ${
                            isAdded
                              ? 'bg-[#1F6F43] text-white'
                              : 'bg-[#D9531E] hover:bg-[#B84315] text-white'
                          }`}
                        >
                          {isAdded ? t.catalog.added : t.catalog.addToCart}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
