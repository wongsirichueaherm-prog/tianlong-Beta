import React, { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import {
  formatTHB,
  type CartItem,
  type OrderRecord,
  type Product,
  type UserAccount,
} from '../data/products';
import { VermilionSeal } from './ChineseMotifs';

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: Product[];
  user: UserAccount | null;
  onConfirmOrder: (payload: {
    shippingName: string;
    shippingPhone: string;
    shippingAddress: string;
    paymentMethod: 'bank_transfer' | 'cod';
  }) => Promise<OrderRecord>;
  onViewOrders: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  open,
  onClose,
  cart,
  products,
  user,
  onConfirmOrder,
  onViewOrders,
}) => {
  const [shippingName, setShippingName] = useState(user?.name || '');
  const [shippingPhone, setShippingPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bank_transfer' | 'cod'>('bank_transfer');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (user?.name && !shippingName) {
      setShippingName(user.name);
    }
  }, [user, shippingName]);

  if (!open) return null;

  const lines = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      return {
        product,
        qty: item.qty,
        variantLabel: item.variantLabel,
        unitPrice: product.price + (item.priceDelta ?? 0),
      };
    })
    .filter(
      (
        l
      ): l is {
        product: Product;
        qty: number;
        variantLabel: string | undefined;
        unitPrice: number;
      } => l !== null
    );

  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (shippingName.trim().length < 2) {
      setError('กรุณากรอกชื่อผู้รับให้ครบถ้วน');
      return;
    }
    if (shippingPhone.trim().length < 9) {
      setError('กรุณากรอกเบอร์โทรศัพท์ที่ติดต่อได้');
      return;
    }
    if (shippingAddress.trim().length < 8) {
      setError('กรุณากรอกที่อยู่จัดส่งอย่างละเอียด');
      return;
    }

    setSubmitting(true);
    try {
      const order = await onConfirmOrder({
        shippingName: shippingName.trim(),
        shippingPhone: shippingPhone.trim(),
        shippingAddress: shippingAddress.trim(),
        paymentMethod,
      });
      setCompletedOrder(order);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ไม่สามารถสร้างคำสั่งซื้อได้');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseAll = () => {
    setCompletedOrder(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e1a16]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="ยืนยันการสั่งซื้อ"
    >
      <div className="absolute inset-0" onClick={handleCloseAll} />
      <div className="relative z-10 max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-xl border border-[#dfd4c0] bg-[#fdfbf6] p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={handleCloseAll}
          aria-label="ปิดหน้าต่างสั่งซื้อ"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] text-[#5e5449] hover:text-[#1e1a16] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {completedOrder ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#2b5d4f]/10 text-[#2b5d4f]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="text-xs font-medium tracking-wider text-[#7a6850]">
              บันทึกคำสั่งซื้อเรียบร้อยแล้ว
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#1e1a16]">
              คำสั่งซื้อ #{completedOrder.id}
            </h2>
            <p className="mt-2 text-sm text-[#5e5449]">
              ยอดชำระรวม{' '}
              <strong className="text-[#a62c2b] tabular-nums">
                {formatTHB(completedOrder.total)}
              </strong>{' '}
              · วิธีชำระเงิน:{' '}
              {completedOrder.payment_method === 'cod'
                ? 'เก็บเงินปลายทาง'
                : 'โอนเงิน / PromptPay'}
            </p>

            <div className="mt-6 rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] p-4 text-left text-sm space-y-1.5">
              <p className="font-medium text-[#1e1a16]">
                ผู้รับ: {completedOrder.shipping_name} ({completedOrder.shipping_phone})
              </p>
              <p className="text-[#5e5449]">{completedOrder.shipping_address}</p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  handleCloseAll();
                  onViewOrders();
                }}
                className="flex-1 rounded-lg bg-[#a62c2b] px-5 py-2.5 text-sm font-medium text-[#f7f3ea] hover:bg-[#882120] transition-colors cursor-pointer whitespace-nowrap"
              >
                ติดตามคำสั่งซื้อของฉัน
              </button>
              <button
                type="button"
                onClick={handleCloseAll}
                className="flex-1 rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] px-5 py-2.5 text-sm font-medium text-[#1e1a16] hover:border-[#b58938] transition-colors cursor-pointer whitespace-nowrap"
              >
                กลับไปเลือกซื้อต่อ
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-5">
              <VermilionSeal char="订" size="sm" />
              <div>
                <h2 className="font-display text-xl font-bold text-[#1e1a16]">
                  ข้อมูลจัดส่งและชำระเงิน
                </h2>
                <p className="text-xs text-[#5e5449]">
                  กรอกข้อมูล 3 ช่องง่ายๆ เพื่อยืนยันคำสั่งซื้อ
                </p>
              </div>
            </div>

            {/* Compact Order Summary */}
            <div className="mb-5 rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] p-4">
              <div className="space-y-1.5 text-sm">
                {lines.map(({ product, qty, variantLabel, unitPrice }) => (
                  <div
                    key={`${product.id}-${variantLabel ?? 'default'}`}
                    className="flex justify-between gap-4"
                  >
                    <span className="text-[#1e1a16]">
                      {product.name}
                      {variantLabel ? ` (${variantLabel})` : ''} × {qty}
                    </span>
                    <span className="font-medium text-[#1e1a16] tabular-nums">
                      {formatTHB(unitPrice * qty)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#dfd4c0] pt-3">
                <span className="text-sm font-medium text-[#5e5449]">ยอดรวมทั้งหมด</span>
                <span className="font-display text-lg font-bold text-[#a62c2b] tabular-nums">
                  {formatTHB(subtotal)}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1e1a16] mb-1.5">
                  ชื่อผู้รับสินค้า
                </label>
                <input
                  type="text"
                  required
                  value={shippingName}
                  onChange={(e) => setShippingName(e.target.value)}
                  placeholder="เช่น สมชาย ใจดี"
                  className="w-full rounded-lg border border-[#dfd4c0] bg-[#fff] px-3.5 py-2.5 text-sm text-[#1e1a16] placeholder:text-[#9c8e7a]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1e1a16] mb-1.5">
                  เบอร์โทรศัพท์ติดต่อ
                </label>
                <input
                  type="tel"
                  required
                  value={shippingPhone}
                  onChange={(e) => setShippingPhone(e.target.value)}
                  placeholder="เช่น 081-234-5678"
                  className="w-full rounded-lg border border-[#dfd4c0] bg-[#fff] px-3.5 py-2.5 text-sm text-[#1e1a16] placeholder:text-[#9c8e7a]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1e1a16] mb-1.5">
                  ที่อยู่จัดส่ง
                </label>
                <textarea
                  rows={3}
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="บ้านเลขที่ ถนน ตำบล/แขวง อำเภอ/เขต จังหวัด รหัสไปรษณีย์"
                  className="w-full rounded-lg border border-[#dfd4c0] bg-[#fff] px-3.5 py-2.5 text-sm text-[#1e1a16] placeholder:text-[#9c8e7a]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1e1a16] mb-1.5">
                  วิธีชำระเงิน
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank_transfer')}
                    className={`rounded-lg border p-3 text-left text-sm transition-colors cursor-pointer ${
                      paymentMethod === 'bank_transfer'
                        ? 'border-[#a62c2b] bg-[#a62c2b]/5 text-[#1e1a16]'
                        : 'border-[#dfd4c0] bg-[#fff] text-[#5e5449]'
                    }`}
                  >
                    <span className="block font-medium">โอนเงิน / PromptPay</span>
                    <span className="text-xs text-[#5e5449]">ส่งหลักฐานหลังสั่งซื้อ</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`rounded-lg border p-3 text-left text-sm transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#a62c2b] bg-[#a62c2b]/5 text-[#1e1a16]'
                        : 'border-[#dfd4c0] bg-[#fff] text-[#5e5449]'
                    }`}
                  >
                    <span className="block font-medium">เก็บเงินปลายทาง</span>
                    <span className="text-xs text-[#5e5449]">ชำระเมื่อได้รับพัสดุ</span>
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-sm font-medium text-[#a62c2b]" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-[#a62c2b] px-5 py-3 text-sm font-medium text-[#f7f3ea] hover:bg-[#882120] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                {submitting ? 'กำลังบันทึกคำสั่งซื้อ...' : `ยืนยันคำสั่งซื้อ · ${formatTHB(subtotal)}`}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
