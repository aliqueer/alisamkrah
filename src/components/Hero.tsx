import React from 'react';
import { Phone, MessageCircle, ShieldCheck, Award, Sparkles, CheckCircle2, ChevronLeft, Wrench, Flame } from 'lucide-react';
import { WORKSHOP_INFO } from '../data/workshopData';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  const defaultWhatsappMessage = encodeURIComponent(
    'السلام عليكم، أود استشارة وحجز موعد لسمكرة أو دهان سيارتي.'
  );

  return (
    <section className="relative bg-slate-950 text-white pt-8 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left / Right Text Content (RTL) */}
          <div className="lg:col-span-7 space-y-6 text-right">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold shadow-inner">
              <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
              <span>المركز الأول المتخصص في سمكرة وطلاء أفران السيارات</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
              إعادة سيارتك لحالة <span className="text-amber-400 underline decoration-amber-500/40 underline-offset-8">الوكالة الفابريكا</span> بكل احترافية
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed font-normal max-w-2xl">
              نقدم أحدث تقنيات تعديل الصدمات بدون دهان (PDR)، وسمكرة الشاصيه بالكمبيوتر، ودهان الأفران الحرارية الإيطالية بمطابقة ألوان بالكمبيوتر 100% مع <span className="text-amber-400 font-bold">ضمان كتابي لمدة 5 سنوات</span>.
            </p>

            {/* Key Features Bullet List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200 pt-2 font-medium">
              <div className="flex items-center gap-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>فرن حراري إيطالي معزول خالٍ من الغبار</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>مطابقة ألوان الوكالة بالكمبيوتر (Glasurit)</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>تعديل صدمات بدون دهان (PDR) احترافي</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>إنهاء تقديرات الحادث والتأمين وسحب السطحة</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <button
                onClick={onOpenQuoteModal}
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-6 py-4 rounded-2xl shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2 text-base sm:text-lg"
              >
                <span>احصل على تسعيرة فورية</span>
                <ChevronLeft className="w-5 h-5" />
              </button>

              <a
                href={`${WORKSHOP_INFO.whatsappUrl}?text=${defaultWhatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-4 rounded-2xl shadow-lg shadow-emerald-600/20 transition-all duration-200 flex items-center gap-2 text-base"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                <span>واتساب: {WORKSHOP_INFO.phone}</span>
              </a>

              <a
                href={`tel:${WORKSHOP_INFO.phone}`}
                className="bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold px-5 py-4 rounded-2xl transition-all duration-200 flex items-center gap-2 text-base"
              >
                <Phone className="w-5 h-5 text-sky-400" />
                <span className="dir-ltr">0505557816</span>
              </a>
            </div>

            {/* Trust Footer Badges */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800">
                <p className="text-2xl font-black text-amber-400">{WORKSHOP_INFO.experienceYears}</p>
                <p className="text-xs text-slate-400 mt-1">سنة من الخبرة</p>
              </div>
              <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800">
                <p className="text-2xl font-black text-amber-400">{WORKSHOP_INFO.completedCars}</p>
                <p className="text-xs text-slate-400 mt-1">سيارة تم إصلاحها</p>
              </div>
              <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-800">
                <p className="text-2xl font-black text-amber-400">100%</p>
                <p className="text-xs text-slate-400 mt-1">مطابقة اللون بالكمبيوتر</p>
              </div>
            </div>

          </div>

          {/* Image / Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-500/20 group">
              <img
                src="/src/assets/images/hero_workshop_1784962432944.jpg"
                alt="ورشة فرن حراري لسمكرة ودهان السيارات"
                className="w-full h-[380px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

              {/* Float Card Badge over image */}
              <div className="absolute bottom-6 right-6 left-6 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-700/80 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base">ضمان كتابي شفهي ورسمي 5 سنوات</h4>
                    <p className="text-xs text-slate-300">نضمن عزل دهان الفرن ضد الشمس والبهتان وتغير درجات اللون.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Floating Pill */}
            <div className="absolute -top-4 -left-4 bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg border border-emerald-400/40 flex items-center gap-1.5 animate-bounce">
              <Sparkles className="w-4 h-4" />
              <span>استقبال فوري وبدون انتظار</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
