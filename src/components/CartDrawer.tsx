import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { formatTHB, type CartItem, type Product } from '../data/products';
import { ProductArtwork, VermilionSeal } from './ChineseMotifs';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: Product[];
  onUpdateQty: (productId: number, delta: number, variantLabel?: string) => void;
  onRemove: (productId: number, variantLabel?: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  cart,
  products,
  onUpdateQty,
  onRemove,
  onCheckout,
}) => {
  if (!open) return null;

  const lines = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      const unitPrice = product.price + (item.priceDelta ?? 0);
      return {
        product,
        qty: item.qty,
        variantLabel: item.variantLabel,
        unitPrice,
      };
    })
    .filter(
      (
        line
      ): line is {
        product: Product;
        qty: number;
        variantLabel: string | undefined;
        unitPrice: number;
      } => line !== null
    );

  const totalCount = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
  const freeShippingThreshold = 1500;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1e1a16]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="ตะกร้าสินค้า"
    >
      <div className="absolute inset-0" onClick={onClose} />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#f7f3ea] border-l border-[#dfd4c0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#dfd4c0] px-6 py-5 bg-[#fdfbf6]">
          <div className="flex items-center gap-3">
            <VermilionSeal char="篮" size="sm" />
            <div>
              <h2 className="font-display text-lg font-semibold text-[#1e1a16]">ตะกร้าสินค้า</h2>
              <p className="text-xs text-[#5e5449] tabular-nums">
                {totalCount > 0 ? `ทั้งหมด ${totalCount} รายการ` : 'ยังไม่มีสินค้าในตะกร้า'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดตะกร้าสินค้า"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] text-[#5e5449] hover:text-[#1e1a16] hover:border-[#b58938] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Shipping Helper Bar */}
        {lines.length > 0 && (
          <div className="border-b border-[#dfd4c0] bg-[#ede4d3]/60 px-6 py-2.5 text-xs text-[#5e5449]">
            {remainingForFreeShipping === 0 ? (
              <span className="font-medium text-[#2b5d4f]">
                ✓ คำสั่งซื้อนี้ได้รับสิทธิ์จัดส่งฟรีทั่วประเทศ
              </span>
            ) : (
              <span>
                เลือกเพิ่มอีก{' '}
                <strong className="text-[#1e1a16] tabular-nums">
                  {formatTHB(remainingForFreeShipping)}
                </strong>{' '}
                เพื่อรับสิทธิ์ส่งฟรี
              </span>
            )}
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#dfd4c0] bg-[#fdfbf6] text-[#b58938]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="font-display text-base font-medium text-[#1e1a16]">
                ตะกร้าของคุณยังว่างอยู่
              </p>
              <p className="mt-1 max-w-xs text-sm text-[#5e5449]">
                เลือกชมคอมพิวเตอร์ อุปกรณ์เสริม และบริการดิจิทัลที่ต้องการได้เลย
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-lg bg-[#a62c2b] px-5 py-2.5 text-sm font-medium text-[#f7f3ea] hover:bg-[#882120] transition-colors cursor-pointer whitespace-nowrap"
              >
                เลือกดูสินค้า
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#dfd4c0]">
              {lines.map(({ product, qty, variantLabel, unitPrice }) => (
                <li
                  key={`${product.id}-${variantLabel ?? 'default'}`}
                  className="flex items-start gap-4 py-4"
                >
                  <ProductArtwork
                    visualKey={product.visualKey}
                    chineseName={product.chineseName}
                    size="thumb"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-sm font-semibold text-[#1e1a16] leading-snug">
                          {product.name}
                        </h3>
                        {variantLabel && (
                          <p className="mt-0.5 text-xs text-[#7a6850]">{variantLabel}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id, variantLabel)}
                        aria-label={`ลบ ${product.name}`}
                        className="p-1 text-[#7a6850] hover:text-[#a62c2b] transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-[#5e5449] tabular-nums">
                      {formatTHB(unitPrice)} / ชิ้น
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-[#dfd4c0] bg-[#fdfbf6]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1, variantLabel)}
                          aria-label="ลดจำนวน"
                          className="inline-flex h-8 w-8 items-center justify-center text-[#1e1a16] hover:bg-[#ede4d3] rounded-l-lg transition-colors cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-medium text-[#1e1a16] tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1, variantLabel)}
                          aria-label="เพิ่มจำนวน"
                          disabled={qty >= product.stock}
                          className="inline-flex h-8 w-8 items-center justify-center text-[#1e1a16] hover:bg-[#ede4d3] disabled:opacity-40 rounded-r-lg transition-colors cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-[#1e1a16] tabular-nums">
                        {formatTHB(unitPrice * qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {lines.length > 0 && (
          <div className="border-t border-[#dfd4c0] bg-[#fdfbf6] px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#5e5449]">ยอดรวมสุทธิ</span>
              <span className="font-display text-2xl font-bold text-[#a62c2b] tabular-nums">
                {formatTHB(subtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={onCheckout}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#a62c2b] px-5 py-3 text-sm font-medium text-[#f7f3ea] hover:bg-[#882120] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>ดำเนินการสั่งซื้อ</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-center text-xs text-[#5e5449]">
              รองรับทั้งโอนเงินผ่านธนาคาร และเก็บเงินปลายทาง
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};
