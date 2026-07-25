import React, { useState } from 'react';
import {
  Wrench,
  Paintbrush,
  Sparkles,
  CircleDot,
  FileText,
  ShieldAlert,
  Palette,
  Clock,
  ChevronLeft,
  Check,
  MessageCircle,
  Phone,
  ArrowRight
} from 'lucide-react';
import { SERVICES_LIST, WORKSHOP_INFO } from '../data/workshopData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectServiceForQuote: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForQuote }) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedServiceDetails, setSelectedServiceDetails] = useState<ServiceItem | null>(null);

  const categories = [
    { id: 'all', label: 'جميع الخدمات' },
    { id: 'denting', label: 'السمكرة وتعديل الصدمات (PDR)' },
    { id: 'painting', label: 'دهان الأفران الحرارية' },
    { id: 'rims', label: 'رش الجنوط وإصلاح الصدامات' },
    { id: 'insurance', label: 'تقديرات الحوادث والتأمين' },
  ];

  const filteredServices = activeTab === 'all'
    ? SERVICES_LIST
    : SERVICES_LIST.filter(s => s.category === activeTab);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench': return <Wrench className="w-6 h-6" />;
      case 'Paintbrush': return <Paintbrush className="w-6 h-6" />;
      case 'Palette': return <Palette className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      case 'CircleDot': return <CircleDot className="w-6 h-6" />;
      case 'FileText': return <FileText className="w-6 h-6" />;
      default: return <ShieldAlert className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-slate-900 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold mb-3">
            <Wrench className="w-4 h-4" />
            <span>خدماتنا المتخصصة والشاملة</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            دليل خدمات <span className="text-amber-400">السمكرة والدهان</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            نغطي كافة أعمال إصلاح وتعديل البودي وطلاء الأفران الحرارية بأحدث الأجهزة وتجهيزات الأفران المعزولة لضمان نتيجة مطابقة للشركة المصنعة.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                activeTab === cat.id
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 scale-105'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-slate-950/80 rounded-3xl p-6 border border-slate-800 hover:border-amber-500/50 shadow-xl hover:shadow-2xl hover:shadow-amber-500/5 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Badge if present */}
              {service.badge && (
                <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-xs font-black px-3 py-1 rounded-full shadow">
                  {service.badge}
                </div>
              )}

              <div>
                {/* Header Icon & Title */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3.5 bg-slate-900 border border-slate-700/80 rounded-2xl text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors duration-300 shadow-inner">
                    {getIcon(service.iconName)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                      {service.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span>مدة العمل التقديرية: {service.estimatedTime}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">
                  {service.shortDesc}
                </p>

                {/* Bullet Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Action Buttons */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                <span className="text-xs text-amber-400 font-bold bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl">
                  فحص وتسعير مجاني
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedServiceDetails(service)}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-3 py-2.5 rounded-xl border border-slate-700 transition-colors"
                  >
                    تفاصيل
                  </button>
                  <button
                    onClick={() => onSelectServiceForQuote(service)}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black px-3.5 py-2.5 rounded-xl shadow transition-all hover:scale-105 active:scale-95"
                  >
                    طلب تسعير
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Detailed Service Modal if clicked */}
        {selectedServiceDetails && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full p-6 sm:p-8 text-right space-y-6 shadow-2xl relative animate-in fade-in zoom-in duration-200">
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-2xl font-black text-white">{selectedServiceDetails.title}</h3>
                  <p className="text-xs text-amber-400 mt-1">خدمة معتمدة بضمان مركز الإتقان</p>
                </div>
                <button
                  onClick={() => setSelectedServiceDetails(null)}
                  className="text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-slate-200 text-sm leading-relaxed">
                  {selectedServiceDetails.fullDesc}
                </p>

                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <h4 className="font-bold text-amber-400 text-sm">مميزات الخدمة المعيارية:</h4>
                  <ul className="space-y-2">
                    {selectedServiceDetails.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-800/50 p-3 rounded-xl">
                  <span>مدة الإنجاز: <strong className="text-white">{selectedServiceDetails.estimatedTime}</strong></span>
                  <span className="text-emerald-400 font-bold">فحص ومعاينة مجانية بالورشة</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => {
                    const service = selectedServiceDetails;
                    setSelectedServiceDetails(null);
                    onSelectServiceForQuote(service);
                  }}
                  className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3 rounded-xl text-center shadow"
                >
                  احصل على تسعير هذه الخدمة
                </button>
                <a
                  href={`${WORKSHOP_INFO.whatsappUrl}?text=${encodeURIComponent(`السلام عليكم، استفسار عن خدمة ${selectedServiceDetails.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-center flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>واتساب: {WORKSHOP_INFO.phone}</span>
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
