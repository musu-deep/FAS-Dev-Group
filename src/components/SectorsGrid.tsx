/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sector } from "../types";
import { 
  Building2, 
  CarFront, 
  Cpu, 
  HeartPulse, 
  GraduationCap, 
  Compass, 
  Truck, 
  Trophy,
  ArrowLeft,
  ChevronLeft,
  ShieldCheck,
  Zap,
  Sparkles
} from "lucide-react";

// Helper to resolve icon from name dynamically
const IconResolver = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case "Building2": return <Building2 className={className} />;
    case "CarFront": return <CarFront className={className} />;
    case "Cpu": return <Cpu className={className} />;
    case "HeartPulse": return <HeartPulse className={className} />;
    case "GraduationCap": return <GraduationCap className={className} />;
    case "Compass": return <Compass className={className} />;
    case "Truck": return <Truck className={className} />;
    case "Trophy": return <Trophy className={className} />;
    default: return <Sparkles className={className} />;
  }
};

interface SectorsGridProps {
  onBookConsultation: (sectorName: string) => void;
}

export default function SectorsGrid({ onBookConsultation }: SectorsGridProps) {
  const [selectedSector, setSelectedSector] = useState<Sector | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const sectors: Sector[] = [
    {
      id: "realestate",
      title: "المقاولات والتطوير العقاري",
      englishTitle: "CONSTRUCTION & REAL ESTATE",
      iconName: "Building2",
      description: "نقدم خدمات متكاملة في مجال البناء والتشييد والتطوير العقاري، مع الالتزام بأعلى معايير الجودة والسلامة لتشييد مدن المستقبل.",
      subcategories: ["تشييد المباني الحديثة", "التطوير العقاري المستدام", "إدارة المشاريع الذكية"],
      metrics: [
        { label: "مشاريع منجزة", value: "32+" },
        { label: "مساحات تم تطويرها", value: "2M+ م²" },
        { label: "معدل الرضا", value: "98%" }
      ],
      color: "cyan"
    },
    {
      id: "trade",
      title: "التجارة العامة والسيارات",
      englishTitle: "GENERAL TRADE & AUTOMOTIVE",
      iconName: "CarFront",
      description: "نوفر حلولاً متكاملة في مجال التجارة العامة واستيراد وتوريد السيارات بمختلف أنواعها وفئاتها وماركاتها العالمية.",
      subcategories: ["استيراد وتصدير السيارات", "حلول التجارة العامة الدولية", "قطع الغيار واللوجستيات الفنية"],
      metrics: [
        { label: "سيارات مستوردة", value: "1200+" },
        { label: "الشركاء الدوليين", value: "14+" },
        { label: "مستودعات رئيسية", value: "4" }
      ],
      color: "indigo"
    },
    {
      id: "tech",
      title: "التكنولوجيا والإعلام",
      englishTitle: "TECH & DIGITAL MEDIA",
      iconName: "Cpu",
      description: "نبتكر حلولاً رقمية ذكية ونقدم خدمات إعلامية متكاملة تواكب الثورة الصناعية الرابعة وتسخر الذكاء الاصطناعي لخدمة الأعمال.",
      subcategories: ["الحلول الرقمية والـ AI", "الإعلام والتسويق الرقمي", "تطوير البرمجيات المخصصة"],
      metrics: [
        { label: "برمجيات مطورة", value: "45+" },
        { label: "أنظمة AI مفعلة", value: "18" },
        { label: "نسبة الأمان الرقمي", value: "100%" }
      ],
      color: "emerald"
    },
    {
      id: "healthcare",
      title: "الرعاية الصحية",
      englishTitle: "ADVANCED HEALTHCARE",
      iconName: "HeartPulse",
      description: "نستثمر في قطاع الرعاية الصحية لتجهيز مرافق طبية عصرية وتقديم خدمات علاجية متميزة تدعم جودة الحياة والصحة العامة.",
      subcategories: ["المرافق الطبية الحديثة", "الأجهزة والمعدات الطبية", "الخدمات العلاجية والرعاية"],
      metrics: [
        { label: "عيادات ومراكز مدعومة", value: "12" },
        { label: "أجهزة طبية موردة", value: "340+" },
        { label: "طاقم طبي استشاري", value: "80+" }
      ],
      color: "rose"
    },
    {
      id: "training",
      title: "التدريب والتطوير",
      englishTitle: "HUMAN CAPITAL DEVELOPMENT",
      iconName: "GraduationCap",
      description: "نقدم برامج تدريبية متخصصة تهدف لتطوير الكوادر البشرية، صقل المواهب القيادية، ورفع كفاءة الأداء المؤسسي للمؤسسات والشركات.",
      subcategories: ["التدريب المهني الاحترافي", "تطوير القيادات التنفيذية", "الاستشارات المؤسسية والـ HR"],
      metrics: [
        { label: "خريجو البرامج", value: "5000+" },
        { label: "ساعات تدريبية", value: "40K+" },
        { label: "جهات متعاقدة", value: "65+" }
      ],
      color: "amber"
    },
    {
      id: "tourism",
      title: "السياحة والسفر",
      englishTitle: "EXPLORATION & TOURISM",
      iconName: "Compass",
      description: "نوفر خدمات سياحية متفردة وباقات سفر شاملة وحلول ترفيهية متكاملة تلبي تطلعات عملائنا وترسم تجارب لا تنسى.",
      subcategories: ["الرحلات السياحية الفاخرة", "حجوزات الفنادق والمنتجعات", "تنظيم المؤتمرات والفعاليات الكبرى"],
      metrics: [
        { label: "وجهات سياحية", value: "35+" },
        { label: "عملاء سعداء", value: "12K+" },
        { label: "مؤتمرات دولية", value: "24" }
      ],
      color: "sky"
    },
    {
      id: "logistics",
      title: "النقل واللوجستيات",
      englishTitle: "LOGISTICS & SUPPLY CHAINS",
      iconName: "Truck",
      description: "نقدم حلولاً لوجستية شاملة، خدمات شحن موثوقة، وشبكات نقل مرنة مغطاة بأحدث تقنيات التتبع الذكي.",
      subcategories: ["النقل البري والبري السريع", "الشحن الجوي والبحري الدولي", "إدارة التخزين والتوزيع الذكي"],
      metrics: [
        { label: "أسطول نقل حديث", value: "150+" },
        { label: "مستودعات لوجستية", value: "6" },
        { label: "سرعة التسليم", value: "99.4%" }
      ],
      color: "violet"
    },
    {
      id: "sports",
      title: "الاستثمار الرياضي",
      englishTitle: "SPORTS INVESTMENTS",
      iconName: "Trophy",
      description: "نقود الاستثمار والنهضة الرياضية عبر تطوير الملاعب وتشييد البنية التحتية الرياضية وبناء أكاديميات عالمية لتنشئة أبطال الغد.",
      subcategories: ["تطوير الملاعب الرياضية", "الأكاديميات والنوادي الرياضية", "إدارة وتأمين الفعاليات الرياضية"],
      metrics: [
        { label: "ملاعب وصالات مطورة", value: "18" },
        { label: "مواهب منضمة", value: "850+" },
        { label: "بطولات منظمة", value: "9" }
      ],
      color: "fuchsia"
    }
  ];

  // Helper mapping tailwind shadow/borders based on custom color
  const getColorClasses = (color: string) => {
    switch (color) {
      case "cyan": return "border-cyan-500/20 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.05)] hover:shadow-[0_0_25px_rgba(6,182,212,0.25)] text-cyan-400 bg-cyan-950/10";
      case "indigo": return "border-indigo-500/20 hover:border-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.05)] hover:shadow-[0_0_25px_rgba(99,102,241,0.25)] text-indigo-400 bg-indigo-950/10";
      case "emerald": return "border-emerald-500/20 hover:border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.05)] hover:shadow-[0_0_25px_rgba(16,185,129,0.25)] text-emerald-400 bg-emerald-950/10";
      case "rose": return "border-rose-500/20 hover:border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.05)] hover:shadow-[0_0_25px_rgba(244,63,94,0.25)] text-rose-400 bg-rose-950/10";
      case "amber": return "border-amber-500/20 hover:border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.05)] hover:shadow-[0_0_25px_rgba(245,158,11,0.25)] text-amber-400 bg-amber-950/10";
      case "sky": return "border-sky-500/20 hover:border-sky-400 shadow-[0_0_15px_rgba(14,165,233,0.05)] hover:shadow-[0_0_25px_rgba(14,165,233,0.25)] text-sky-400 bg-sky-950/10";
      case "violet": return "border-violet-500/20 hover:border-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.05)] hover:shadow-[0_0_25px_rgba(139,92,246,0.25)] text-violet-400 bg-violet-950/10";
      case "fuchsia": return "border-fuchsia-500/20 hover:border-fuchsia-400 shadow-[0_0_15px_rgba(217,70,239,0.05)] hover:shadow-[0_0_25px_rgba(217,70,239,0.25)] text-fuchsia-400 bg-fuchsia-950/10";
      default: return "border-cyan-500/20 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.05)] hover:shadow-[0_0_25px_rgba(6,182,212,0.25)] text-cyan-400 bg-cyan-950/10";
    }
  };

  const getGlowBgColor = (color: string) => {
    switch (color) {
      case "cyan": return "from-cyan-500/10 to-transparent";
      case "indigo": return "from-indigo-500/10 to-transparent";
      case "emerald": return "from-emerald-500/10 to-transparent";
      case "rose": return "from-rose-500/10 to-transparent";
      case "amber": return "from-amber-500/10 to-transparent";
      case "sky": return "from-sky-500/10 to-transparent";
      case "violet": return "from-violet-500/10 to-transparent";
      case "fuchsia": return "from-fuchsia-500/10 to-transparent";
      default: return "from-cyan-500/10 to-transparent";
    }
  };

  const getOverlayRingColor = (color: string) => {
    switch (color) {
      case "cyan": return "ring-cyan-500/30 bg-cyan-950/20 text-cyan-400";
      case "indigo": return "ring-indigo-500/30 bg-indigo-950/20 text-indigo-400";
      case "emerald": return "ring-emerald-500/30 bg-emerald-950/20 text-emerald-400";
      case "rose": return "ring-rose-500/30 bg-rose-950/20 text-rose-400";
      case "amber": return "ring-amber-500/30 bg-amber-950/20 text-amber-400";
      case "sky": return "ring-sky-500/30 bg-sky-950/20 text-sky-400";
      case "violet": return "ring-violet-500/30 bg-violet-950/20 text-violet-400";
      case "fuchsia": return "ring-fuchsia-500/30 bg-fuchsia-950/20 text-fuchsia-400";
      default: return "ring-cyan-500/30 bg-cyan-950/20 text-cyan-400";
    }
  };

  return (
    <div id="sectors-section-wrapper" className="relative w-full">
      {/* Interactive Detail Panel Popup Modal */}
      {selectedSector && (
        <div 
          id="sector-hologram-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300"
          onClick={() => setSelectedSector(null)}
        >
          <div 
            className="w-full max-w-3xl glass-panel-glow rounded-3xl overflow-hidden relative border border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.15)] animate-in fade-in zoom-in-95 duration-250"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Holographic Header Deco Line */}
            <div className={`h-[4px] w-full bg-gradient-to-r from-transparent via-${selectedSector.color}-500 to-transparent`} />
            
            <div className="p-6 md:p-8">
              {/* Header Info */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-2xl ring-2 ${getOverlayRingColor(selectedSector.color)}`}>
                    <IconResolver name={selectedSector.iconName} className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-white tracking-wide">
                      {selectedSector.title}
                    </h3>
                    <p className="text-xs font-mono text-gray-500 tracking-wider mt-1">
                      {selectedSector.englishTitle}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedSector(null)}
                  className="px-4 py-2 text-xs font-mono text-cyan-400/80 hover:text-cyan-400 border border-cyan-500/20 hover:border-cyan-500/60 rounded-xl bg-cyan-950/20 flex items-center gap-2 self-start md:self-center cursor-pointer transition-all duration-200"
                >
                  <ArrowLeft className="w-4 h-4 ml-1" />
                  إغلاق الهولوغرام [ESC]
                </button>
              </div>

              {/* Description & Subcategories Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="text-sm font-display font-semibold text-cyan-400 mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    الرؤية التشغيلية للقطاع
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {selectedSector.description}
                  </p>

                  <div className="mt-6 p-4 rounded-xl bg-cyan-950/10 border border-cyan-500/10">
                    <h5 className="text-xs font-mono text-cyan-400 mb-1 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      معيار الجودة المستقبلية
                    </h5>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      نطبق أدق معايير الكفاءة والاستشراف الذكي لضمان استدامة المشاريع وتفوقها في عام 2026 وما يليه.
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-display font-semibold text-cyan-400 mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    الخدمات والحلول المتاحة
                  </h4>
                  <ul className="space-y-3">
                    {selectedSector.subcategories.map((sub, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-gray-900/50 border border-white/5 hover:border-cyan-500/20 transition-all">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-glow" />
                        <span className="text-sm text-gray-200 font-medium">{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Telemetry Metrics */}
              <div className="grid grid-cols-3 gap-3 p-4 md:p-6 rounded-2xl bg-gray-950/50 border border-white/5 mb-8">
                {selectedSector.metrics.map((metric, idx) => (
                  <div key={idx} className="text-center">
                    <p className="text-2xl md:text-3.5xl font-mono font-black text-white tracking-tight">
                      {metric.value}
                    </p>
                    <p className="text-[11px] md:text-xs text-gray-400 font-sans mt-1">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3">
                <button
                  onClick={() => {
                    onBookConsultation(selectedSector.title);
                    setSelectedSector(null);
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl font-display font-bold text-sm text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] cursor-pointer transition-all duration-200"
                >
                  احجز استشارة فورية في {selectedSector.title}
                </button>
                <button
                  onClick={() => setSelectedSector(null)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl font-display font-semibold text-sm text-gray-300 hover:text-white border border-white/10 hover:bg-white/5 cursor-pointer transition-all duration-200"
                >
                  العودة للقطاعات
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Sector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sectors.map((sector) => {
          const isHovered = hoveredId === sector.id;
          return (
            <div
              key={sector.id}
              id={`sector-card-${sector.id}`}
              className={`relative rounded-3xl p-6 border transition-all duration-300 group cursor-pointer overflow-hidden ${
                isHovered 
                  ? "translate-y-[-6px] bg-gray-900/80 " + getColorClasses(sector.color)
                  : "bg-gray-900/30 border-white/5 hover:bg-gray-900/60"
              }`}
              onMouseEnter={() => setHoveredId(sector.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedSector(sector)}
            >
              {/* Backglow element on hover */}
              <div 
                className={`absolute inset-0 bg-gradient-to-b ${getGlowBgColor(sector.color)} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} 
              />

              {/* Corner Sci-Fi Accents */}
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-cyan-500/30 group-hover:border-cyan-400 transition-colors pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-cyan-500/30 group-hover:border-cyan-400 transition-colors pointer-events-none" />

              {/* Sector Icon with Neon Circle */}
              <div className="relative mb-5 flex items-center justify-between">
                <div className={`p-3.5 rounded-2xl ring-1 transition-all duration-300 ${
                  isHovered 
                    ? getOverlayRingColor(sector.color) + " scale-110 shadow-lg shadow-cyan-500/10" 
                    : "ring-white/10 bg-gray-900/50 text-gray-400"
                }`}>
                  <IconResolver name={sector.iconName} className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono text-cyan-500/40 tracking-widest uppercase">
                  FAS // {sector.id.slice(0, 4)}
                </span>
              </div>

              {/* Text Titles */}
              <h3 className="text-lg font-display font-bold text-white group-hover:text-cyan-400 transition-colors mb-1.5">
                {sector.title}
              </h3>
              <p className="text-[10px] font-mono text-gray-500 tracking-wider mb-4">
                {sector.englishTitle}
              </p>

              {/* Short Cut Description */}
              <p className="text-xs text-gray-400 leading-relaxed mb-6 line-clamp-3">
                {sector.description}
              </p>

              {/* Key Metric Snapshot */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                <div className="text-right">
                  <span className="text-xs text-gray-500 block">مشروع منجز</span>
                  <span className="text-sm font-mono font-bold text-white">{sector.metrics[0].value}</span>
                </div>
                
                {/* Micro holographic arrow */}
                <div className="text-cyan-400/60 group-hover:text-cyan-400 flex items-center gap-1 text-xs font-mono tracking-wider">
                  <span>اكتشف</span>
                  <ChevronLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
