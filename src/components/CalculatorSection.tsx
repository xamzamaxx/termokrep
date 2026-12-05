import { useMemo, useState } from 'react';
import { PRODUCTS, type Product } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProduct } from '../i18n/translations';
import {
  calculateFastenerRecommendation,
  formatSom,
  type BuildingZone,
  type InsulationType,
  type WallMaterial,
} from '../utils/fastenerCalculator';

interface CalculatorSectionProps {
  onAddCalculatedOrder: (product: Product, packSize: number, packs: number) => void;
}

const THICKNESS_OPTIONS = [50, 80, 100, 120, 150, 200];

export function CalculatorSection({ onAddCalculatedOrder }: CalculatorSectionProps) {
  const { locale, t } = useLanguage();
  const [areaSqm, setAreaSqm] = useState<number>(80);
  const [thicknessMm, setThicknessMm] = useState<number>(100);
  const [wallMaterial, setWallMaterial] = useState<WallMaterial>('aerated_concrete');
  const [insulationType, setInsulationType] = useState<InsulationType>('mineral_wool');
  const [zone, setZone] = useState<BuildingZone>('private_house');

  const result = useMemo(
    () =>
      calculateFastenerRecommendation(
        {
          areaSqm,
          thicknessMm,
          wallMaterial,
          insulationType,
          zone,
        },
        PRODUCTS,
        locale
      ),
    [areaSqm, thicknessMm, wallMaterial, insulationType, zone, locale]
  );

  const localizedRecommendedProduct = useMemo(
    () => getLocalizedProduct(result.recommendedProduct, locale),
    [result.recommendedProduct, locale]
  );

  return (
    <section id="calculator" className="scroll-mt-16 py-14 lg:py-20 border-b border-[#E2E2DE] bg-[#F7F7F5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#181A1F]">
            {t.calculator.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#4A4E56]">
            {t.calculator.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#E2E2DE] rounded-xl p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="calc-area"
                  className="block text-sm font-semibold text-[#181A1F] mb-2"
                >
                  {t.calculator.areaLabel}
                </label>
                <input
                  id="calc-area"
                  type="number"
                  min={1}
                  max={5000}
                  value={areaSqm}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setAreaSqm(Number.isNaN(val) ? 1 : Math.max(1, val));
                  }}
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-[#D4D4CF] rounded-lg text-[#181A1F] focus:outline-2 focus:outline-[#D9531E]"
                />
              </div>

              <div>
                <label
                  htmlFor="calc-wall"
                  className="block text-sm font-semibold text-[#181A1F] mb-2"
                >
                  {t.calculator.wallLabel}
                </label>
                <select
                  id="calc-wall"
                  value={wallMaterial}
                  onChange={(e) => setWallMaterial(e.target.value as WallMaterial)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CF] rounded-lg text-[#181A1F] focus:outline-2 focus:outline-[#D9531E]"
                >
                  <option value="concrete_solid">{t.calculator.wallOptions.concrete_solid}</option>
                  <option value="hollow_brick">{t.calculator.wallOptions.hollow_brick}</option>
                  <option value="aerated_concrete">{t.calculator.wallOptions.aerated_concrete}</option>
                </select>
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#181A1F] mb-2">
                {t.calculator.thicknessLabel}
              </span>
              <div
                role="group"
                aria-label={t.calculator.thicknessGroupAria}
                className="grid grid-cols-3 sm:grid-cols-6 gap-2"
              >
                {THICKNESS_OPTIONS.map((thickness) => {
                  const active = thicknessMm === thickness;
                  return (
                    <button
                      key={thickness}
                      type="button"
                      onClick={() => setThicknessMm(thickness)}
                      aria-pressed={active}
                      className={`py-2.5 px-2 text-sm font-mono tabular-nums rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E] ${
                        active
                          ? 'bg-[#181A1F] text-white border-[#181A1F]'
                          : 'bg-white text-[#181A1F] border-[#D4D4CF] hover:bg-[#F7F7F5]'
                      }`}
                    >
                      {thickness} {t.unitMm}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="block text-sm font-semibold text-[#181A1F] mb-2">
                  {t.calculator.insulationTypeLabel}
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#ECECE9] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setInsulationType('eps_foam')}
                    aria-pressed={insulationType === 'eps_foam'}
                    className={`py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      insulationType === 'eps_foam'
                        ? 'bg-white text-[#181A1F] shadow-xs'
                        : 'text-[#4A4E56] hover:text-[#181A1F]'
                    }`}
                  >
                    {t.calculator.insulationOptions.eps_foam}
                  </button>
                  <button
                    type="button"
                    onClick={() => setInsulationType('mineral_wool')}
                    aria-pressed={insulationType === 'mineral_wool'}
                    className={`py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      insulationType === 'mineral_wool'
                        ? 'bg-white text-[#181A1F] shadow-xs'
                        : 'text-[#4A4E56] hover:text-[#181A1F]'
                    }`}
                  >
                    {t.calculator.insulationOptions.mineral_wool}
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#181A1F] mb-2">
                  {t.calculator.zoneLabel}
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#ECECE9] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setZone('private_house')}
                    aria-pressed={zone === 'private_house'}
                    className={`py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      zone === 'private_house'
                        ? 'bg-white text-[#181A1F] shadow-xs'
                        : 'text-[#4A4E56] hover:text-[#181A1F]'
                    }`}
                  >
                    {t.calculator.zoneOptions.private_house}
                  </button>
                  <button
                    type="button"
                    onClick={() => setZone('apartment_balcony')}
                    aria-pressed={zone === 'apartment_balcony'}
                    className={`py-2 px-3 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      zone === 'apartment_balcony'
                        ? 'bg-white text-[#181A1F] shadow-xs'
                        : 'text-[#4A4E56] hover:text-[#181A1F]'
                    }`}
                  >
                    {t.calculator.zoneOptions.apartment_balcony}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            data-testid="calculator-results"
            className="lg:col-span-5 bg-[#181A1F] text-white rounded-xl p-6 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="text-xs font-medium text-[#A1A6B0]">
                {t.calculator.resultKicker}
              </div>
              <div className="mt-2 text-2xl font-bold tracking-tight">
                {localizedRecommendedProduct.shortTitle}
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-white/15">
                <div>
                  <dt className="text-xs text-[#A1A6B0]">{t.calculator.dowelSizeLabel}</dt>
                  <dd className="mt-1 text-lg font-bold font-mono tabular-nums">
                    10 × {result.recommendedLengthMm} {t.unitMm}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A1A6B0]">{t.calculator.consumptionRateLabel}</dt>
                  <dd className="mt-1 text-lg font-bold font-mono tabular-nums">
                    {result.piecesPerSqm} {t.unitPcs}/{t.unitSqm}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A1A6B0]">{t.calculator.quantityWithReserveLabel}</dt>
                  <dd className="mt-1 text-lg font-bold font-mono tabular-nums">
                    {result.totalPiecesWithReserve} {t.unitPcs}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#A1A6B0]">{t.calculator.packsToOrderLabel}</dt>
                  <dd className="mt-1 text-lg font-bold font-mono tabular-nums">
                    {result.packsNeeded} × {result.recommendedPackSize} {t.unitPcs}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-[#C7CCD4]">
                {result.engineeringNote}
              </p>
            </div>

            <div className="pt-5 border-t border-white/15 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#A1A6B0]">{t.calculator.estimatedCostLabel}</div>
                <div className="text-2xl font-bold tabular-nums">
                  {formatSom(result.estimatedCostSom, locale)}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onAddCalculatedOrder(
                    localizedRecommendedProduct,
                    result.recommendedPackSize,
                    result.packsNeeded
                  )
                }
                className="px-5 py-3 text-sm font-semibold text-white bg-[#D9531E] hover:bg-[#B84315] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                {t.calculator.addCalculationButton}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
