import { Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Product } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProduct } from '../i18n/translations';
import { formatSom } from '../utils/fastenerCalculator';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, packSize: number, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const { locale, t } = useLanguage();
  const [selectedPackSize, setSelectedPackSize] = useState<number>(100);
  const [packQty, setPackQty] = useState<number>(1);

  useEffect(() => {
    if (product) {
      const preferred = product.packs[1] ?? product.packs[0];
      setSelectedPackSize(preferred.size);
      setPackQty(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const localizedProduct = getLocalizedProduct(product, locale);
  const activePack =
    localizedProduct.packs.find((p) => p.size === selectedPackSize) ??
    localizedProduct.packs[0];
  const lineTotal = activePack.priceSom * packQty;

  const specs = [
    {
      label: t.productModal.specs.diameterLength,
      value: `${localizedProduct.diameterMm} × ${localizedProduct.lengthMm} ${t.unitMm}`,
    },
    {
      label: t.productModal.specs.discDiameter,
      value: `${localizedProduct.discDiameterMm} ${t.unitMm}`,
    },
    {
      label: t.productModal.specs.anchorDepth,
      value: t.productModal.specs.anchorDepthFrom(localizedProduct.anchorDepthMm),
    },
    {
      label: t.productModal.specs.insulationThickness,
      value: `${localizedProduct.insulationMinMm}–${localizedProduct.insulationMaxMm} ${t.unitMm}`,
    },
    { label: t.productModal.specs.pullOutLoad, value: localizedProduct.pullOutLoadKn },
    { label: t.productModal.specs.thermalBridge, value: localizedProduct.thermalBridgeWmk },
    { label: t.productModal.specs.sleeveMaterial, value: localizedProduct.material },
    { label: t.productModal.specs.pinType, value: localizedProduct.pinTypeLabel },
  ];

  const handleConfirmAdd = () => {
    onAddToCart(localizedProduct, activePack.size, packQty);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#181A1F]/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdp-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-[#E2E2DE] rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E2DE]">
          <div className="text-xs font-mono text-[#5C6068]">
            {t.productModal.skuPrefix} {localizedProduct.sku} · {localizedProduct.stockStatus}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.productModal.closeAria}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4A4E56] hover:bg-[#F7F7F5] hover:text-[#181A1F] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-4">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#ECECE9] border border-[#E2E2DE]">
              <ResilientImage
                src={localizedProduct.image}
                alt={localizedProduct.name}
                fallbackTitle={localizedProduct.shortTitle}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4 rounded-lg bg-[#F7F7F5] border border-[#E2E2DE]">
              <div className="text-xs font-medium text-[#4A4E56] mb-3">
                {t.productModal.mountingSchemeTitle}
              </div>
              <svg
                viewBox="0 0 340 120"
                className="w-full h-auto"
                role="img"
                aria-label={t.productModal.mountingSchemeAria(
                  localizedProduct.insulationMaxMm,
                  localizedProduct.anchorDepthMm
                )}
              >
                <rect x="0" y="12" width="102" height="92" fill="#D4D4CF" />
                <text x="51" y="34" fontSize="11" fontWeight="600" textAnchor="middle" fill="#181A1F" fontFamily="sans-serif">
                  {t.productModal.svgWall}
                </text>
                <rect x="102" y="12" width="12" height="92" fill="#B8BCC4" />
                <rect x="114" y="12" width="144" height="92" fill="#E8D89A" />
                <text x="186" y="34" fontSize="11" fontWeight="600" textAnchor="middle" fill="#181A1F" fontFamily="sans-serif">
                  {t.productModal.svgLayer(
                    localizedProduct.insulationMinMm,
                    localizedProduct.insulationMaxMm
                  )}
                </text>
                <rect x="258" y="24" width="9" height="68" rx="2" fill="#181A1F" />
                <rect x="34" y="57" width="224" height="8" rx="2" fill="#FFFFFF" stroke="#181A1F" strokeWidth="1.5" />
                <line x1="34" y1="61" x2="262" y2="61" stroke="#D9531E" strokeWidth="3" />
                <text x="51" y="90" fontSize="10" textAnchor="middle" fill="#181A1F" fontFamily="monospace">
                  {localizedProduct.anchorDepthMm} {t.unitMm}
                </text>
                <text x="186" y="90" fontSize="10" textAnchor="middle" fill="#4A4E56" fontFamily="monospace">
                  {t.productModal.svgLength(localizedProduct.lengthMm)}
                </text>
              </svg>
            </div>
          </div>

          <div className="md:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs text-[#5C6068]">{localizedProduct.categoryLabel}</p>
              <h2
                id="pdp-modal-title"
                className="mt-1 text-2xl font-bold text-[#181A1F] leading-tight"
              >
                {localizedProduct.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4E56]">
                {localizedProduct.description}
              </p>

              <div className="mt-6">
                <div className="text-xs font-medium text-[#4A4E56] mb-2">
                  {t.productModal.choosePack}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {localizedProduct.packs.map((pack) => {
                    const active = pack.size === activePack.size;
                    return (
                      <button
                        key={pack.size}
                        type="button"
                        onClick={() => setSelectedPackSize(pack.size)}
                        aria-pressed={active}
                        className={`p-3 rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E] ${
                          active
                            ? 'border-[#D9531E] bg-[#D9531E]/5'
                            : 'border-[#D4D4CF] bg-white hover:bg-[#F7F7F5]'
                        }`}
                      >
                        <div className="text-sm font-bold text-[#181A1F] tabular-nums">
                          {pack.size} {t.unitPcs}
                        </div>
                        <div className="text-xs text-[#4A4E56] tabular-nums mt-0.5">
                          {formatSom(pack.priceSom, locale)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 border border-[#E2E2DE] rounded-lg overflow-hidden">
                <table className="w-full text-xs">
                  <tbody className="divide-y divide-[#E2E2DE]">
                    {specs.map((row) => (
                      <tr key={row.label} className="bg-white">
                        <th
                          scope="row"
                          className="py-2.5 px-3 text-left font-medium text-[#5C6068] w-2/5"
                        >
                          {row.label}
                        </th>
                        <td className="py-2.5 px-3 text-right font-medium text-[#181A1F] tabular-nums">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E2DE] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-[#5C6068]">
                  {t.productModal.packsLabel}
                </span>
                <div className="inline-flex items-center border border-[#D4D4CF] rounded-lg bg-white">
                  <button
                    type="button"
                    onClick={() => setPackQty((q) => Math.max(1, q - 1))}
                    aria-label={t.productModal.decreaseQtyAria}
                    className="w-10 h-10 inline-flex items-center justify-center text-[#181A1F] hover:bg-[#F7F7F5] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums">
                    {packQty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPackQty((q) => q + 1)}
                    aria-label={t.productModal.increaseQtyAria}
                    className="w-10 h-10 inline-flex items-center justify-center text-[#181A1F] hover:bg-[#F7F7F5] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="px-6 py-3 text-sm font-semibold text-white bg-[#D9531E] hover:bg-[#B84315] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E]"
              >
                {t.productModal.addToCartButton(formatSom(lineTotal, locale))}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
