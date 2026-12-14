import React, { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Award, Check, Copy, RotateCw, ShieldCheck, Sparkles, Wifi } from 'lucide-react';

export type VaultMembershipCardProps = {
  brandName?: string;
  brandLogo?: string;
  memberName?: string;
  memberEmail?: string;
  memberId?: string;
  tier?: string;
  credit?: string;
  promoCode?: string;
  variant?: 'titanium' | 'obsidian';
  onCopyCode?: (code: string) => void;
  className?: string;
};

/**
 * Tactile 3D pointer-tilting membership card with dynamic specular sheen and click-to-flip back face.
 */
export const VaultMembershipCard = ({
  brandName = 'SK STYLES',
  brandLogo = '/sk style.png',
  memberName = 'VIP MEMBER',
  memberEmail,
  memberId = 'SKV • 2026 • 8841',
  tier = 'Priority Access',
  credit = '₹500 Active',
  promoCode = 'SKVAULT15',
  variant = 'titanium',
  onCopyCode,
  className,
}: VaultMembershipCardProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);

    const maxDeg = 12;
    const ry = (px - 0.5) * (maxDeg * 2);
    const rx = (0.5 - py) * (maxDeg * 2);

    setTilt({
      rx,
      ry,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  const handleFlip = () => {
    setFlipped((prev) => !prev);
  };

  const handleCopy = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(promoCode);
    setCopied(true);
    onCopyCode?.(promoCode);
    setTimeout(() => setCopied(false), 2200);
  };

  const isTitanium = variant === 'titanium';

  return (
    <div className={cn('w-full max-w-[420px] mx-auto select-none', className)}>
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleFlip}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleFlip();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`SK STYLES Vault Membership Card for ${memberName}. Press to flip.`}
        aria-pressed={flipped}
        className="relative w-full aspect-[1.586/1] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-2xl sm:rounded-3xl [perspective:1100px]"
      >
        {/* Outer 3D Tilt Wrapper */}
        <div
          className="relative w-full h-full [transform-style:preserve-3d]"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.active ? 1.02 : 1})`,
            transition: tilt.active
              ? 'transform 90ms ease-out'
              : 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Inner Flip Wrapper */}
          <div
            className="relative w-full h-full [transform-style:preserve-3d] transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* ==================== FRONT FACE ==================== */}
            <div
              className={cn(
                'absolute inset-0 rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col justify-between overflow-hidden [backface-visibility:hidden]',
                isTitanium
                  ? 'bg-gradient-to-br from-stone-100 via-white to-stone-200 text-stone-900 border border-stone-300/90 shadow-[0_24px_50px_-14px_rgba(15,23,42,0.22)]'
                  : 'bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 text-white border border-white/15 shadow-[0_28px_60px_-14px_rgba(0,0,0,0.65)]'
              )}
            >
              {/* Subtle Radial Specular Glare following Pointer */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{
                  opacity: tilt.active ? 1 : 0.45,
                  background: isTitanium
                    ? `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.85) 0%, rgba(217,119,6,0.12) 32%, transparent 68%)`
                    : `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.22) 0%, rgba(245,158,11,0.14) 30%, transparent 66%)`,
                }}
              />

              {/* Faint Editorial Watermark */}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute -right-4 top-1/2 -translate-y-1/2 text-6xl sm:text-7xl font-black tracking-tighter pointer-events-none select-none',
                  isTitanium ? 'text-stone-900/[0.04]' : 'text-white/[0.04]'
                )}
              >
                VAULT
              </span>

              {/* Top Row: Brand & Tier Badge */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <img
                    src={brandLogo || '/sk style.png'}
                    alt={brandName}
                    className={cn(
                      'w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white p-0.5 object-contain shadow-sm',
                      isTitanium ? 'border border-stone-200' : 'border border-white/20'
                    )}
                  />
                  <div>
                    <span className="font-black text-xs sm:text-sm tracking-wide block leading-none">
                      {brandName}<span className="text-rose-500">.</span>
                    </span>
                    <span
                      className={cn(
                        'text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.2em]',
                        isTitanium ? 'text-stone-500' : 'text-slate-400'
                      )}
                    >
                      Vault Pass 2026
                    </span>
                  </div>
                </div>

                <span
                  className={cn(
                    'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider shadow-sm',
                    isTitanium
                      ? 'bg-stone-900 text-white'
                      : 'bg-white/10 border border-white/15 text-amber-300 backdrop-blur-md'
                  )}
                >
                  <Sparkles size={10} className="text-amber-400" />
                  <span>{tier}</span>
                </span>
              </div>

              {/* Middle Row: Brushed Metallic Chip + NFC + Member ID */}
              <div className="relative z-10 flex items-center justify-between gap-3 my-auto py-1">
                <div className="flex items-center gap-2.5">
                  {/* Gold/Champagne EMV Chip */}
                  <div
                    className={cn(
                      'w-9 h-7 sm:w-11 sm:h-8 rounded-md border flex items-center justify-center relative overflow-hidden shadow-inner',
                      isTitanium
                        ? 'bg-gradient-to-br from-amber-200 via-amber-100 to-amber-300 border-amber-400/70'
                        : 'bg-gradient-to-br from-amber-300 via-amber-200 to-amber-500 border-amber-200/60'
                    )}
                  >
                    <div className="w-full h-px bg-amber-900/20 absolute top-1/2" />
                    <div className="h-full w-px bg-amber-900/20 absolute left-1/3" />
                    <div className="h-full w-px bg-amber-900/20 absolute right-1/3" />
                  </div>
                  <Wifi
                    size={16}
                    className={cn(
                      'rotate-90',
                      isTitanium ? 'text-stone-400' : 'text-slate-400'
                    )}
                  />
                </div>

                <span
                  className={cn(
                    'font-mono text-[10px] sm:text-xs font-bold tracking-[0.18em]',
                    isTitanium ? 'text-stone-500' : 'text-slate-300'
                  )}
                >
                  {memberId}
                </span>
              </div>

              {/* Bottom Row: Member Name, Active Credit & Flip Cue */}
              <div className="relative z-10 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <span
                    className={cn(
                      'text-[8px] sm:text-[9px] font-bold uppercase tracking-widest block',
                      isTitanium ? 'text-stone-400' : 'text-slate-400'
                    )}
                  >
                    Cardholder
                  </span>
                  <strong className="text-sm sm:text-base font-black tracking-tight truncate block">
                    {memberName}
                  </strong>
                  {memberEmail && (
                    <span
                      className={cn(
                        'text-[10px] truncate block',
                        isTitanium ? 'text-stone-500' : 'text-slate-400'
                      )}
                    >
                      {memberEmail}
                    </span>
                  )}
                </div>

                <div className="text-right shrink-0">
                  <span
                    className={cn(
                      'text-[8px] sm:text-[9px] font-bold uppercase tracking-widest block',
                      isTitanium ? 'text-stone-400' : 'text-slate-400'
                    )}
                  >
                    Vault Credit
                  </span>
                  <span
                    className={cn(
                      'text-xs sm:text-sm font-black block',
                      isTitanium ? 'text-emerald-700' : 'text-emerald-400'
                    )}
                  >
                    {credit}
                  </span>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 text-[9px] font-semibold mt-0.5',
                      isTitanium ? 'text-stone-500' : 'text-slate-400'
                    )}
                  >
                    <RotateCw size={9} />
                    <span>Flip for code</span>
                  </span>
                </div>
              </div>
            </div>

            {/* ==================== BACK FACE ==================== */}
            <div
              className={cn(
                'absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col justify-between [backface-visibility:hidden] [transform:rotateY(180deg)]',
                isTitanium
                  ? 'bg-gradient-to-br from-stone-50 via-white to-stone-200 text-stone-900 border border-stone-300/90 shadow-[0_24px_50px_-14px_rgba(15,23,42,0.22)]'
                  : 'bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white border border-white/15 shadow-[0_28px_60px_-14px_rgba(0,0,0,0.65)]'
              )}
            >
              {/* Magnetic Stripe */}
              <div
                className={cn(
                  'w-full h-7 sm:h-9 mt-3 sm:mt-4 flex items-center justify-between px-4 sm:px-6',
                  isTitanium ? 'bg-stone-900 text-white' : 'bg-black/80 text-slate-300'
                )}
              >
                <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.25em] text-amber-400">
                  Authorized Vault Member
                </span>
                <span className="text-[9px] font-mono opacity-70">256-BIT PASS</span>
              </div>

              {/* Center Copyable Promo Code & Perks */}
              <div className="px-4 sm:px-6 py-2 flex-1 flex flex-col justify-center gap-2 sm:gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span
                      className={cn(
                        'text-[9px] font-bold uppercase tracking-widest block',
                        isTitanium ? 'text-stone-500' : 'text-slate-400'
                      )}
                    >
                      Extra 15% Combo Code
                    </span>
                    <strong className="font-mono text-base sm:text-lg font-black tracking-widest">
                      {promoCode}
                    </strong>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] font-extrabold transition-all shadow-sm',
                      copied
                        ? 'bg-emerald-600 text-white'
                        : isTitanium
                          ? 'bg-stone-900 hover:bg-rose-600 text-white'
                          : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                    )}
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copied ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>

                <div
                  className={cn(
                    'grid grid-cols-2 gap-1.5 text-[10px] pt-1.5 border-t',
                    isTitanium
                      ? 'border-stone-200 text-stone-600'
                      : 'border-white/10 text-slate-300'
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={12} className="text-amber-500 shrink-0" />
                    <span className="truncate">48h Early Capsules</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Award size={12} className="text-rose-500 shrink-0" />
                    <span className="truncate">Free Express Delivery</span>
                  </div>
                </div>
              </div>

              {/* Bottom Flip Cue */}
              <div
                className={cn(
                  'px-4 sm:px-6 pb-3 sm:pb-4 flex items-center justify-between text-[9px] sm:text-[10px]',
                  isTitanium ? 'text-stone-500' : 'text-slate-400'
                )}
              >
                <span>SK STYLES Atelier • Valid Online</span>
                <span className="inline-flex items-center gap-1 font-semibold">
                  <RotateCw size={10} />
                  <span>Flip to front</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
