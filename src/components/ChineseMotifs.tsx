import React from 'react';
import type { Product } from '../data/products';

/**
 * Traditional Chinese Vermilion Chop Seal (篆刻印章)
 */
export const VermilionSeal: React.FC<{
  char?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ char = '龙', size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-base rounded-[6px]',
    md: 'w-10 h-10 text-xl rounded-[8px]',
    lg: 'w-14 h-14 text-2xl rounded-[10px]',
  }[size];

  return (
    <span
      aria-hidden="true"
      className={`inline-grid place-items-center bg-[#a62c2b] text-[#f7f3ea] font-display font-bold select-none border border-[#d7be82]/50 shadow-xs shrink-0 ${sizeClasses} ${className}`}
    >
      {char}
    </span>
  );
};

/**
 * Traditional Chinese Meander / Fretwork Divider (回纹 / 云纹分隔线)
 */
export const ClassicalDivider: React.FC<{ label?: string; className?: string }> = ({
  label,
  className = '',
}) => (
  <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c8b899] to-[#b58938]/70" />
    <svg width="28" height="14" viewBox="0 0 28 14" fill="none" className="text-[#b58938] shrink-0">
      <path
        d="M1 7H7V2H12V12H16V2H21V7H27"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
    {label && (
      <span className="font-display text-xs tracking-[0.2em] text-[#7a6850] whitespace-nowrap">
        {label}
      </span>
    )}
    <svg width="28" height="14" viewBox="0 0 28 14" fill="none" className="text-[#b58938] shrink-0">
      <path
        d="M1 7H7V2H12V12H16V2H21V7H27"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c8b899] to-[#b58938]/70" />
  </div>
);

/**
 * Traditional Chinese Lattice Corner Brackets (中式花窗角纹)
 */
export const LatticeCorners: React.FC<{ colorClass?: string }> = ({
  colorClass = 'text-[#b58938]/60',
}) => (
  <>
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`pointer-events-none absolute top-2.5 left-2.5 w-4 h-4 ${colorClass}`}
      fill="none"
    >
      <path d="M1 15V1H15M5 11V5H11" stroke="currentColor" strokeWidth="1.4" />
    </svg>
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`pointer-events-none absolute top-2.5 right-2.5 w-4 h-4 ${colorClass}`}
      fill="none"
    >
      <path d="M23 15V1H9M19 11V5H13" stroke="currentColor" strokeWidth="1.4" />
    </svg>
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`pointer-events-none absolute bottom-2.5 left-2.5 w-4 h-4 ${colorClass}`}
      fill="none"
    >
      <path d="M1 9V23H15M5 13V19H11" stroke="currentColor" strokeWidth="1.4" />
    </svg>
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`pointer-events-none absolute bottom-2.5 right-2.5 w-4 h-4 ${colorClass}`}
      fill="none"
    >
      <path d="M23 9V23H9M19 13V19H13" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  </>
);

/**
 * Hero Showcase Moon-Gate Visual (月洞门与天龙御器)
 */
export const HeroMoonGateVisual: React.FC = () => (
  <div className="relative w-full h-full min-h-[340px] flex items-center justify-center p-6">
    {/* Outer octagonal / circular moon-gate lattice */}
    <div className="relative w-full max-w-[380px] aspect-square rounded-full border border-[#b58938]/40 bg-[#1e1a16] flex items-center justify-center p-7 shadow-xl">
      <div className="absolute inset-3 rounded-full border border-[#d7be82]/25 pointer-events-none" />
      <div className="absolute inset-6 rounded-full border border-dashed border-[#b58938]/25 pointer-events-none" />

      {/* Subtle cloud arch SVG behind laptop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 280 220"
        className="w-full h-full max-w-[270px]"
        fill="none"
      >
        {/* Golden moon halo */}
        <circle cx="140" cy="100" r="78" fill="url(#moonGlow)" opacity="0.22" />
        {/* Stylized Chinese auspicious cloud ribbon */}
        <path
          d="M36 160 C55 148, 72 152, 86 160 C102 169, 122 152, 140 160 C158 168, 178 150, 194 160 C208 168, 226 154, 244 160"
          stroke="#b58938"
          strokeWidth="1.4"
          strokeOpacity="0.6"
        />
        {/* Laptop Screen */}
        <rect
          x="52"
          y="46"
          width="176"
          height="112"
          rx="8"
          fill="#2a241e"
          stroke="#d7be82"
          strokeWidth="2"
        />
        <rect
          x="60"
          y="54"
          width="160"
          height="96"
          rx="4"
          fill="url(#screenInk)"
        />
        {/* Inner lattice lines on screen */}
        <path
          d="M66 64V60H70 M214 64V60H210 M66 140V144H70 M214 140V144H210"
          stroke="#d7be82"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        {/* Dragon character emblem */}
        <text
          x="140"
          y="112"
          textAnchor="middle"
          fill="#d7be82"
          fontSize="44"
          fontFamily="Noto Serif SC, serif"
          fontWeight="700"
        >
          龙
        </text>
        <text
          x="140"
          y="136"
          textAnchor="middle"
          fill="#dfd4c0"
          fontSize="8"
          letterSpacing="3"
          fontFamily="sans-serif"
        >
          TIANLONG · 天龙科技
        </text>
        {/* Laptop Base */}
        <path
          d="M34 162 H246 L256 174 H24 Z"
          fill="url(#goldBase)"
          stroke="#d7be82"
          strokeWidth="1"
        />
        <rect x="118" y="164" width="44" height="3" rx="1.5" fill="#1e1a16" opacity="0.45" />
        <defs>
          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d7be82" />
            <stop offset="100%" stopColor="#1e1a16" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="screenInk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#191613" />
            <stop offset="60%" stopColor="#2e261d" />
            <stop offset="100%" stopColor="#463621" />
          </linearGradient>
          <linearGradient id="goldBase" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9c752b" />
            <stop offset="50%" stopColor="#e2c88c" />
            <stop offset="100%" stopColor="#9c752b" />
          </linearGradient>
        </defs>
      </svg>

      {/* Traditional Vermilion Chop Seal corner anchor */}
      <div className="absolute -bottom-2 right-6 flex items-center gap-2.5 bg-[#fdfbf6] border border-[#dfd4c0] px-3.5 py-2 rounded-lg shadow-md">
        <VermilionSeal char="天龙" size="sm" className="text-[11px] leading-none" />
        <div className="text-left leading-tight">
          <p className="font-display text-xs font-semibold text-[#1e1a16]">พลังแห่งมังกร</p>
          <p className="text-[11px] text-[#5e5449]">นวัตกรรมแห่งอนาคต</p>
        </div>
      </div>
    </div>
  </div>
);

/**
 * Bespoke Traditional Chinese Window-Lattice Product Illustration
 */
export const ProductArtwork: React.FC<{
  visualKey: Product['visualKey'];
  chineseName: string;
  size?: 'card' | 'detail' | 'thumb';
}> = ({ visualKey, chineseName, size = 'card' }) => {
  const isThumb = size === 'thumb';
  const isDetail = size === 'detail';

  const renderGlyph = () => {
    switch (visualKey) {
      case 'air':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            <circle cx="90" cy="56" r="42" stroke="#b58938" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
            <rect x="34" y="24" width="112" height="68" rx="6" fill="#231e19" stroke="#b58938" strokeWidth="1.6" />
            <rect x="40" y="30" width="100" height="56" rx="3" fill="#322a22" />
            <text x="90" y="65" textAnchor="middle" fill="#e5cd97" fontSize="22" fontFamily="Noto Serif SC, serif">
              轻
            </text>
            <path d="M22 95 H158 L164 103 H16 Z" fill="#b58938" />
          </svg>
        );
      case 'pro':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            <rect x="46" y="12" width="88" height="88" rx="44" stroke="#a62c2b" strokeWidth="1" opacity="0.35" />
            <rect x="28" y="20" width="124" height="74" rx="6" fill="#181512" stroke="#d7be82" strokeWidth="2" />
            <rect x="35" y="27" width="110" height="60" rx="3" fill="#27211b" />
            <text x="90" y="65" textAnchor="middle" fill="#d7be82" fontSize="24" fontFamily="Noto Serif SC, serif" fontWeight="700">
              龙
            </text>
            <path d="M16 97 H164 L170 106 H10 Z" fill="#8b6928" />
          </svg>
        );
      case 'sound':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            <circle cx="90" cy="60" r="44" stroke="#b58938" strokeWidth="1.1" opacity="0.45" />
            <circle cx="90" cy="60" r="32" stroke="#a62c2b" strokeWidth="1" strokeDasharray="4 3" opacity="0.45" />
            {/* Stylized wireless earbuds */}
            <rect x="58" y="36" width="22" height="30" rx="11" fill="#231e19" stroke="#d7be82" strokeWidth="1.5" />
            <rect x="65" y="64" width="8" height="22" rx="4" fill="#b58938" />
            <rect x="100" y="36" width="22" height="30" rx="11" fill="#231e19" stroke="#d7be82" strokeWidth="1.5" />
            <rect x="107" y="64" width="8" height="22" rx="4" fill="#b58938" />
            <circle cx="69" cy="49" r="3" fill="#a62c2b" />
            <circle cx="111" cy="49" r="3" fill="#a62c2b" />
          </svg>
        );
      case 'move':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            <path d="M40 84 Q90 20 140 84" stroke="#b58938" strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
            <rect x="64" y="24" width="52" height="72" rx="26" fill="#231e19" stroke="#d7be82" strokeWidth="1.8" />
            <line x1="90" y1="24" x2="90" y2="54" stroke="#b58938" strokeWidth="1.2" />
            <rect x="86" y="36" width="8" height="14" rx="4" fill="#a62c2b" />
            <text x="90" y="78" textAnchor="middle" fill="#d7be82" fontSize="14" fontFamily="Noto Serif SC, serif">
              风
            </text>
          </svg>
        );
      case 'office':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            {/* Scroll & Bamboo Slip motif */}
            <rect x="44" y="24" width="92" height="72" rx="4" fill="#fdfbf6" stroke="#b58938" strokeWidth="1.6" />
            <rect x="38" y="20" width="8" height="80" rx="3" fill="#7a4c28" />
            <rect x="134" y="20" width="8" height="80" rx="3" fill="#7a4c28" />
            <line x1="60" y1="42" x2="120" y2="42" stroke="#1e1a16" strokeWidth="1.8" />
            <line x1="60" y1="56" x2="114" y2="56" stroke="#5e5449" strokeWidth="1.4" />
            <line x1="60" y1="70" x2="104" y2="70" stroke="#5e5449" strokeWidth="1.4" />
            <rect x="106" y="66" width="16" height="16" rx="2" fill="#a62c2b" />
            <text x="114" y="78" textAnchor="middle" fill="#f7f3ea" fontSize="10" fontFamily="Noto Serif SC, serif">
              文
            </text>
          </svg>
        );
      case 'desk':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            <rect x="30" y="18" width="120" height="72" rx="6" fill="#1e1a16" stroke="#d7be82" strokeWidth="1.8" />
            <rect x="36" y="24" width="108" height="60" rx="3" fill="#2d261f" />
            <circle cx="90" cy="54" r="18" stroke="#b58938" strokeWidth="1.2" opacity="0.7" />
            <text x="90" y="61" textAnchor="middle" fill="#d7be82" fontSize="20" fontFamily="Noto Serif SC, serif">
              案
            </text>
            <rect x="82" y="90" width="16" height="12" fill="#8b6928" />
            <rect x="60" y="101" width="60" height="5" rx="2" fill="#b58938" />
          </svg>
        );
      case 'pad':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            <rect x="48" y="16" width="76" height="88" rx="7" fill="#231e19" stroke="#d7be82" strokeWidth="1.8" />
            <rect x="54" y="22" width="64" height="76" rx="4" fill="#fdfbf6" />
            <path d="M68 48 Q84 36 100 50 T106 72" stroke="#1e1a16" strokeWidth="2" strokeLinecap="round" fill="none" />
            <rect x="66" y="70" width="14" height="14" rx="2" fill="#a62c2b" />
            <text x="73" y="81" textAnchor="middle" fill="#f7f3ea" fontSize="9" fontFamily="Noto Serif SC, serif">
              墨
            </text>
            {/* Stylus Brush Pen */}
            <path d="M134 26 L128 86 L132 94 L136 86 L140 26 Z" fill="#8b6928" stroke="#231e19" strokeWidth="1" />
          </svg>
        );
      case 'keyboard':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            <rect x="22" y="34" width="136" height="52" rx="7" fill="#231e19" stroke="#d7be82" strokeWidth="1.8" />
            {/* Key rows */}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect
                key={`r1-${i}`}
                x={31 + i * 17}
                y={42}
                width="13"
                height="10"
                rx="2"
                fill={i === 0 ? '#a62c2b' : '#fdfbf6'}
              />
            ))}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <rect
                key={`r2-${i}`}
                x={31 + i * 17}
                y={55}
                width="13"
                height="10"
                rx="2"
                fill="#efe7d6"
              />
            ))}
            <rect x="31" y="68" width="22" height="10" rx="2" fill="#b58938" />
            <rect x="57" y="68" width="64" height="10" rx="2" fill="#fdfbf6" />
            <rect x="125" y="68" width="22" height="10" rx="2" fill="#b58938" />
          </svg>
        );
      case 'monitor':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            <rect x="20" y="18" width="140" height="76" rx="4" fill="#181512" stroke="#d7be82" strokeWidth="2" />
            <rect x="25" y="23" width="130" height="66" rx="2" fill="#2a241d" />
            {/* Split dual-pane lattice */}
            <rect x="31" y="29" width="56" height="54" rx="2" stroke="#b58938" strokeWidth="1" strokeDasharray="3 2" />
            <rect x="93" y="29" width="56" height="54" rx="2" stroke="#b58938" strokeWidth="1" strokeDasharray="3 2" />
            <text x="90" y="62" textAnchor="middle" fill="#d7be82" fontSize="20" fontFamily="Noto Serif SC, serif">
              明
            </text>
            <rect x="84" y="94" width="12" height="10" fill="#8b6928" />
            <rect x="64" y="103" width="52" height="4" rx="2" fill="#d7be82" />
          </svg>
        );
      case 'cloud':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            {/* Auspicious Chinese Cloud */}
            <path
              d="M46 76 H134 C146 76 154 67 154 57 C154 47 146 39 136 39 C133 26 121 18 106 18 C93 18 82 25 77 36 C73 34 68 33 63 33 C48 33 36 44 36 58 C36 68 40 76 46 76 Z"
              fill="#231e19"
              stroke="#d7be82"
              strokeWidth="1.8"
            />
            <circle cx="92" cy="52" r="16" fill="#a62c2b" />
            <text x="92" y="58" textAnchor="middle" fill="#f7f3ea" fontSize="16" fontFamily="Noto Serif SC, serif" fontWeight="700">
              云
            </text>
            <path d="M56 88 H124" stroke="#b58938" strokeWidth="1.4" strokeDasharray="4 3" />
          </svg>
        );
      case 'academy':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            {/* Classical Chinese Pavilion Roof + Book */}
            <path d="M36 44 Q90 16 144 44 L132 48 H48 Z" fill="#a62c2b" stroke="#d7be82" strokeWidth="1.4" />
            <rect x="48" y="48" width="84" height="46" rx="3" fill="#fdfbf6" stroke="#b58938" strokeWidth="1.6" />
            <line x1="90" y1="48" x2="90" y2="94" stroke="#b58938" strokeWidth="1.4" />
            <text x="69" y="76" textAnchor="middle" fill="#1e1a16" fontSize="16" fontFamily="Noto Serif SC, serif" fontWeight="700">
              书
            </text>
            <text x="111" y="76" textAnchor="middle" fill="#1e1a16" fontSize="16" fontFamily="Noto Serif SC, serif" fontWeight="700">
              院
            </text>
          </svg>
        );
      case 'mini':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            {/* Compact Lacquer Jewelry/Seal Box style Mini PC */}
            <rect x="46" y="42" width="88" height="38" rx="6" fill="#231e19" stroke="#d7be82" strokeWidth="1.8" />
            <rect x="54" y="48" width="72" height="10" rx="2" fill="#322a22" />
            <circle cx="64" cy="68" r="3" fill="#a62c2b" />
            <rect x="74" y="66" width="18" height="4" rx="2" fill="#b58938" />
            <rect x="98" y="66" width="18" height="4" rx="2" fill="#b58938" />
            <text x="90" y="34" textAnchor="middle" fill="#7a6850" fontSize="13" fontFamily="Noto Serif SC, serif">
              袖珍
            </text>
          </svg>
        );
      case 'tower':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            {/* Workstation Tower like Classical Pagoda */}
            <rect x="64" y="16" width="52" height="88" rx="5" fill="#181512" stroke="#d7be82" strokeWidth="1.8" />
            <line x1="72" y1="30" x2="108" y2="30" stroke="#b58938" strokeWidth="1.4" />
            <line x1="72" y1="38" x2="108" y2="38" stroke="#b58938" strokeWidth="1.4" />
            <circle cx="90" cy="64" r="14" stroke="#a62c2b" strokeWidth="1.5" fill="#27211b" />
            <text x="90" y="70" textAnchor="middle" fill="#d7be82" fontSize="14" fontFamily="Noto Serif SC, serif" fontWeight="700">
              塔
            </text>
            <rect x="72" y="90" width="36" height="4" rx="2" fill="#b58938" />
          </svg>
        );
      case 'hub':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            {/* Bridge / Multi-port USB-C Hub */}
            <rect x="34" y="44" width="112" height="32" rx="6" fill="#231e19" stroke="#d7be82" strokeWidth="1.8" />
            {[0, 1, 2, 3].map((i) => (
              <rect
                key={`port-${i}`}
                x={46 + i * 24}
                y={54}
                width="14"
                height="12"
                rx="2"
                fill="#fdfbf6"
                stroke="#b58938"
                strokeWidth="1"
              />
            ))}
            <path d="M20 60 H34" stroke="#b58938" strokeWidth="3" strokeLinecap="round" />
            <circle cx="18" cy="60" r="4" fill="#a62c2b" />
          </svg>
        );
      case 'cam':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            {/* Circular Mirror Lens Webcam */}
            <rect x="44" y="32" width="92" height="46" rx="10" fill="#231e19" stroke="#d7be82" strokeWidth="1.8" />
            <circle cx="90" cy="55" r="16" fill="#181512" stroke="#b58938" strokeWidth="2" />
            <circle cx="90" cy="55" r="8" fill="#a62c2b" />
            <circle cx="87" cy="52" r="2.5" fill="#fdfbf6" />
            <path d="M74 78 L64 96 H116 L106 78 Z" fill="#8b6928" />
          </svg>
        );
      case 'shield':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            {/* Imperial Guard Shield */}
            <path
              d="M90 18 L132 32 V60 C132 84 110 98 90 106 C70 98 48 84 48 60 V32 Z"
              fill="#231e19"
              stroke="#d7be82"
              strokeWidth="2"
            />
            <path
              d="M90 28 L122 39 V59 C122 77 105 88 90 95 C75 88 58 77 58 59 V39 Z"
              fill="#a62c2b"
            />
            <text x="90" y="68" textAnchor="middle" fill="#f7f3ea" fontSize="22" fontFamily="Noto Serif SC, serif" fontWeight="700">
              护
            </text>
          </svg>
        );
      case 'deck':
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            {/* Layered Presentation Scrolls */}
            <rect x="52" y="24" width="88" height="62" rx="4" fill="#ede4d3" stroke="#b58938" strokeWidth="1.4" />
            <rect x="40" y="34" width="88" height="62" rx="4" fill="#fdfbf6" stroke="#231e19" strokeWidth="1.6" />
            <rect x="50" y="44" width="32" height="22" rx="2" fill="#a62c2b" />
            <line x1="90" y1="48" x2="116" y2="48" stroke="#1e1a16" strokeWidth="2" />
            <line x1="90" y1="58" x2="112" y2="58" stroke="#5e5449" strokeWidth="1.5" />
            <line x1="50" y1="78" x2="116" y2="78" stroke="#b58938" strokeWidth="1.5" />
          </svg>
        );
      case 'consult':
      default:
        return (
          <svg viewBox="0 0 180 120" className="w-3/4 h-3/4" fill="none" aria-hidden="true">
            {/* Traditional Chinese Seal & Compass */}
            <circle cx="90" cy="60" r="38" fill="#231e19" stroke="#d7be82" strokeWidth="1.8" />
            <polygon points="90,26 120,60 90,94 60,60" stroke="#b58938" strokeWidth="1.2" fill="none" />
            <circle cx="90" cy="60" r="16" fill="#a62c2b" />
            <text x="90" y="66" textAnchor="middle" fill="#f7f3ea" fontSize="16" fontFamily="Noto Serif SC, serif" fontWeight="700">
              策
            </text>
          </svg>
        );
    }
  };

  if (isThumb) {
    return (
      <div className="w-16 h-16 rounded-lg bg-[#efe7d6] border border-[#dfd4c0] flex items-center justify-center shrink-0 overflow-hidden">
        {renderGlyph()}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${
        isDetail ? 'h-72 sm:h-80' : 'h-52'
      } bg-gradient-to-br from-[#efe7d6] via-[#f5efe2] to-[#e6dbc4] flex flex-col items-center justify-center overflow-hidden`}
    >
      <LatticeCorners />
      {/* Subtle Chinese watermark seal in corner, crisp & readable */}
      <span
        aria-hidden="true"
        className="absolute bottom-3 right-4 font-display text-xs tracking-widest text-[#7a6850]/80"
      >
        {chineseName}
      </span>
      <div className="w-full h-full flex items-center justify-center p-4 transition-transform duration-300 group-hover:scale-105">
        {renderGlyph()}
      </div>
    </div>
  );
};
