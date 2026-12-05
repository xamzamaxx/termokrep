import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { CONTACT_INFO, PRODUCTS } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProduct } from '../i18n/translations';
import {
  calculateCartTotals,
  formatSom,
  validateCheckoutForm,
  type CartItem,
  type CheckoutFormInput,
  type CheckoutValidationErrors,
} from '../utils/fastenerCalculator';
import { ResilientImage } from './ResilientImage';

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  paymentLabel: string;
  itemsSummary: Array<{
    title: string;
    packSize: number;
    quantity: number;
    lineSom: number;
  }>;
  finalTotalSom: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, packSize: number, delta: number) => void;
  onRemoveItem: (productId: string, packSize: number) => void;
  onClearCart: () => void;
}

const INITIAL_FORM: CheckoutFormInput = {
  name: '',
  phone: '',
  address: '',
  paymentMethod: 'cod',
  comment: '',
};

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const { locale, t } = useLanguage();
  const [form, setForm] = useState<CheckoutFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isPickup = form.paymentMethod === 'pickup';
  const totals = calculateCartTotals(items, PRODUCTS, isPickup);
  const freeShippingProgress = Math.min(
    100,
    Math.round(
      ((totals.subtotalSom - totals.discountSom) / totals.freeShippingThresholdSom) * 100
    )
  );

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form, locale);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const itemsSummary = items
      .map((item) => {
        const baseProduct = PRODUCTS.find((p) => p.id === item.productId);
        if (!baseProduct) return null;
        const product = getLocalizedProduct(baseProduct, locale);
        const pack =
          product.packs.find((pk) => pk.size === item.packSize) ?? product.packs[0];
        return {
          title: product.shortTitle,
          packSize: pack.size,
          quantity: item.quantity,
          lineSom: pack.priceSom * item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setConfirmedOrder({
      orderNumber: `${t.cart.orderNumberPrefix}-${randomNum}`,
      customerName: form.name.trim(),
      phone: form.phone.trim(),
      address: isPickup ? t.address : form.address.trim(),
      paymentLabel: t.cart.paymentLabels[form.paymentMethod],
      itemsSummary,
      finalTotalSom: totals.finalTotalSom,
    });
    setErrors({});
    onClearCart();
  };

  const handleStartNewOrder = () => {
    setConfirmedOrder(null);
    setForm(INITIAL_FORM);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#181A1F]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.cart.drawerAria}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white h-full flex flex-col border-l border-[#E2E2DE] shadow-2xl"
      >
        <div className="px-6 py-4 border-b border-[#E2E2DE] flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-[#181A1F]">
            {confirmedOrder
              ? t.cart.orderConfirmedTitle(confirmedOrder.orderNumber)
              : t.cart.cartTitle(totals.packsCount)}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cart.closeAria}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4A4E56] hover:bg-[#F7F7F5] hover:text-[#181A1F] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div data-testid="order-confirmation" className="space-y-6">
              <div className="p-5 rounded-xl bg-[#1F6F43]/10 border border-[#1F6F43]/25">
                <div className="flex items-center gap-2.5 text-[#1F6F43] font-bold text-base">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{t.cart.confirmedBadge}</span>
                </div>
                <p className="mt-2 text-sm text-[#181A1F]">
                  {t.cart.confirmedCallNote(confirmedOrder.phone, CONTACT_INFO.phoneDisplay)}
                </p>
              </div>

              <div className="border border-[#E2E2DE] rounded-xl p-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C6068]">{t.cart.recipientLabel}</span>
                  <span className="font-semibold text-[#181A1F] text-right">
                    {confirmedOrder.customerName}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C6068]">{t.cart.addressLabel}</span>
                  <span className="font-medium text-[#181A1F] text-right">
                    {confirmedOrder.address}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5C6068]">{t.cart.paymentMethodLabel}</span>
                  <span className="font-medium text-[#181A1F] text-right">
                    {confirmedOrder.paymentLabel}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#E2E2DE] space-y-2">
                  {confirmedOrder.itemsSummary.map((line, idx) => (
                    <div
                      key={`${line.title}-${idx}`}
                      className="flex justify-between gap-4 text-xs"
                    >
                      <span className="text-[#4A4E56]">
                        {line.title} ({line.packSize} {t.unitPcs}) × {line.quantity}
                      </span>
                      <span className="font-semibold text-[#181A1F] tabular-nums shrink-0">
                        {formatSom(line.lineSom, locale)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#E2E2DE] flex justify-between items-center">
                  <span className="font-bold text-[#181A1F]">{t.cart.totalWithDeliveryLabel}</span>
                  <span className="text-lg font-bold text-[#181A1F] tabular-nums">
                    {formatSom(confirmedOrder.finalTotalSom, locale)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartNewOrder}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#181A1F] hover:bg-[#2B2F38] rounded-lg transition-colors cursor-pointer"
              >
                {t.cart.returnToCatalog}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-base font-semibold text-[#181A1F]">{t.cart.emptyTitle}</p>
              <p className="mt-1.5 text-sm text-[#5C6068]">{t.cart.emptySubtitle}</p>
              <a
                href="#catalog"
                onClick={onClose}
                className="mt-6 inline-flex items-center px-5 py-2.5 text-sm font-semibold text-white bg-[#D9531E] hover:bg-[#B84315] rounded-lg transition-colors"
              >
                {t.cart.goToCatalog}
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {!isPickup && (
                <div className="p-3.5 rounded-lg bg-[#F7F7F5] border border-[#E2E2DE]">
                  <div className="flex items-center justify-between text-xs text-[#4A4E56] mb-2">
                    <span>
                      {totals.freeShippingRemainingSom === 0
                        ? t.cart.freeShippingActive
                        : t.cart.freeShippingRemaining(
                            formatSom(totals.freeShippingRemainingSom, locale)
                          )}
                    </span>
                    <span className="font-mono tabular-nums">{freeShippingProgress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#E2E2DE] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#D9531E] transition-all duration-200"
                      style={{ width: `${freeShippingProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <ul className="divide-y divide-[#E2E2DE]" aria-label={t.cart.itemsListAria}>
                {items.map((item) => {
                  const baseProduct = PRODUCTS.find((p) => p.id === item.productId);
                  if (!baseProduct) return null;
                  const product = getLocalizedProduct(baseProduct, locale);
                  const pack =
                    product.packs.find((pk) => pk.size === item.packSize) ??
                    product.packs[0];

                  return (
                    <li
                      key={`${item.productId}-${item.packSize}`}
                      className="py-4 flex gap-4 items-start"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#ECECE9] border border-[#E2E2DE] shrink-0">
                        <ResilientImage
                          src={product.image}
                          alt={product.shortTitle}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#181A1F] leading-snug">
                            {product.shortTitle}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.packSize)}
                            aria-label={t.cart.removeItemAria(product.shortTitle)}
                            className="p-1.5 text-[#5C6068] hover:text-[#B84315] rounded-md cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-1 text-xs text-[#5C6068] tabular-nums">
                          {t.cart.packLineSummary(pack.size, formatSom(pack.priceSom, locale))}
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center border border-[#D4D4CF] rounded-lg bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.productId, item.packSize, -1)
                              }
                              aria-label={t.cart.decreaseItemAria(product.shortTitle)}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#181A1F] hover:bg-[#F7F7F5] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.productId, item.packSize, 1)
                              }
                              aria-label={t.cart.increaseItemAria(product.shortTitle)}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#181A1F] hover:bg-[#F7F7F5] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="text-sm font-bold text-[#181A1F] tabular-nums">
                            {formatSom(pack.priceSom * item.quantity, locale)}
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#E2E2DE] space-y-2 text-sm">
                <div className="flex justify-between text-[#4A4E56]">
                  <span>{t.cart.totalFastenersLabel}</span>
                  <span className="font-mono tabular-nums">
                    {totals.totalPieces} {t.unitPcs} ({totals.packsCount} {t.unitPack})
                  </span>
                </div>
                <div className="flex justify-between text-[#4A4E56]">
                  <span>{t.cart.subtotalLabel}</span>
                  <span className="tabular-nums">{formatSom(totals.subtotalSom, locale)}</span>
                </div>
                {totals.hasBulkDiscount && (
                  <div className="flex justify-between text-[#1F6F43] font-medium">
                    <span>{t.cart.bulkDiscountLabel}</span>
                    <span className="tabular-nums">−{formatSom(totals.discountSom, locale)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#4A4E56]">
                  <span>{isPickup ? t.cart.pickupLabel : t.cart.deliveryLabel}</span>
                  <span className="tabular-nums">
                    {totals.shippingSom === 0
                      ? t.cart.freeLabel
                      : formatSom(totals.shippingSom, locale)}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E2E2DE] flex justify-between text-base font-bold text-[#181A1F]">
                  <span>{t.cart.grandTotalLabel}</span>
                  <span className="tabular-nums">{formatSom(totals.finalTotalSom, locale)}</span>
                </div>
              </div>

              <form onSubmit={handleCheckoutSubmit} noValidate className="space-y-4 pb-4">
                <h3 className="text-base font-bold text-[#181A1F]">
                  {t.cart.checkoutHeading}
                </h3>

                <div>
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-semibold text-[#181A1F] mb-1.5"
                  >
                    {t.cart.nameLabel}
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder={t.cart.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CF] rounded-lg text-[#181A1F] focus:outline-2 focus:outline-[#D9531E]"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#B84315]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-semibold text-[#181A1F] mb-1.5"
                  >
                    {t.cart.phoneLabel}
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder={CONTACT_INFO.phoneDisplay}
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CF] rounded-lg text-[#181A1F] focus:outline-2 focus:outline-[#D9531E]"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#B84315]" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-payment"
                    className="block text-xs font-semibold text-[#181A1F] mb-1.5"
                  >
                    {t.cart.paymentSelectLabel}
                  </label>
                  <select
                    id="checkout-payment"
                    value={form.paymentMethod}
                    onChange={(e) => {
                      const nextMethod = e.target.value as CheckoutFormInput['paymentMethod'];
                      setForm({ ...form, paymentMethod: nextMethod });
                      if (nextMethod === 'pickup' && errors.address) {
                        setErrors({ ...errors, address: undefined });
                      }
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CF] rounded-lg text-[#181A1F] focus:outline-2 focus:outline-[#D9531E]"
                  >
                    <option value="cod">{t.cart.paymentSelectOptions.cod}</option>
                    <option value="pickup">{t.cart.paymentSelectOptions.pickup}</option>
                    <option value="card">{t.cart.paymentSelectOptions.card}</option>
                    <option value="invoice">{t.cart.paymentSelectOptions.invoice}</option>
                  </select>
                </div>

                {!isPickup && (
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-semibold text-[#181A1F] mb-1.5"
                    >
                      {t.cart.deliveryAddressLabel}
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      value={form.address}
                      onChange={(e) => {
                        setForm({ ...form, address: e.target.value });
                        if (errors.address) setErrors({ ...errors, address: undefined });
                      }}
                      placeholder={t.cart.deliveryAddressPlaceholder}
                      aria-invalid={Boolean(errors.address)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D4CF] rounded-lg text-[#181A1F] focus:outline-2 focus:outline-[#D9531E]"
                    />
                    {errors.address && (
                      <p className="mt-1 text-xs text-[#B84315]" role="alert">
                        {errors.address}
                      </p>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#D9531E] hover:bg-[#B84315] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E]"
                >
                  {t.cart.submitButton(formatSom(totals.finalTotalSom, locale))}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
