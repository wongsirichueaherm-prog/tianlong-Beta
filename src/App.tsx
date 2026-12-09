import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Search,
  ShoppingBag,
  Plus,
  Minus,
  ArrowRight,
  Menu,
  X,
  Check,
  ShieldCheck,
  Compass,
  Headphones,
} from 'lucide-react';
import {
  INITIAL_PRODUCTS,
  formatTHB,
  type CartItem,
  type NoticeItem,
  type OrderRecord,
  type Product,
  type ProductCategory,
  type ProductVariant,
  type UserAccount,
} from './data/products';
import {
  ClassicalDivider,
  HeroMoonGateVisual,
  LatticeCorners,
  ProductArtwork,
  VermilionSeal,
} from './components/ChineseMotifs';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AccountModal, type AccountTab } from './components/AccountModal';

const STORAGE_KEYS = {
  cart: 'tl_cart_v2',
  user: 'tl_user_v2',
  orders: 'tl_orders_v2',
  notices: 'tl_notices_v2',
};

const CATEGORIES: ProductCategory[] = [
  'ทั้งหมด',
  'คอมพิวเตอร์',
  'อุปกรณ์เสริม',
  'ดิจิทัล',
];

const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: 'welcome-1',
    title: 'ยินดีต้อนรับสู่ 天龙科技 · TIANLONG TECHNOLOGY',
    message:
      'เลือกชมอุปกรณ์เทคโนโลยี คอมพิวเตอร์ และบริการดิจิทัลที่คัดสรรมาเพื่อการใช้งานที่เรียบง่ายและมั่นใจ',
    created_at: new Date().toISOString(),
    read: false,
  },
];

export default function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cart);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.user);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.orders);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [notices, setNotices] = useState<NoticeItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.notices);
      return raw ? JSON.parse(raw) : INITIAL_NOTICES;
    } catch {
      return INITIAL_NOTICES;
    }
  });

  // Search, Filter & Sort state
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('ทั้งหมด');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  // Navigation & Modal state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [accountModal, setAccountModal] = useState<{ open: boolean; tab: AccountTab }>({
    open: false,
    tab: 'orders',
  });

  // Toast Feedback
  const [toast, setToast] = useState<{ message: string; showCartAction?: boolean } | null>(null);

  const showToast = useCallback((message: string, showCartAction = false) => {
    setToast({ message, showCartAction });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Persist local state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
      }
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notices, JSON.stringify(notices));
    } catch {
      // ignore
    }
  }, [notices]);

  // Optional backend sync (silent graceful fallback if running standalone SPA)
  useEffect(() => {
    let active = true;
    fetch('/api/products')
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (!active || !Array.isArray(data?.products)) return;
        setProducts((prev) =>
          prev.map((localItem) => {
            const remote = data.products.find((r: { id: number }) => r.id === localItem.id);
            if (!remote) return localItem;
            return {
              ...localItem,
              name: remote.name || localItem.name,
              price: typeof remote.price === 'number' ? remote.price : localItem.price,
              stock: typeof remote.stock === 'number' ? remote.stock : localItem.stock,
              desc: remote.description || localItem.desc,
            };
          })
        );
      })
      .catch(() => {
        // Standalone mode uses INITIAL_PRODUCTS seamlessly
      });
    return () => {
      active = false;
    };
  }, []);

  // Filtered & sorted catalog
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchCategory = activeCategory === 'ทั้งหมด' || p.category === activeCategory;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, activeCategory, searchQuery, sortBy]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const getCartQty = useCallback(
    (productId: number) =>
      cart
        .filter((c) => c.id === productId)
        .reduce((sum, c) => sum + c.qty, 0),
    [cart]
  );

  const handleAddToCart = useCallback(
    (product: Product, qtyToAdd = 1, variant?: ProductVariant) => {
      const chosenVariant = variant ?? product.variants?.[0];
      const variantLabel = chosenVariant?.label;
      const priceDelta = chosenVariant?.priceDelta ?? 0;

      setCart((prev) => {
        const existing = prev.find(
          (item) => item.id === product.id && item.variantLabel === variantLabel
        );
        if (existing) {
          return prev.map((item) =>
            item.id === product.id && item.variantLabel === variantLabel
              ? { ...item, qty: Math.min(product.stock, item.qty + qtyToAdd) }
              : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            qty: Math.min(product.stock, qtyToAdd),
            variantLabel,
            priceDelta,
          },
        ];
      });
      showToast(
        `เพิ่ม "${product.name}${variantLabel ? ` (${variantLabel})` : ''}" ลงตะกร้าแล้ว`,
        true
      );
    },
    [showToast]
  );

  const handleUpdateCartQty = useCallback(
    (productId: number, delta: number, variantLabel?: string) => {
      const product = products.find((p) => p.id === productId);
      const maxStock = product?.stock ?? 99;
      setCart((prev) =>
        prev
          .map((item) =>
            item.id === productId && item.variantLabel === variantLabel
              ? { ...item, qty: Math.min(maxStock, item.qty + delta) }
              : item
          )
          .filter((item) => item.qty > 0)
      );
    },
    [products]
  );

  const handleRemoveFromCart = useCallback((productId: number, variantLabel?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.id === productId && item.variantLabel === variantLabel)
      )
    );
  }, []);

  const handleStartCheckout = useCallback(() => {
    if (cart.length === 0) {
      showToast('กรุณาเลือกสินค้าลงตะกร้าก่อนสั่งซื้อ');
      return;
    }
    setCartOpen(false);
    setCheckoutOpen(true);
  }, [cart.length, showToast]);

  const handleConfirmOrder = useCallback(
    async (payload: {
      shippingName: string;
      shippingPhone: string;
      shippingAddress: string;
      paymentMethod: 'bank_transfer' | 'cod';
    }): Promise<OrderRecord> => {
      const orderItems = cart
        .map((c) => {
          const p = products.find((prod) => prod.id === c.id);
          return p
            ? {
                product_id: p.id,
                product_name: c.variantLabel ? `${p.name} (${c.variantLabel})` : p.name,
                price: p.price + (c.priceDelta ?? 0),
                quantity: c.qty,
              }
            : null;
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

      // Try backend API first if available, otherwise record cleanly locally
      let createdId = `TL-${Math.floor(1000 + Math.random() * 9000)}`;
      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...payload,
            items: cart,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.order?.id) createdId = String(data.order.id);
        }
      } catch {
        // Local persistence handles standalone demo seamlessly
      }

      const newOrder: OrderRecord = {
        id: createdId,
        created_at: new Date().toISOString(),
        total,
        status: payload.paymentMethod === 'cod' ? 'รอยืนยันคำสั่งซื้อ' : 'รอตรวจสอบการชำระเงิน',
        payment_status: payload.paymentMethod === 'cod' ? 'ชำระเงินปลายทาง' : 'รอชำระเงิน',
        payment_method: payload.paymentMethod,
        shipping_name: payload.shippingName,
        shipping_phone: payload.shippingPhone,
        shipping_address: payload.shippingAddress,
        items: orderItems,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setNotices((prev) => [
        {
          id: `order-${createdId}`,
          title: `สร้างคำสั่งซื้อ #${createdId} สำเร็จ`,
          message: `ยอดรวม ${formatTHB(total)} · จัดส่งถึงคุณ ${payload.shippingName}`,
          created_at: new Date().toISOString(),
          read: false,
        },
        ...prev,
      ]);

      // Decrement local stock & clear cart
      setProducts((prev) =>
        prev.map((p) => {
          const ordered = cart.find((c) => c.id === p.id);
          return ordered ? { ...p, stock: Math.max(0, p.stock - ordered.qty) } : p;
        })
      );
      setCart([]);
      showToast(`บันทึกคำสั่งซื้อ #${createdId} เรียบร้อยแล้ว`);
      return newOrder;
    },
    [cart, products, showToast]
  );

  const handleLogin = useCallback(
    async (email: string, password: string) => {
      try {
        const res = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.user) {
            setUser(data.user);
            showToast(`เข้าสู่ระบบสำเร็จ ยินดีต้อนรับคุณ ${data.user.name}`);
            return;
          }
        }
      } catch {
        // Fallback to local session
      }

      const displayName = email.split('@')[0] || 'สมาชิกเทียนหลง';
      const localUser: UserAccount = {
        id: Date.now(),
        name: displayName,
        email,
        role: 'member',
      };
      setUser(localUser);
      showToast(`เข้าสู่ระบบสำเร็จ ยินดีต้อนรับคุณ ${localUser.name}`);
    },
    [showToast]
  );

  const handleRegister = useCallback(
    async (name: string, email: string, password: string) => {
      try {
        const res = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.user) {
            setUser(data.user);
            showToast('สมัครสมาชิกสำเร็จแล้ว');
            return;
          }
        }
      } catch {
        // Fallback to local session
      }

      const localUser: UserAccount = {
        id: Date.now(),
        name,
        email,
        role: 'member',
      };
      setUser(localUser);
      showToast(`สมัครสมาชิกสำเร็จ ยินดีต้อนรับคุณ ${name}`);
    },
    [showToast]
  );

  const handleLogout = useCallback(async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    setUser(null);
    showToast('ออกจากระบบแล้ว');
  }, [showToast]);

  const handleMarkNoticesRead = useCallback(() => {
    setNotices((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unreadNoticeCount = notices.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen flex flex-col xuan-surface text-[#1e1a16]">
      {/* Sticky Header: 3-Zone Contract */}
      <header className="sticky top-0 z-40 h-16 border-b border-[#dfd4c0] bg-[#f7f3ea]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <VermilionSeal char="龙" size="sm" />
            <span className="font-display text-lg font-bold tracking-tight text-[#1e1a16]">
              天龙科技 · TIANLONG
            </span>
          </a>

          {/* Zone 2: Concise Single-line Navigation Links */}
          <nav
            aria-label="เมนูหลัก"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5e5449]"
          >
            <a
              href="#home"
              className="hover:text-[#a62c2b] transition-colors whitespace-nowrap shrink-0"
            >
              หน้าแรก
            </a>
            <a
              href="#products"
              className="hover:text-[#a62c2b] transition-colors whitespace-nowrap shrink-0"
            >
              เลือกซื้อสินค้า
            </a>
            <a
              href="#heritage"
              className="hover:text-[#a62c2b] transition-colors whitespace-nowrap shrink-0"
            >
              ภูมิปัญญาแบรนด์
            </a>
            <button
              type="button"
              onClick={() => setAccountModal({ open: true, tab: 'orders' })}
              className="hover:text-[#a62c2b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              คำสั่งซื้อ{orders.length > 0 ? ` (${orders.length})` : ''}
            </button>
            <button
              type="button"
              onClick={() =>
                setAccountModal({ open: true, tab: 'profile' })
              }
              className="hover:text-[#a62c2b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {user ? user.name : 'สมาชิก'}
              {unreadNoticeCount > 0 ? ` · ${unreadNoticeCount}` : ''}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="เปิดตะกร้าสินค้า"
              className="inline-flex items-center gap-2 rounded-lg bg-[#a62c2b] px-4 py-2 text-sm font-medium text-[#f7f3ea] hover:bg-[#882120] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>ตะกร้า</span>
              <span className="tabular-nums">({totalCartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#dfd4c0] bg-[#fdfbf6] text-[#1e1a16] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-[#dfd4c0] bg-[#fdfbf6] px-4 py-4 shadow-lg">
            <nav className="flex flex-col gap-2 text-sm font-medium text-[#1e1a16]">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 hover:bg-[#ede4d3]"
              >
                หน้าแรก
              </a>
              <a
                href="#products"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 hover:bg-[#ede4d3]"
              >
                เลือกซื้อสินค้า
              </a>
              <a
                href="#heritage"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 hover:bg-[#ede4d3]"
              >
                ภูมิปัญญาแบรนด์
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAccountModal({ open: true, tab: 'orders' });
                }}
                className="rounded-lg px-3 py-2.5 text-left hover:bg-[#ede4d3] cursor-pointer"
              >
                คำสั่งซื้อของฉัน ({orders.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAccountModal({ open: true, tab: 'profile' });
                }}
                className="rounded-lg px-3 py-2.5 text-left hover:bg-[#ede4d3] cursor-pointer"
              >
                {user ? `บัญชี: ${user.name}` : 'เข้าสู่ระบบ / สมัครสมาชิก'}
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Section 1: Hero Showcase */}
        <section id="home" className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-12">
          <div className="relative overflow-hidden rounded-2xl border border-[#b58938]/40 ink-lacquer text-[#f7f3ea] shadow-xl">
            <LatticeCorners colorClass="text-[#d7be82]/45" />

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Copy */}
              <div className="lg:col-span-7 flex flex-col justify-center p-8 sm:p-12 lg:p-14">
                <p className="text-xs font-medium tracking-[0.2em] text-[#d7be82]">
                  天龙科技 · TIANLONG TECHNOLOGY
                </p>
                <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold leading-tight text-[#fdfbf6] [text-wrap:balance]">
                  พลังแห่งมังกร
                  <span className="block text-[#d7be82] mt-1">นวัตกรรมแห่งอนาคต</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#dfd4c0]">
                  คัดสรรอุปกรณ์ไอที โน้ตบุ๊ก ซอฟต์แวร์ และบริการให้คำปรึกษาที่เข้าใจง่าย
                  พร้อมช่วยเหลือให้ทุกการเรียน การทำงาน และชีวิตประจำวันลื่นไหลกว่าเดิม
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#products"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#a62c2b] px-6 py-3 text-sm font-medium text-[#f7f3ea] hover:bg-[#882120] transition-colors whitespace-nowrap"
                  >
                    <span>เลือกซื้อสินค้าเลย</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#heritage"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#d7be82]/45 px-5 py-3 text-sm font-medium text-[#f7f3ea] hover:bg-[#f7f3ea]/10 transition-colors whitespace-nowrap"
                  >
                    <span>ทำความรู้จักเรา</span>
                  </a>
                </div>
              </div>

              {/* Right Traditional Moon-Gate Visual */}
              <div className="lg:col-span-5 flex items-center justify-center border-t lg:border-t-0 lg:border-l border-[#d7be82]/20 bg-[#171411]/55">
                <HeroMoonGateVisual />
              </div>
            </div>
          </div>

          {/* 3-Column Trust Strip directly below Hero */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3.5 rounded-xl border border-[#dfd4c0] bg-[#fdfbf6] px-5 py-4">
              <ShieldCheck className="h-5 w-5 text-[#a62c2b] shrink-0" />
              <div>
                <p className="font-display text-sm font-semibold text-[#1e1a16]">
                  คัดสรรสินค้าคุณภาพ
                </p>
                <p className="text-xs text-[#5e5449]">
                  อุปกรณ์ทุกชิ้นผ่านการคัดเลือกเพื่อการใช้งานจริง
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 rounded-xl border border-[#dfd4c0] bg-[#fdfbf6] px-5 py-4">
              <Compass className="h-5 w-5 text-[#a62c2b] shrink-0" />
              <div>
                <p className="font-display text-sm font-semibold text-[#1e1a16]">
                  เลือกซื้อได้ง่าย ไม่ซับซ้อน
                </p>
                <p className="text-xs text-[#5e5449]">
                  ค้นหา กรองหมวดหมู่ และสั่งซื้อจบในไม่กี่ขั้นตอน
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3.5 rounded-xl border border-[#dfd4c0] bg-[#fdfbf6] px-5 py-4">
              <Headphones className="h-5 w-5 text-[#a62c2b] shrink-0" />
              <div>
                <p className="font-display text-sm font-semibold text-[#1e1a16]">
                  ดูแลและให้คำปรึกษา
                </p>
                <p className="text-xs text-[#5e5449]">
                  พร้อมแนะนำรุ่นที่เหมาะสมและดูแลหลังการขาย
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Easy-to-Use Product Catalog */}
        <section id="products" className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
          <ClassicalDivider label="คลังสินค้าเทียนหลง · 天龙宝阁" className="mb-10" />

          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#a62c2b]">
                OUR COLLECTION
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#1e1a16]">
                เลือกเทคโนโลยีที่ใช่สำหรับคุณ
              </h2>
              <p className="mt-1.5 text-sm text-[#5e5449]">
                กดที่สินค้าเพื่ออ่านรายละเอียด หรือกดปุ่มเพิ่มลงตะกร้าได้ทันที
              </p>
            </div>

            {/* Category Segmented Tabs */}
            <div
              role="tablist"
              aria-label="หมวดหมู่สินค้า"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#dfd4c0] bg-[#ede4d3]/70 p-1.5"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#a62c2b] text-[#f7f3ea] shadow-xs'
                        : 'text-[#5e5449] hover:text-[#1e1a16] hover:bg-[#fdfbf6]/70'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Sort Utility Bar */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7a6850]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาสินค้า เช่น โน้ตบุ๊ก หูฟัง เมาส์..."
                aria-label="ค้นหาสินค้า"
                className="w-full rounded-lg border border-[#dfd4c0] bg-[#fdfbf6] pl-10 pr-4 py-2.5 text-sm text-[#1e1a16] placeholder:text-[#8c7d69]"
              />
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-[#7a6850] tabular-nums whitespace-nowrap">
                {filteredProducts.length} รายการ
              </span>
              <label htmlFor="sortSelect" className="text-sm text-[#5e5449] whitespace-nowrap">
                เรียงตาม:
              </label>
              <select
                id="sortSelect"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
                }
                className="rounded-lg border border-[#dfd4c0] bg-[#fdfbf6] px-3.5 py-2.5 text-sm text-[#1e1a16] cursor-pointer"
              >
                <option value="featured">รายการแนะนำ</option>
                <option value="price-asc">ราคา: น้อยไปมาก</option>
                <option value="price-desc">ราคา: มากไปน้อย</option>
              </select>
            </div>
          </div>

          {/* 3-Column Uniform Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-8 rounded-xl border border-[#dfd4c0] bg-[#fdfbf6] p-12 text-center">
              <p className="font-display text-lg font-semibold text-[#1e1a16]">
                ไม่พบสินค้าที่ตรงกับคำค้นหา
              </p>
              <p className="mt-1 text-sm text-[#5e5449]">
                ลองเปลี่ยนคำค้นหา หรือเลือกดูสินค้าทั้งหมดในร้าน
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('ทั้งหมด');
                  setSearchQuery('');
                }}
                className="mt-5 rounded-lg bg-[#a62c2b] px-5 py-2.5 text-sm font-medium text-[#f7f3ea] hover:bg-[#882120] transition-colors cursor-pointer"
              >
                แสดงสินค้าทั้งหมด
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const qtyInCart = getCartQty(product.id);
                const outOfStock = product.stock < 1;
                const firstCartVariant =
                  cart.find((c) => c.id === product.id)?.variantLabel ??
                  product.variants?.[0]?.label;

                return (
                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#dfd4c0] bg-[#fdfbf6] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    {/* Visual Frame (Clickable to open detail) */}
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="block w-full text-left border-b border-[#dfd4c0] cursor-pointer"
                      aria-label={`ดูรายละเอียด ${product.name}`}
                    >
                      <ProductArtwork
                        visualKey={product.visualKey}
                        chineseName={product.chineseName}
                        size="card"
                      />
                    </button>

                    {/* Content */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        {/* Unboxed Clean Metadata */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#7a6850]">
                          <span>{product.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.tag}</span>
                          {product.variants && product.variants.length > 1 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>มี {product.variants.length} แบบ</span>
                            </>
                          )}
                          {outOfStock && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#a62c2b] font-medium">สินค้าหมด</span>
                            </>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="mt-1.5 block text-left cursor-pointer"
                        >
                          <h3 className="font-display text-lg font-semibold text-[#1e1a16] group-hover:text-[#a62c2b] transition-colors">
                            {product.name}
                          </h3>
                        </button>

                        <p className="mt-2 text-sm leading-relaxed text-[#5e5449] line-clamp-2">
                          {product.desc}
                        </p>
                      </div>

                      {/* Price & Effortless Action Baseline */}
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#dfd4c0]/80 pt-4">
                        <span className="font-display text-xl font-bold text-[#1e1a16] tabular-nums">
                          {formatTHB(product.price)}
                        </span>

                        {qtyInCart > 0 ? (
                          <div className="inline-flex items-center rounded-lg border border-[#a62c2b]/40 bg-[#f7f3ea]">
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateCartQty(product.id, -1, firstCartVariant)
                              }
                              aria-label={`ลดจำนวน ${product.name}`}
                              className="inline-flex h-9 w-9 items-center justify-center text-[#a62c2b] hover:bg-[#ede4d3] rounded-l-lg transition-colors cursor-pointer"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="min-w-[2rem] text-center text-sm font-semibold text-[#1e1a16] tabular-nums">
                              {qtyInCart}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateCartQty(product.id, 1, firstCartVariant)
                              }
                              aria-label={`เพิ่มจำนวน ${product.name}`}
                              disabled={qtyInCart >= product.stock}
                              className="inline-flex h-9 w-9 items-center justify-center text-[#a62c2b] hover:bg-[#ede4d3] disabled:opacity-40 rounded-r-lg transition-colors cursor-pointer"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={outOfStock}
                            onClick={() => handleAddToCart(product, 1)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#a62c2b] px-4 py-2 text-sm font-medium text-[#f7f3ea] hover:bg-[#882120] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Plus className="h-4 w-4" />
                            <span>{outOfStock ? 'หมดชั่วคราว' : 'เพิ่มลงตะกร้า'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Section 3: Brand Heritage & Service Promises */}
        <section id="heritage" className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <ClassicalDivider label="ภูมิปัญญาและบริการ · 龙之匠心" className="mb-10" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Heritage Card */}
            <div className="lg:col-span-5 relative rounded-2xl border border-[#b58938]/40 ink-lacquer p-8 text-[#f7f3ea] flex flex-col justify-between">
              <LatticeCorners colorClass="text-[#d7be82]/40" />
              <div>
                <div className="flex items-center gap-3">
                  <VermilionSeal char="天龙" size="md" className="text-sm" />
                  <div>
                    <p className="text-xs tracking-[0.18em] text-[#d7be82]">ABOUT TIANLONG</p>
                    <h2 className="font-display text-xl font-bold text-[#fdfbf6]">
                      สืบสานภูมิปัญญา สร้างสรรค์อนาคต
                    </h2>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#dfd4c0]">
                  TIANLONG TECHNOLOGY มุ่งมั่นทำให้เทคโนโลยีเป็นเรื่องง่าย เข้าถึงได้
                  และตอบโจทย์ชีวิตประจำวัน ทั้งนักเรียน นักศึกษา วัยทำงาน และผู้ประกอบการ
                </p>

                <div className="mt-6 border-t border-[#d7be82]/20 pt-5">
                  <p className="text-xs text-[#d7be82]">ผู้ริเริ่มและก่อตั้งแบรนด์</p>
                  <p className="mt-1 font-display text-base font-semibold text-[#fdfbf6]">
                    นายวงศ์สิริ เชื้อเหิม
                  </p>
                  <p className="mt-1 text-xs text-[#dfd4c0]">
                    “พลังแห่งมังกร นวัตกรรมแห่งอนาคต”
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="mailto:hello@tianlong.example"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#d7be82]/50 bg-[#f7f3ea]/10 px-5 py-2.5 text-sm font-medium text-[#fdfbf6] hover:bg-[#f7f3ea]/20 transition-colors whitespace-nowrap"
                >
                  <span>ติดต่อสอบถามทีมงาน</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right: 3 Clear Service Pillars */}
            <div className="lg:col-span-7 rounded-2xl border border-[#dfd4c0] bg-[#fdfbf6] p-8 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.18em] text-[#a62c2b]">
                WHY TIANLONG
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#1e1a16]">
                มากกว่าแค่ร้านค้า คือผู้ช่วยด้านเทคโนโลยี
              </h2>

              <div className="mt-6 divide-y divide-[#dfd4c0]">
                <article className="flex items-start gap-4 py-4 first:pt-0">
                  <span className="font-display text-lg font-bold text-[#a62c2b] tabular-nums">
                    01
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#1e1a16]">
                      เลือกสินค้าได้ตรงความต้องการ
                    </h3>
                    <p className="mt-1 text-sm text-[#5e5449]">
                      สรุปสเปกสำคัญให้อ่านเข้าใจง่าย ไม่ต้องปวดหัวกับศัพท์เทคนิคที่ซับซ้อน
                    </p>
                  </div>
                </article>

                <article className="flex items-start gap-4 py-4">
                  <span className="font-display text-lg font-bold text-[#a62c2b] tabular-nums">
                    02
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#1e1a16]">
                      สั่งซื้อง่าย ชำระเงินสะดวก
                    </h3>
                    <p className="mt-1 text-sm text-[#5e5449]">
                      ปรับจำนวนสินค้าได้ทันทีจากหน้าร้าน รองรับทั้งโอนเงินและเก็บเงินปลายทาง
                    </p>
                  </div>
                </article>

                <article className="flex items-start gap-4 py-4 last:pb-0">
                  <span className="font-display text-lg font-bold text-[#a62c2b] tabular-nums">
                    03
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#1e1a16]">
                      พร้อมดูแลหลังการขายอย่างต่อเนื่อง
                    </h3>
                    <p className="mt-1 text-sm text-[#5e5449]">
                      ติดตามสถานะคำสั่งซื้อได้ทุกขั้นตอน พร้อมบริการให้คำปรึกษาเมื่อต้องการ
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#b58938]/30 ink-lacquer text-[#dfd4c0]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <VermilionSeal char="龙" size="sm" />
              <div>
                <p className="font-display text-base font-bold text-[#fdfbf6]">
                  天龙科技 · TIANLONG TECHNOLOGY
                </p>
                <p className="text-xs text-[#b58938]">
                  พลังแห่งมังกร นวัตกรรมแห่งอนาคต
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <a href="#home" className="hover:text-[#fdfbf6] transition-colors">
                หน้าแรก
              </a>
              <a href="#products" className="hover:text-[#fdfbf6] transition-colors">
                สินค้า
              </a>
              <a href="#heritage" className="hover:text-[#fdfbf6] transition-colors">
                เกี่ยวกับเรา
              </a>
              <button
                type="button"
                onClick={() => setAccountModal({ open: true, tab: 'orders' })}
                className="hover:text-[#fdfbf6] transition-colors cursor-pointer"
              >
                คำสั่งซื้อ
              </button>
            </div>
          </div>

          <div className="mt-8 border-t border-[#d7be82]/20 pt-5 text-xs text-[#9c8e7a]">
            © {new Date().getFullYear()} TIANLONG TECHNOLOGY · สืบสานภูมิปัญญา สร้างสรรค์เทคโนโลยีแห่งอนาคต
          </div>
        </div>
      </footer>

      {/* Interactive Drawers & Modals */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        products={products}
        onUpdateQty={handleUpdateCartQty}
        onRemove={handleRemoveFromCart}
        onCheckout={handleStartCheckout}
      />

      <ProductModal
        key={selectedProduct?.id ?? 'closed'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cart={cart}
        products={products}
        user={user}
        onConfirmOrder={handleConfirmOrder}
        onViewOrders={() => setAccountModal({ open: true, tab: 'orders' })}
      />

      <AccountModal
        open={accountModal.open}
        initialTab={accountModal.tab}
        onClose={() => setAccountModal((prev) => ({ ...prev, open: false }))}
        user={user}
        orders={orders}
        notices={notices}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onLogout={handleLogout}
        onMarkNoticesRead={handleMarkNoticesRead}
      />

      {/* Toast Notification with Instant Cart Shortcut */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-[#b58938]/50 bg-[#1e1a16] px-4 py-3 text-sm text-[#f7f3ea] shadow-xl max-w-[92vw]"
        >
          <Check className="h-4 w-4 text-[#d7be82] shrink-0" />
          <span>{toast.message}</span>
          {toast.showCartAction && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setCartOpen(true);
              }}
              className="rounded-md bg-[#a62c2b] px-2.5 py-1 text-xs font-medium text-[#f7f3ea] hover:bg-[#882120] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              ดูตะกร้า
            </button>
          )}
        </div>
      )}
    </div>
  );
}
