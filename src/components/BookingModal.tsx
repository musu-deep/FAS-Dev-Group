/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { BookingForm } from "../types";
import { 
  X, 
  Sparkles, 
  CheckCircle, 
  Cpu, 
  Calendar, 
  Clock, 
  Phone, 
  Mail, 
  User, 
  ShieldAlert,
  Fingerprint,
  Activity
} from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedSector?: string;
}

export default function BookingModal({ isOpen, onClose, preselectedSector = "" }: BookingModalProps) {
  const [formData, setFormData] = useState<BookingForm>({
    name: "",
    email: "",
    phone: "",
    sector: "",
    message: "",
    consultationType: "strategic",
    timeSlot: "tomorrow-morning"
  });

  const [scanStep, setScanStep] = useState<"idle" | "scanning" | "success">("idle");
  const [scanProgress, setScanProgress] = useState(0);
  const [telemetryLog, setTelemetryLog] = useState("");

  useEffect(() => {
    if (preselectedSector) {
      setFormData(prev => ({ ...prev, sector: preselectedSector }));
    }
  }, [preselectedSector, isOpen]);

  // Handle quantum diagnostic scan simulation
  useEffect(() => {
    let interval: any;
    if (scanStep === "scanning") {
      setScanProgress(0);
      interval = setInterval(() => {
        setScanProgress(prev => {
          const next = prev + Math.floor(Math.random() * 15) + 5;
          if (next >= 100) {
            clearInterval(interval);
            setScanStep("success");
            return 100;
          }
          
          // Dynamic futuristic telemetry logs
          if (next < 25) setTelemetryLog("إطلاق الاتصال الكمي المبرمج... OK");
          else if (next < 50) setTelemetryLog("فحص البصمة الرقمية للطلب... SECURE");
          else if (next < 75) setTelemetryLog("تحديد أقرب مستشار مستقبلي متخصص... MATCHED");
          else setTelemetryLog("بناء خطة الاستشارة وجدولة الترددات... READY");

          return next;
        });
      }, 250);
    }
    return () => clearInterval(interval);
  }, [scanStep]);

  if (!isOpen) return null;

  const sectors = [
    "المقاولات والتطوير العقاري",
    "التجارة العامة والسيارات",
    "التكنولوجيا والإعلام",
    "الرعاية الصحية",
    "التدريب والتطوير",
    "السياحة والسفر",
    "النقل واللوجستيات",
    "الاستثمار الرياضي"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    setScanStep("scanning");
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      sector: "",
      message: "",
      consultationType: "strategic",
      timeSlot: "tomorrow-morning"
    });
    setScanStep("idle");
    setScanProgress(0);
    setTelemetryLog("");
    onClose();
  };

  return (
    <div 
      id="booking-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md transition-opacity duration-300"
    >
      <div 
        className="w-full max-w-2xl glass-panel-glow rounded-3xl overflow-hidden relative border border-cyan-500/20 shadow-[0_0_50px_rgba(6,182,212,0.15)] max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-250"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glowing top line */}
        <div className="h-[4px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_rgba(6,182,212,0.5)]" />

        {/* Modal Close */}
        <button 
          onClick={onClose}
          className="absolute top-5 left-5 p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-all duration-150 cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Dynamic States Layout */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1">
          {scanStep === "idle" && (
            <>
              {/* Heading */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 border border-cyan-500/20 rounded-full px-3.5 py-1 bg-cyan-950/20 mb-3 uppercase tracking-wider">
                  <Fingerprint className="w-3.5 h-3.5" />
                  بوابة تقييم الاستشراف الرقمي
                </div>
                <h3 className="text-2xl font-display font-black text-white tracking-wide">
                  احجز موعد استشارة تطويرية
                </h3>
                <p className="text-xs text-gray-400 font-sans mt-1.5 leading-relaxed">
                  احجز جلستك الآن مع نخبة من خبراء فاس التنموية وصغ رؤية أعمالك لعام 2026 وما يليه بمعايير جودة عالمية.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Name Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-300 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-cyan-400" /> الاسم الكامل
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="أدخل اسمك الكريم"
                      className="w-full bg-gray-900/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/50 text-right font-sans placeholder-gray-500"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-300 flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-cyan-400" /> البريد الإلكتروني
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="example@email.com"
                      className="w-full bg-gray-900/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/50 text-left font-sans placeholder-gray-600"
                      dir="ltr"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-300 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-cyan-400" /> رقم الهاتف
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+966 5XX XXX XXXX"
                      className="w-full bg-gray-900/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/50 text-left font-sans placeholder-gray-600"
                      dir="ltr"
                    />
                  </div>

                  {/* Sector select */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-300 flex items-center gap-1">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400" /> القطاع المستهدف
                    </label>
                    <select
                      name="sector"
                      value={formData.sector}
                      onChange={handleInputChange}
                      className="w-full bg-gray-900 border border-white/10 rounded-xl px-4 py-3 text-xs text-gray-300 focus:outline-none focus:border-cyan-500/50 text-right font-sans cursor-pointer"
                    >
                      <option value="">-- اختر القطاع --</option>
                      {sectors.map((s, idx) => (
                        <option key={idx} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Consultation Type */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-300 flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5 text-cyan-400" /> تصنيف الجلسة
                    </label>
                    <select
                      name="consultationType"
                      value={formData.consultationType}
                      onChange={handleInputChange}
                      className="w-full bg-gray-900 border border-white/10 rounded-xl px-4 py-3 text-xs text-gray-300 focus:outline-none focus:border-cyan-500/50 text-right font-sans cursor-pointer"
                    >
                      <option value="strategic">استراتيجية - تطوير وتكامل الأعمال</option>
                      <option value="investment">استثمارية - شراكات ونمو رأس المال</option>
                      <option value="technical">تقنية - البنية التحتية والذكاء الاصطناعي</option>
                      <option value="general">عامة - استكشافية وتعريفية بالمجموعة</option>
                    </select>
                  </div>

                  {/* Time slots */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-300 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" /> الموعد المفضل
                    </label>
                    <select
                      name="timeSlot"
                      value={formData.timeSlot}
                      onChange={handleInputChange}
                      className="w-full bg-gray-900 border border-white/10 rounded-xl px-4 py-3 text-xs text-gray-300 focus:outline-none focus:border-cyan-500/50 text-right font-sans cursor-pointer"
                    >
                      <option value="tomorrow-morning">غداً - الفترة الصباحية (9:00 ص - 12:00 م)</option>
                      <option value="tomorrow-afternoon">غداً - الفترة المسائية (2:00 م - 5:00 م)</option>
                      <option value="week-morning">خلال الأسبوع الحالي - صباحاً</option>
                      <option value="week-afternoon">خلال الأسبوع الحالي - مساءً</option>
                    </select>
                  </div>

                </div>

                {/* Consultation Details */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-300 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" /> تفاصيل إضافية / محاور النقاش
                  </label>
                  <textarea
                    rows={3}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="اكتب بإيجاز متطلباتك الاستثمارية أو التنموية لتأهيل طاقم العمل..."
                    className="w-full bg-gray-900/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/50 text-right font-sans placeholder-gray-500"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl font-display font-bold text-sm text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] cursor-pointer transition-all duration-200"
                  >
                    بدء التحليل الجدولي وبث الطلب الكمي
                  </button>
                  <p className="text-[10px] font-mono text-center text-gray-500 mt-2 tracking-wide uppercase">
                    SYS SECURE // AES-256 ENCRYPTED TELEMETRY
                  </p>
                </div>
              </form>
            </>
          )}

          {/* Scanning Diagnostics Animation */}
          {scanStep === "scanning" && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="relative p-6 rounded-full border border-cyan-500/30 bg-cyan-950/20 mb-6 text-cyan-400 animate-pulse">
                <Cpu className="w-16 h-16 animate-spin" style={{ animationDuration: '6s' }} />
                <span className="absolute inset-0 rounded-full bg-cyan-400/10 animate-ping" />
              </div>

              <h4 className="text-lg font-display font-bold text-white mb-2">
                جاري تفعيل الاتصال الكمي وبدء الفحص التشخيصي المبدئي...
              </h4>
              <p className="text-xs text-cyan-400 font-mono tracking-widest uppercase mb-6 h-4">
                {telemetryLog}
              </p>

              {/* Progress Slider */}
              <div className="w-full max-w-sm bg-cyan-950/40 h-2 rounded-full overflow-hidden relative border border-cyan-500/20 mb-4">
                <div 
                  className="bg-cyan-400 h-full rounded-full transition-all duration-200 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>

              <span className="text-2xl font-mono font-black text-cyan-400">{scanProgress}%</span>
            </div>
          )}

          {/* Success Hologram Screen */}
          {scanStep === "success" && (
            <div className="flex flex-col items-center justify-center py-8 text-center animate-in zoom-in-95 duration-300">
              <div className="p-4 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 mb-6 animate-bounce">
                <CheckCircle className="w-16 h-16" />
              </div>

              <div className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 border border-emerald-500/20 rounded bg-emerald-950/20 px-2 py-0.5 mb-3">
                TRANSMISSION // SECURE_SUCCESS_200
              </div>

              <h4 className="text-2xl font-display font-black text-white mb-2">
                تم بث الطلب بنجاح!
              </h4>
              <p className="text-xs text-gray-300 font-sans max-w-md mx-auto leading-relaxed mb-6">
                نشكرك أستاذ **{formData.name}**. تم حجز استشارتك الاستراتيجية بنجاح بنظام الجدولة الفورية لمجموعة فاس لعام 2026. لقد قمنا بإرسال مفتاح البث الآمن وتفاصيل اللقاء الافتراضي إلى بريدك الإلكتروني.
              </p>

              {/* Secure Booking Summary Credentials Card */}
              <div className="w-full max-w-md p-5 rounded-2xl border border-white/5 bg-gray-950/60 font-mono text-right text-xs space-y-3 mb-8">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-cyan-400">SESSION-Q9-FAS88</span>
                  <span className="text-gray-400 font-sans font-semibold">رقم الجلسة المرجعي:</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white font-sans font-semibold">{formData.sector || "استكشاف عام"}</span>
                  <span className="text-gray-400 font-sans">القطاع المستهدف:</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white font-sans font-semibold">
                    {formData.timeSlot === "tomorrow-morning" ? "غداً - الفترة الصباحية" : "غداً - الفترة المسائية"}
                  </span>
                  <span className="text-gray-400 font-sans">توقيت الجلسة الافتراضية:</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white font-sans font-semibold" dir="ltr">{formData.phone}</span>
                  <span className="text-gray-400 font-sans">هاتف الاتصال:</span>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={handleReset}
                className="px-8 py-3.5 rounded-xl font-display font-bold text-xs text-black bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.3)] cursor-pointer transition-all duration-150"
              >
                إنهاء وإغلاق البوابة
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
