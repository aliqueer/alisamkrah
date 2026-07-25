import React, { useState } from 'react';
import { BEFORE_AFTER_CASES } from '../data/workshopData';
import { ArrowLeftRight, Check, Sparkles } from 'lucide-react';

export const BeforeAfterGallery: React.FC = () => {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);

  const activeCase = BEFORE_AFTER_CASES[activeCaseIndex];

  return (
    <section id="gallery" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold mb-3">
            <Sparkles className="w-4 h-4" />
            <span>نتائج ملموسة وجودة حقيقية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            معرض الأعمال <span className="text-amber-400">(قبل وبعد الإصلاح)</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            نماذج واقعية من شغل أيدي مهندسينا في تعديل الصدمات ورش الأفران الحرارية وتلميع السيارات الفارهة.
          </p>
        </div>

        {/* Case Selector Tabs */}
        <div className="flex items-center justify-center gap-3 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {BEFORE_AFTER_CASES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setActiveCaseIndex(idx)}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeCaseIndex === idx
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {item.carModel}
            </button>
          ))}
        </div>

        {/* Featured Interactive Comparison View */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-5xl mx-auto">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{activeCase.category}</span>
                <h3 className="text-2xl font-black text-white mt-1">{activeCase.title}</h3>
              </div>
              <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-semibold">
                طراز: {activeCase.carModel}
              </span>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              {activeCase.description}
            </p>

            {/* Side-by-side Before & After Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              
              {/* Before Image */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-rose-400">
                  <span>حالة السيارة قبل الإصلاح</span>
                  <span className="bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">الضرر والخدوش</span>
                </div>
                <div className="relative rounded-2xl overflow-hidden border-2 border-rose-500/30 shadow-lg h-64 sm:h-80 group">
                  <img
                    src={activeCase.beforeImage}
                    alt="قبل سمكرة السيارة"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-950/20"></div>
                  <div className="absolute bottom-3 right-3 bg-rose-600/90 text-white text-xs font-bold px-3 py-1 rounded-lg backdrop-blur-sm">
                    قبل الإصلاح
                  </div>
                </div>
              </div>

              {/* After Image */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
                  <span>بعد الرش والتعديل بالفرن الحراري</span>
                  <span className="bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">100% مطابقة وكالة</span>
                </div>
                <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/30 shadow-lg h-64 sm:h-80 group">
                  <img
                    src={activeCase.afterImage}
                    alt="بعد سمكرة ورش السيارة"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
                  <div className="absolute bottom-3 right-3 bg-emerald-600/90 text-white text-xs font-bold px-3 py-1 rounded-lg backdrop-blur-sm flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>بعد الاصلاح بالفرن</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
