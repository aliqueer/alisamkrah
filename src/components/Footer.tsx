import React from 'react';
import { Wrench, Phone, MessageCircle, MapPin, Clock, ShieldCheck, ExternalLink, Instagram, Facebook } from 'lucide-react';
import { WORKSHOP_INFO } from '../data/workshopData';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-24 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-right">
          
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-amber-500 to-amber-700 p-2 rounded-xl text-slate-950">
                <Wrench className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white">
                مركز <span className="text-amber-400">السمكرة والدهان</span>
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed font-normal">
              المركز المتخصص الأول في أعمال سمكرة وتعديل الصدمات بدون دهان (PDR) وطلاء أفران السيارات بمطابقة ألوان الكمبيوتر 100% مع ضمان 5 سنوات كتابي.
            </p>

            <div className="flex items-center gap-2 pt-2 text-amber-400 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>معتمدون لتقديرات التأمين ونجم</span>
            </div>
          </div>

          {/* Col 2: Services Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm border-b border-slate-800 pb-2">خدماتنا الرئيسية</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-amber-400 transition">تعديل الصدمات بدون دهان (PDR)</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition">دهان كامل أفران حرارية إيطالية</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition">سمكرة الشاصيه وسحب البودي بالليزر</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition">رش جزئي وتلاقيد خدوش بالأفران</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition">إصلاح ورش الجنوط والصدامات</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition">تقديرات الحوادث وسحب السطحات</a></li>
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm border-b border-slate-800 pb-2">معلومات التواصل المباشر</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>الاتصال المباشر: <strong className="text-white font-mono dir-ltr inline-block">0505557816</strong></span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>واتساب الورشة: <strong className="text-white font-mono dir-ltr inline-block">0505557816</strong></span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <a
                  href={WORKSHOP_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition underline decoration-amber-500/40"
                >
                  {WORKSHOP_INFO.address}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{WORKSHOP_INFO.workingHours}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Location Map Preview */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm border-b border-slate-800 pb-2">موقع الورشة على الخريطة</h4>
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl space-y-2">
              <div className="h-28 bg-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=400&q=80"
                  alt="موقع الورشة الخريطة"
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
                  <a
                    href={WORKSHOP_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>افتح بالخرائط</span>
                  </a>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 text-center">
                متاح خدمة السطحة لسحب السيارة المتضررة من أي مكان.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-slate-900 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 text-center sm:text-right">
          <p>© {new Date().getFullYear()} {WORKSHOP_INFO.name}. جميع الحقوق محفوظة.</p>
          <p className="text-slate-400 font-bold">
            للتواصل والحجز السريع: <span className="text-amber-400 font-mono dir-ltr inline-block">0505557816</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
