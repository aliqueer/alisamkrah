import React from 'react';
import { ShieldCheck, Flame, Wrench, Award, Clock, DollarSign, Sparkles } from 'lucide-react';
import { WORKSHOP_INFO } from '../data/workshopData';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <Flame className="w-8 h-8 text-amber-400" />,
      title: 'فرن حراري إيطالي حديث',
      desc: 'كابينات تجفيف معزولة بنسبة 100% خالية من الأتربة لمنع التكتل والفقاعات ولضمان نعومة طلاء الفابريكا.',
    },
    {
      icon: <Wrench className="w-8 h-8 text-amber-400" />,
      title: 'مطابقة الألوان بالكمبيوتر',
      desc: 'جهاز مطابقة درجة ألوان البوية بالأطياف الضوئية (Spectrophotometer) لضمان عدم وجود أي اختلاف بين القطعة والبودي.',
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-amber-400" />,
      title: 'ضمان كتابي لمدة 5 سنوات',
      desc: 'نضمن جودة الدهان، عدم التقشير، عدم تغير اللون أو البهتان بفعل الحرارة والشمس طوال فترة الضمان.',
    },
    {
      icon: <Award className="w-8 h-8 text-amber-400" />,
      title: 'تقنية تعديل PDR العالمية',
      desc: 'سحب وتعديل الصدمات بدون بويّة بأحدث عصي الشفط والأجهزة الهيدروليكية للحفاظ على قيمة السيارة.',
    },
    {
      icon: <Clock className="w-8 h-8 text-amber-400" />,
      title: 'الالتزام بموعد التسليم',
      desc: 'نحترم وقت العميل ونسلم السيارة في الموعد المحدد والمكتوب بكرت الاستلام دون أي تأخير.',
    },
    {
      icon: <DollarSign className="w-8 h-8 text-amber-400" />,
      title: 'تسعير عادل وتخليص تأمين',
      desc: 'أسعار منافسة مع إمكانية إنهاء تقارير الحوادث والتأمين مع توفير سطحة سحب السيارة من موقع الحادث.',
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold mb-3">
            <Award className="w-4 h-4" />
            <span>معايير الجودة والإتقان</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            لماذا يختارنا ملاك <span className="text-amber-400">السيارات الحديثة والفارهة؟</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            نجمع بين الخبرة العريقة والتكنولوجيا الحديثة لتقديم أعلى معايير السمكرة والطلاء بالمملكة.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-950 p-8 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition-all duration-300 shadow-xl hover:-translate-y-1 space-y-4 text-right"
            >
              <div className="p-4 bg-slate-900 rounded-2xl w-fit border border-slate-800">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
