import React, { useState } from 'react';
import { Phone, MessageCircle, Wrench, Menu, X, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { WORKSHOP_INFO } from '../data/workshopData';

interface NavbarProps {
  onOpenQuoteModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const defaultWhatsappMessage = encodeURIComponent(
    'السلام عليكم، أرغب في حجز موعد لفحص وسمكرة السيارة.'
  );

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white shadow-xl border-b border-slate-800">
      {/* Top Info Bar */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-slate-950 text-xs sm:text-sm py-1.5 px-4 font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-right">
          <div className="flex items-center justify-center sm:justify-start gap-4 flex-wrap">
            <span className="flex items-center gap-1 font-bold">
              <ShieldCheck className="w-4 h-4 text-slate-950" />
              ضمان كتابي 5 سنوات على الدهان الحراري
            </span>
            <span className="hidden md:inline-block">|</span>
            <span className="hidden md:flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {WORKSHOP_INFO.workingHours}
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 font-semibold">
            <span>للتواصل والتعميد:</span>
            <a
              href={`tel:${WORKSHOP_INFO.phone}`}
              className="flex items-center gap-1 hover:underline font-bold dir-ltr bg-slate-950/10 px-2 py-0.5 rounded text-slate-950"
            >
              <Phone className="w-3.5 h-3.5" />
              0505557816
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="bg-gradient-to-br from-amber-500 to-amber-700 p-2.5 rounded-2xl shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
              <Wrench className="w-7 h-7 text-slate-950" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight text-white block">
                مركز <span className="text-amber-400">السمكرة والدهان</span>
              </span>
              <span className="text-xs text-slate-400 block font-light -mt-1">
                لسمكرة ودهان أفران السيارات
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-300">
            <a href="#services" className="hover:text-amber-400 transition-colors py-2">
              خدماتنا الشاملة
            </a>
            <a href="#gallery" className="hover:text-amber-400 transition-colors py-2">
              معرض قبل وبعد
            </a>
            <a href="#why-us" className="hover:text-amber-400 transition-colors py-2">
              لماذا نحن؟
            </a>
            <a href="#contact" className="hover:text-amber-400 transition-colors py-2">
              تواصل معنا
            </a>
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenQuoteModal}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 transition-all duration-200 active:scale-95"
            >
              طلب تسعير صدمة
            </button>
            <a
              href={`tel:${WORKSHOP_INFO.phone}`}
              className="bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 px-3.5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-1.5 transition-all duration-200"
            >
              <Phone className="w-4 h-4" />
              <span className="dir-ltr">0505557816</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenQuoteModal}
              className="sm:hidden bg-amber-500 text-slate-950 text-xs font-bold px-2.5 py-2 rounded-lg"
            >
              تسعيرة
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-300 hover:text-white p-2 rounded-xl bg-slate-800 border border-slate-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col gap-2 font-semibold text-slate-200">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-right flex items-center justify-between"
            >
              <span>خدماتنا الشاملة</span>
              <Wrench className="w-4 h-4 text-amber-400" />
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-right"
            >
              معرض الصور (قبل وبعد)
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-right"
            >
              لماذا تختار مركز الإتقان؟
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-right"
            >
              تواصل وموقع الورشة
            </a>
          </nav>

          <div className="pt-2 flex flex-col gap-2">
            <a
              href={`tel:${WORKSHOP_INFO.phone}`}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold p-3 rounded-xl text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              اتصال مباشر: 0505557816
            </a>
            <a
              href={`${WORKSHOP_INFO.whatsappUrl}?text=${defaultWhatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold p-3 rounded-xl text-center flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              محادثة واتساب: 0505557816
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
