import React, { useState } from 'react';
import { X, Send, Phone, MessageCircle, ShieldCheck, Car, Wrench } from 'lucide-react';
import { CAR_BRANDS, SERVICES_LIST, WORKSHOP_INFO } from '../data/workshopData';
import { ServiceItem } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: ServiceItem | null;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose, initialService }) => {
  const [carBrand, setCarBrand] = useState('تويوتا');
  const [carModelYear, setCarModelYear] = useState('كامري 2022');
  const [selectedServiceId, setSelectedServiceId] = useState(initialService?.id || SERVICES_LIST[0].id);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSendWhatsapp = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedServiceObj = SERVICES_LIST.find(s => s.id === selectedServiceId) || SERVICES_LIST[0];

    const messageText = `السلام عليكم ورحمة الله وبركاته،
طلب تسعير صدمة / خدمة سمكرة ودهان:
- اسم العميل: ${customerName || 'عميل محتمل'}
- رقم الجوال: ${phone || '---'}
- ماركة ونوع السيارة: ${carBrand} - ${carModelYear}
- الخدمة المطلوبة: ${selectedServiceObj.title}
- ملاحظات وتفاصيل الضرر: ${notes || 'لا يوجد ملاحظات إضافية'}

أرجو التواصل معي وتزويدي بتقدير التكلفة والموعد المتاح.`;

    const url = `${WORKSHOP_INFO.whatsappUrl}?text=${encodeURIComponent(messageText)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full p-6 sm:p-8 text-right shadow-2xl relative my-8 animate-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4 mb-6">
          <div>
            <h3 className="text-2xl font-black text-white flex items-center gap-2">
              <Wrench className="w-6 h-6 text-amber-400" />
              <span>طلب تسعير صدمة / حجز موعد</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">تواصل مباشر مع الأخصائي - الرقم 0505557816</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSendWhatsapp} className="space-y-4">
          
          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1">اسمك الكريم:</label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="مثال: أبو فهد"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-amber-500 font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1">رقم الجوال للتواصل:</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="05xxxxxxxx"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-amber-500 font-semibold dir-ltr text-right"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-200 mb-1">ماركة السيارة:</label>
              <select
                value={carBrand}
                onChange={(e) => setCarBrand(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-amber-500 font-semibold"
              >
                {CAR_BRANDS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-200 mb-1">الموديل والسنة:</label>
              <input
                type="text"
                value={carModelYear}
                onChange={(e) => setCarModelYear(e.target.value)}
                placeholder="مثال: كامري 2023"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-amber-500 font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1">الخدمة المطلوبة:</label>
            <select
              value={selectedServiceId}
              onChange={(e) => setSelectedServiceId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-amber-500 font-semibold"
            >
              {SERVICES_LIST.map((s) => (
                <option key={s.id} value={s.id}>{s.title}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-200 mb-1">تفاصيل وموقع الضرر بالسيارة:</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="مثال: حكة بالرفرف الأيسر وصدمة بسيطة بالصدام الأمامي..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-amber-500 font-semibold"
            />
          </div>

          <div className="pt-2 space-y-2">
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>إرسال الطلب فوراً للواتساب (0505557816)</span>
            </button>

            <a
              href={`tel:${WORKSHOP_INFO.phone}`}
              className="w-full bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 text-xs"
            >
              <Phone className="w-4 h-4" />
              <span>أو اتصال مباشر الآن: 0505557816</span>
            </a>
          </div>

        </form>

      </div>
    </div>
  );
};
