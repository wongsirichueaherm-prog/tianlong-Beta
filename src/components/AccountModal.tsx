import React, { useState } from 'react';
import { X, Package, Bell, User } from 'lucide-react';
import {
  formatTHB,
  type NoticeItem,
  type OrderRecord,
  type UserAccount,
} from '../data/products';
import { VermilionSeal } from './ChineseMotifs';

export type AccountTab = 'orders' | 'notices' | 'profile';

interface AccountModalProps {
  open: boolean;
  initialTab: AccountTab;
  onClose: () => void;
  user: UserAccount | null;
  orders: OrderRecord[];
  notices: NoticeItem[];
  onLogin: (email: string, password: string) => Promise<void>;
  onRegister: (name: string, email: string, password: string) => Promise<void>;
  onLogout: () => Promise<void>;
  onMarkNoticesRead: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  open,
  initialTab,
  onClose,
  user,
  orders,
  notices,
  onLogin,
  onRegister,
  onLogout,
  onMarkNoticesRead,
}) => {
  const [tab, setTab] = useState<AccountTab>(initialTab);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (open) {
      setTab(initialTab);
      setAuthError('');
      if (initialTab === 'notices') {
        onMarkNoticesRead();
      }
    }
  }, [open, initialTab, onMarkNoticesRead]);

  if (!open) return null;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setLoading(true);
    try {
      if (authMode === 'register') {
        await onRegister(name.trim(), email.trim(), password);
      } else {
        await onLogin(email.trim(), password);
      }
      setPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ');
    } finally {
      setLoading(false);
    }
  };

  const unreadCount = notices.filter((n) => !n.read).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e1a16]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="ศูนย์สมาชิกและคำสั่งซื้อ"
    >
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#dfd4c0] bg-[#fdfbf6] p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่าง"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] text-[#5e5449] hover:text-[#1e1a16] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <VermilionSeal char="阁" size="sm" />
          <div>
            <h2 className="font-display text-xl font-bold text-[#1e1a16]">
              ศูนย์บริการสมาชิกเทียนหลง
            </h2>
            <p className="text-xs text-[#5e5449]">
              {user ? `ยินดีต้อนรับคุณ ${user.name}` : 'ติดตามคำสั่งซื้อ แจ้งเตือน และบัญชีสมาชิก'}
            </p>
          </div>
        </div>

        {/* Segmented Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] p-1 mb-6">
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'orders'
                ? 'bg-[#fdfbf6] text-[#a62c2b] shadow-xs border border-[#dfd4c0]'
                : 'text-[#5e5449] hover:text-[#1e1a16]'
            }`}
          >
            <Package className="h-4 w-4" />
            <span>คำสั่งซื้อ ({orders.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('notices');
              onMarkNoticesRead();
            }}
            className={`flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'notices'
                ? 'bg-[#fdfbf6] text-[#a62c2b] shadow-xs border border-[#dfd4c0]'
                : 'text-[#5e5449] hover:text-[#1e1a16]'
            }`}
          >
            <Bell className="h-4 w-4" />
            <span>แจ้งเตือน{unreadCount > 0 ? ` (${unreadCount})` : ''}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={`flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'profile'
                ? 'bg-[#fdfbf6] text-[#a62c2b] shadow-xs border border-[#dfd4c0]'
                : 'text-[#5e5449] hover:text-[#1e1a16]'
            }`}
          >
            <User className="h-4 w-4" />
            <span>{user ? 'บัญชีของฉัน' : 'เข้าสู่ระบบ'}</span>
          </button>
        </div>

        {/* Tab 1: Orders */}
        {tab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] p-8 text-center">
                <p className="font-display text-base font-medium text-[#1e1a16]">
                  ยังไม่มีประวัติคำสั่งซื้อ
                </p>
                <p className="mt-1 text-sm text-[#5e5449]">
                  เมื่อคุณสั่งซื้อสินค้า ระบบจะแสดงสถานะการจัดส่งและรายการสินค้าที่นี่
                </p>
              </div>
            ) : (
              orders.map((order) => (
                <article
                  key={order.id}
                  className="rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dfd4c0] pb-3">
                    <div>
                      <span className="font-display text-base font-semibold text-[#1e1a16]">
                        คำสั่งซื้อ #{order.id}
                      </span>
                      <span className="ml-2 text-xs text-[#5e5449]">
                        {new Date(order.created_at).toLocaleString('th-TH', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                        })}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-[#2b5d4f]">
                      {order.status} · {order.payment_status}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1 text-sm text-[#1e1a16]">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="flex justify-between">
                        <span>
                          {item.product_name} × {item.quantity}
                        </span>
                        <span className="tabular-nums text-[#5e5449]">
                          {formatTHB(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#dfd4c0] pt-3 text-sm">
                    <span className="text-[#5e5449]">
                      จัดส่ง: {order.shipping_name} ·{' '}
                      {order.payment_method === 'cod' ? 'เก็บเงินปลายทาง' : 'โอนเงิน'}
                    </span>
                    <span className="font-display text-base font-bold text-[#a62c2b] tabular-nums">
                      {formatTHB(order.total)}
                    </span>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Notifications */}
        {tab === 'notices' && (
          <div className="space-y-3">
            {notices.length === 0 ? (
              <div className="rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] p-8 text-center">
                <p className="font-display text-base font-medium text-[#1e1a16]">
                  ยังไม่มีการแจ้งเตือนใหม่
                </p>
                <p className="mt-1 text-sm text-[#5e5449]">
                  ข่าวสารสถานะคำสั่งซื้อและโปรโมชันจะแจ้งเตือนที่นี่
                </p>
              </div>
            ) : (
              notices.map((n) => (
                <article
                  key={n.id}
                  className="rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-[#1e1a16]">
                      {n.title}
                    </h3>
                    <span className="text-xs text-[#7a6850]">
                      {new Date(n.created_at).toLocaleDateString('th-TH')}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#5e5449]">{n.message}</p>
                </article>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Profile / Login */}
        {tab === 'profile' && (
          <div>
            {user ? (
              <div className="space-y-5">
                <div className="rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] p-5">
                  <p className="text-xs text-[#7a6850]">บัญชีสมาชิก TIANLONG TECHNOLOGY</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#1e1a16]">
                    {user.name}
                  </h3>
                  <p className="text-sm text-[#5e5449]">{user.email}</p>
                </div>

                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full rounded-lg border border-[#dfd4c0] bg-[#f7f3ea] px-5 py-2.5 text-sm font-medium text-[#a62c2b] hover:bg-[#ede4d3] transition-colors cursor-pointer"
                >
                  ออกจากระบบ
                </button>
              </div>
            ) : (
              <form onSubmit={handleAuthSubmit} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-[#1e1a16]">
                    {authMode === 'login' ? 'เข้าสู่ระบบสมาชิก' : 'สมัครสมาชิกใหม่'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode(authMode === 'login' ? 'register' : 'login');
                      setAuthError('');
                    }}
                    className="text-sm font-medium text-[#a62c2b] hover:underline cursor-pointer"
                  >
                    {authMode === 'login' ? 'สมัครสมาชิกใหม่ →' : 'มีบัญชีแล้ว? เข้าสู่ระบบ'}
                  </button>
                </div>

                {authMode === 'register' && (
                  <div>
                    <label className="block text-sm font-medium text-[#1e1a16] mb-1.5">
                      ชื่อที่แสดง
                    </label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="เช่น วงศ์สิริ"
                      className="w-full rounded-lg border border-[#dfd4c0] bg-[#fff] px-3.5 py-2.5 text-sm text-[#1e1a16]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-[#1e1a16] mb-1.5">
                    อีเมล
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-lg border border-[#dfd4c0] bg-[#fff] px-3.5 py-2.5 text-sm text-[#1e1a16]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1e1a16] mb-1.5">
                    รหัสผ่าน (อย่างน้อย 8 ตัวอักษร)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-lg border border-[#dfd4c0] bg-[#fff] px-3.5 py-2.5 text-sm text-[#1e1a16]"
                  />
                </div>

                {authError && (
                  <p className="text-sm font-medium text-[#a62c2b]" role="alert">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-[#a62c2b] px-5 py-3 text-sm font-medium text-[#f7f3ea] hover:bg-[#882120] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {loading
                    ? 'กำลังดำเนินการ...'
                    : authMode === 'login'
                      ? 'เข้าสู่ระบบ'
                      : 'สร้างบัญชีสมาชิก'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
