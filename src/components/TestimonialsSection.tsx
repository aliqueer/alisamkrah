import React from 'react';
import { Star, Quote, MessageCircle } from 'lucide-react';
import { TESTIMONIALS, WORKSHOP_INFO } from '../data/workshopData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold mb-3">
            <Star className="w-4 h-4 fill-amber-400" />
            <span>ثقة عملائنا تقيمنا بـ 4.9/5</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            ماذا يقول عملاؤنا عن <span className="text-amber-400">خدماتنا؟</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            آراء وحيّة وتجارب حقيقية لملاك السيارات الذين قاموا بإصلاح ودهان سياراتهم لدينا.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-slate-900/90 p-8 rounded-3xl border border-slate-800 shadow-xl space-y-4 flex flex-col justify-between text-right"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-200 text-sm leading-relaxed font-normal italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-white text-sm">{t.name}</h4>
                  <span className="text-slate-400 block">{t.carModel}</span>
                </div>
                <span className="bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-lg border border-amber-500/20 font-semibold">
                  {t.serviceUsed}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Banner CTA */}
        <div className="mt-16 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 rounded-3xl p-8 sm:p-10 text-slate-950 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="text-center md:text-right space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black">هل تعرضت سيارتك لصدمة أو خدش؟</h3>
            <p className="text-slate-900 font-semibold text-sm sm:text-base">
              تواصل معنا الآن عبر الرقم <span className="font-bold underline dir-ltr inline-block">0505557816</span> واحصل على خصم 15% وتلميع مجاني.
            </p>
          </div>

          <div className="flex gap-3 flex-wrap justify-center">
            <a
              href={`tel:${WORKSHOP_INFO.phone}`}
              className="bg-slate-950 hover:bg-slate-900 text-white font-black px-6 py-3.5 rounded-2xl shadow transition"
            >
              اتصال مباشر: 0505557816
            </a>
            <a
              href={`${WORKSHOP_INFO.whatsappUrl}?text=${encodeURIComponent('السلام عليكم، أرغب في حجز موعد خصم 15% لسيارتي.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-700 hover:bg-emerald-800 text-white font-black px-6 py-3.5 rounded-2xl shadow transition flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>واتساب 0505557816</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
