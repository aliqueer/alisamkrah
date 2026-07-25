import React, { useState } from 'react';
import { Phone, MessageCircle, X, Sparkles, ShieldCheck } from 'lucide-react';
import { WORKSHOP_INFO } from '../data/workshopData';

export const FloatingContactButtons: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const defaultWhatsappMessage = encodeURIComponent(
    'السلام عليكم ورحمة الله وبركاته، أود الاستفسار عن خدمات سمكرة ودهان السيارات وتسعير حوادث.'
  );

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-3 items-start pointer-events-none sm:bottom-6 sm:left-6">
      {/* Banner Tooltip above buttons */}
      {showTooltip && (
        <div className="pointer-events-auto bg-slate-900/95 backdrop-blur-md text-white text-xs sm:text-sm px-3.5 py-2 rounded-2xl shadow-2xl border border-slate-700/60 flex items-center gap-2 max-w-[260px] sm:max-w-xs animate-bounce transition-all duration-300">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <div className="leading-tight flex-1">
            <p className="font-bold text-amber-400">نحن بانتظارك!</p>
            <p className="text-slate-300 text-[11px] sm:text-xs">
              تسعير صدمات وواتساب مباشر: <span className="font-mono text-emerald-400 dir-ltr inline-block font-semibold">0505557816</span>
            </p>
          </div>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-white p-1 rounded-full transition-colors"
            title="إغلاق"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="flex flex-col gap-3 pointer-events-auto items-start">
        {/* Call Button (زر الاتصال العائم) */}
        <a
          href={`tel:${WORKSHOP_INFO.phone}`}
          className="group relative flex items-center justify-center bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-600 text-white p-3.5 sm:p-4 rounded-full shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105 active:scale-95 border border-blue-400/30"
          aria-label="اتصل بنا على الرقم 0505557816"
        >
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-sky-500"></span>
          </span>
          
          <Phone className="w-6 h-6 sm:w-7 sm:h-7 animate-pulse" />

          {/* Expanded Label on Desktop Hover */}
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-bold text-sm sm:text-base mr-0 group-hover:mr-2 text-white">
            اتصال: {WORKSHOP_INFO.phone}
          </span>
        </a>

        {/* WhatsApp Button (زر الواتساب العائم) */}
        <a
          href={`${WORKSHOP_INFO.whatsappUrl}?text=${defaultWhatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center bg-gradient-to-r from-emerald-500 via-green-600 to-emerald-600 hover:from-emerald-400 hover:to-green-500 text-white p-3.5 sm:p-4 rounded-full shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 transform hover:scale-105 active:scale-95 border border-emerald-300/30"
          aria-label="تواصل معنا عبر الواتساب 0505557816"
        >
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400"></span>
          </span>

          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />

          {/* Expanded Label on Desktop Hover */}
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-bold text-sm sm:text-base mr-0 group-hover:mr-2 text-white">
            واتساب مباشر
          </span>
        </a>
      </div>
    </div>
  );
};
