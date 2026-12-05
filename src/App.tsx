import { useEffect, useMemo, useState } from 'react';
import { BotChatWidget } from './components/BotChatWidget';
import { CalculatorSection } from './components/CalculatorSection';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductModal } from './components/ProductModal';
import { WallGuideSection } from './components/WallGuideSection';
import type { Product } from './data/products';
import { calculateCartTotals, type CartItem } from './utils/fastenerCalculator';

const CART_STORAGE_KEY = 'termokrep_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item?.productId === 'string' &&
        typeof item?.packSize === 'number' &&
        typeof item?.quantity === 'number' &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isMapsQuotaExceeded, setIsMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setIsMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage write failures
    }
  }, [cartItems]);

  const totals = useMemo(() => calculateCartTotals(cartItems), [cartItems]);

  const handleAddToCart = (product: Product, packSize: number, quantity: number) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.productId === product.id && item.packSize === packSize
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id && item.packSize === packSize
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId: product.id, packSize, quantity }];
    });
  };

  const handleAddCalculatedOrder = (
    product: Product,
    packSize: number,
    packs: number
  ) => {
    handleAddToCart(product, packSize, packs);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, packSize: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.packSize === packSize
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, packSize: number) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.packSize === packSize)
      )
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#181A1F]">
      {isMapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header
        cartPacksCount={totals.packsCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <Hero />
        <CatalogSection
          onAddToCart={handleAddToCart}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />
        <CalculatorSection onAddCalculatedOrder={handleAddCalculatedOrder} />
        <WallGuideSection />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <BotChatWidget
        onAddToCart={handleAddCalculatedOrder}
        onSelectProduct={(product) => setSelectedProduct(product)}
      />
    </div>
  );
}
