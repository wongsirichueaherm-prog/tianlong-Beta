import React, { useState } from 'react';
import { X, Check, Plus, Minus } from 'lucide-react';
import { formatTHB, type Product, type ProductVariant } from '../data/products';
import { ProductArtwork } from './ChineseMotifs';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number, variant?: ProductVariant) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [qty, setQty] = useState(1);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  if (!product) return null;

  const variants = product.variants ?? [];
  const activeVariant = variants[selectedVariantIdx] ?? variants[0];
  const unitPrice = product.price + (activeVariant?.priceDelta ?? 0);

  const handleAdd = () => {
    onAddToCart(product, qty, activeVariant);
    setQty(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e1a16]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#dfd4c0] bg-[#fdfbf6] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่างรายละเอียด"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] text-[#5e5449] hover:text-[#1e1a16] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Product Visual */}
          <div className="border-b md:border-b-0 md:border-r border-[#dfd4c0] bg-[#efe7d6] flex items-center justify-center">
            <ProductArtwork
              visualKey={product.visualKey}
              chineseName={product.chineseName}
              size="detail"
            />
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#7a6850]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.tag}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#2b5d4f] font-medium">
                  {product.stock > 0 ? `พร้อมจัดส่ง (${product.stock})` : 'สินค้าหมดชั่วคราว'}
                </span>
              </div>

              <h2 className="mt-2 font-display text-2xl font-bold text-[#1e1a16]">
                {product.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5e5449]">{product.desc}</p>

              {/* Selectable Product Variants */}
              {variants.length > 0 && (
                <div className="mt-5">
                  <span className="block text-xs font-medium text-[#5e5449] mb-2">
                    เลือกแบบ / รุ่นย่อย
                  </span>
                  <div className="flex flex-col gap-2">
                    {variants.map((variant, idx) => {
                      const isSelected = idx === selectedVariantIdx;
                      return (
                        <button
                          key={variant.label}
                          type="button"
                          onClick={() => setSelectedVariantIdx(idx)}
                          className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                            isSelected
                              ? 'border-[#a62c2b] bg-[#a62c2b]/5 text-[#1e1a16] font-medium'
                              : 'border-[#dfd4c0] bg-[#f7f3ea] text-[#5e5449] hover:border-[#b58938]'
                          }`}
                        >
                          <span>{variant.label}</span>
                          <span className="tabular-nums text-xs text-[#7a6850]">
                            {variant.priceDelta && variant.priceDelta > 0
                              ? `+${formatTHB(variant.priceDelta)}`
                              : 'ราคามาตรฐาน'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {product.spec.length > 0 && (
                <ul className="mt-5 space-y-2 border-t border-[#dfd4c0] pt-4">
                  {product.spec.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#1e1a16]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#a62c2b]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 border-t border-[#dfd4c0] pt-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-xs text-[#5e5449]">ราคาจำหน่าย</span>
                  <span className="font-display text-2xl font-bold text-[#a62c2b] tabular-nums">
                    {formatTHB(unitPrice)}
                  </span>
                </div>

                {/* Quantity Selector */}
                <div className="inline-flex items-center rounded-lg border border-[#dfd4c0] bg-[#f7f3ea]">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="ลดจำนวน"
                    className="inline-flex h-10 w-10 items-center justify-center text-[#1e1a16] hover:bg-[#ede4d3] rounded-l-lg transition-colors cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[2.5rem] text-center text-sm font-semibold text-[#1e1a16] tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                    aria-label="เพิ่มจำนวน"
                    disabled={qty >= product.stock}
                    className="inline-flex h-10 w-10 items-center justify-center text-[#1e1a16] hover:bg-[#ede4d3] disabled:opacity-40 rounded-r-lg transition-colors cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                disabled={product.stock < 1}
                onClick={handleAdd}
                className="w-full rounded-lg bg-[#a62c2b] px-5 py-3 text-sm font-medium text-[#f7f3ea] hover:bg-[#882120] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                {product.stock < 1
                  ? 'สินค้าหมดชั่วคราว'
                  : `เพิ่มลงตะกร้า · ${formatTHB(unitPrice * qty)}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
