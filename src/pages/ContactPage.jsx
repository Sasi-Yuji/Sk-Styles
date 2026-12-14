import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { faqs } from '../data/faqData';
import { PaperPlane } from '@/components/ui/paper-plane';
import { sendSupportEmail } from '@/lib/sendSupportEmail';
import {
  Mail,
  Phone,
  Clock,
  MapPin,
  ShieldCheck,
  Truck,
  Sparkles,
  ChevronDown,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';

export default function ContactPage() {
  const { storeSettings, showToast, setActiveTab, setSelectedCategory } = useCart();
  const [openFaq, setOpenFaq] = useState(faqs[0]?.id ?? null);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950">
      {/* =========================================================================
         1. COMPACT EDITORIAL CONTACT HEADER
         ========================================================================= */}
      <section className="relative overflow-hidden bg-slate-950 text-white border-b border-white/10">
        <div
          className="absolute inset-0 pointer-events-none opacity-65"
          style={{
            background:
              'radial-gradient(circle at 80% 25%, rgba(230, 57, 70, 0.2), transparent 45%), radial-gradient(circle at 15% 80%, rgba(245, 158, 11, 0.14), transparent 50%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-bold tracking-[0.18em] uppercase text-amber-300">
              <Sparkles size={13} />
              <span>CONCIERGE &amp; CLIENT CARE • {storeSettings.storeName}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.05] m-0">
              LET&apos;S TALK{' '}
              <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 bg-clip-text text-transparent">
                STYLE &amp; FIT.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed m-0">
              Questions on sizing, custom pairings, bulk studio orders, or live parcel tracking? Write us an air-mail note and hit{' '}
              <strong className="text-white">Fold &amp; send</strong> — our specialists respond within 24 hours.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 max-w-full">
            <a
              href={`mailto:${storeSettings.supportEmail}`}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-white text-slate-900 hover:bg-amber-400 font-bold text-xs uppercase tracking-wider transition-colors shadow-sm no-underline max-w-full"
            >
              <Mail size={14} className="shrink-0" />
              <span className="truncate">{storeSettings.supportEmail}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setActiveTab('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs uppercase tracking-wider backdrop-blur-md transition-colors"
            >
              <span>Browse Catalog</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
         2. MAIN CONTACT STAGE: CONCIERGE DETAILS (LEFT) + 3D PAPER PLANE LETTER (RIGHT)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Support Channels & Atelier Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 sm:p-7 shadow-sm space-y-5">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-rose-600">
                  DIRECT CHANNELS
                </span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1 mb-0">
                  Client Concierge Desk
                </h2>
                <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1 mb-0">
                  Reach {storeSettings.storeName} directly for styling advice, exchanges, or priority delivery requests.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href={`mailto:${storeSettings.supportEmail}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-stone-50 dark:bg-stone-800/70 border border-stone-200/80 dark:border-stone-700 hover:border-rose-300 transition-colors no-underline"
                >
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Email Support
                    </span>
                    <strong className="block text-sm font-extrabold text-slate-900 dark:text-white truncate">
                      {storeSettings.supportEmail}
                    </strong>
                    <span className="text-[11px] text-stone-500 dark:text-stone-400">
                      Replies within 2–4 business hours
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${(storeSettings.supportPhone || '').replace(/\s+/g, '')}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-stone-50 dark:bg-stone-800/70 border border-stone-200/80 dark:border-stone-700 hover:border-amber-300 transition-colors no-underline"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Direct Helpline
                    </span>
                    <strong className="block text-sm font-extrabold text-slate-900 dark:text-white">
                      {storeSettings.supportPhone}
                    </strong>
                    <span className="text-[11px] text-stone-500 dark:text-stone-400">
                      Mon – Sat · 9:00 AM – 8:00 PM IST
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-stone-50 dark:bg-stone-800/70 border border-stone-200/80 dark:border-stone-700">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Flagship Studio
                    </span>
                    <strong className="block text-sm font-extrabold text-slate-900 dark:text-white">
                      {storeSettings.storeName} Flagship Atelier
                    </strong>
                    <span className="text-[11px] text-stone-500 dark:text-stone-400">
                      Nungambakkam High Rd, Chennai · 600034
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-100 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs">
                <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300 font-semibold">
                  <Truck size={15} className="text-rose-600 shrink-0" />
                  <span>Free Shipping ₹{storeSettings.freeShippingThreshold}+</span>
                </div>
                <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300 font-semibold">
                  <ShieldCheck size={15} className="text-emerald-600 shrink-0" />
                  <span>7-Day Fit Exchange</span>
                </div>
              </div>
            </div>

            {/* Quick Support FAQs */}
            <div className="rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-6 shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <MessageSquare size={15} className="text-rose-600" />
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white m-0">
                  Quick Answers
                </h3>
              </div>

              <div className="space-y-2">
                {faqs.slice(0, 4).map((faq) => {
                  const open = openFaq === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-800/50 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : faq.id)}
                        className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left text-xs font-extrabold text-slate-900 dark:text-white"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={15}
                          className={`shrink-0 text-stone-400 transition-transform duration-200 ${
                            open ? 'rotate-180 text-rose-600' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <p className="px-4 pb-3 pt-0 text-xs text-stone-600 dark:text-stone-300 leading-relaxed m-0">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Folding Paper Plane Letter */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-gradient-to-br from-[#efece4] via-[#f5f2eb] to-stone-200/70 dark:from-stone-900 dark:via-stone-900 dark:to-slate-900 border border-stone-200/90 dark:border-stone-800 p-4 sm:p-8 lg:p-10 shadow-sm flex flex-col items-center justify-center">
              <div className="w-full max-w-md mb-5 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-stone-700 dark:text-stone-200">
                  <Clock size={13} className="text-rose-600" />
                  <span>Air-Mail Studio Note</span>
                </span>
                <span className="font-medium">Folds into a 3D plane on send</span>
              </div>

              <PaperPlane
                to={storeSettings.storeName || 'SK STYLES'}
                accent="#e63946"
                watermark={false}
                sentTitle="Your letter is in the air"
                placeholder="Write anything — sizing questions, order help, or styling requests…"
                onSubmit={async (data) => {
                  try {
                    await sendSupportEmail(
                      data,
                      storeSettings.supportEmail,
                      storeSettings.storeName
                    );
                    showToast(`Message sent to ${storeSettings.supportEmail}!`, 'success');
                  } catch (err) {
                    const msg = err instanceof Error ? err.message : '';
                    showToast(
                      msg
                        ? `${msg} (Check ${storeSettings.supportEmail} inbox & Spam for activation email)`
                        : `Unable to reach mail service — email ${storeSettings.supportEmail} directly.`,
                      'warning'
                    );
                  }
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
