/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Building2, 
  Cpu, 
  HeartPulse, 
  GraduationCap, 
  Compass, 
  Truck, 
  Trophy, 
  ChevronDown, 
  Play, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronUp, 
  Sparkles, 
  Send,
  Linkedin,
  Twitter,
  Instagram,
  CheckCircle,
  ExternalLink,
  Flame,
  Globe,
  Bot,
  X,
  RefreshCw
} from "lucide-react";

// Import our custom futuristic subcomponents
import FuturisticBackground from "./components/FuturisticBackground";
import SectorsGrid from "./components/SectorsGrid";
import ValuesNodes from "./components/ValuesNodes";
import AIAdvisor from "./components/AIAdvisor";
import BookingModal from "./components/BookingModal";
import VisionTimeline from "./components/VisionTimeline";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedSectorForBooking, setSelectedSectorForBooking] = useState("");
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  
  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactLoading, setContactLoading] = useState(false);

  // Scroll to top helper
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) setShowScrollTop(true);
      else setShowScrollTop(false);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenBooking = (sectorName: string = "") => {
    setSelectedSectorForBooking(sectorName);
    setIsBookingOpen(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    
    setContactLoading(true);
    // Simulate terminal transmission
    setTimeout(() => {
      setContactLoading(false);
      setContactSuccess(true);
      // Reset form
      setContactForm({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <div className="relative min-h-screen font-sans bg-[#030712] text-gray-100 overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      
      {/* 1. Cinematic Ambient Ultra-Vision Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <FuturisticBackground />
        
        {/* Cinematic Backdrop Overlay Mesh using generated image */}
        <div 
          className="absolute top-0 left-0 w-full h-[105vh] bg-cover bg-center mix-blend-screen opacity-[0.25] pointer-events-none"
          style={{
            backgroundImage: "url('/src/assets/images/cinematic_hero_bg_1783284491758.jpg')"
          }}
        />
        
        {/* Radiant glow highlights */}
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none animate-pulse-glow" />
        <div className="absolute top-[50%] right-[10%] w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[140px] pointer-events-none" />
      </div>

      {/* 2. Glassmorphic Sticky Header / Navigation */}
      <header className="sticky top-0 z-30 w-full glass-panel border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          
          {/* Logo Brand / Telemetry */}
          <a href="#hero" className="flex items-center gap-3 group select-none">
            <div className="relative p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:border-cyan-400 transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)]">
              <span className="text-xl font-mono font-black tracking-widest text-gradient-cyan">FAS</span>
              {/* Spinning corner ring */}
              <span className="absolute -inset-1 rounded-2xl border border-cyan-500/20 border-dashed animate-spin group-hover:border-cyan-400/40" style={{ animationDuration: '15s' }} />
            </div>
            <div className="text-right">
              <span className="text-sm font-display font-black text-white group-hover:text-cyan-400 transition-colors tracking-wide block leading-none">
                فاس التنموية
              </span>
              <span className="text-[9px] font-mono text-gray-500 tracking-widest uppercase block mt-1">
                FAS DEVELOPMENT
              </span>
            </div>
          </a>

          {/* Symmetrical Desktop Menu links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-display font-bold">
            <a href="#hero" className="text-cyan-400 hover:text-white transition-colors relative py-1.5 group">
              الرئيسية
              <span className="absolute bottom-0 right-0 left-0 h-[2px] bg-cyan-400 scale-x-100 transition-transform origin-right" />
            </a>
            <a href="#about" className="text-gray-300 hover:text-cyan-400 transition-colors relative py-1.5 group">
              من نحن
              <span className="absolute bottom-0 right-0 left-0 h-[2px] bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-right duration-250" />
            </a>
            <a href="#sectors" className="text-gray-300 hover:text-cyan-400 transition-colors relative py-1.5 group">
              خدماتنا القطاعية
              <span className="absolute bottom-0 right-0 left-0 h-[2px] bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-right duration-250" />
            </a>
            <a href="#vision" className="text-gray-300 hover:text-cyan-400 transition-colors relative py-1.5 group">
              رؤية 2026
              <span className="absolute bottom-0 right-0 left-0 h-[2px] bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-right duration-250" />
            </a>
            <a href="#contact" className="text-gray-300 hover:text-cyan-400 transition-colors relative py-1.5 group">
              تواصل معنا
              <span className="absolute bottom-0 right-0 left-0 h-[2px] bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-right duration-250" />
            </a>
          </nav>

          {/* Header Action / Consultation Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleOpenBooking("")}
              className="px-5 py-2.5 rounded-xl font-display font-bold text-xs text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] cursor-pointer transition-all duration-200"
            >
              احجز استشارة مجانية
            </button>
            <span className="text-[10px] font-mono text-cyan-400/30 tracking-widest uppercase hidden sm:inline-block border border-white/5 px-2.5 py-1.5 rounded-lg bg-gray-900/40">
              2026_CORE
            </span>
          </div>

        </div>
      </header>

      {/* 3. Cinematic Hero Section with Ultra-Vision aesthetics */}
      <section id="hero" className="relative min-h-[95vh] flex items-center justify-center pt-8 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left: Multi-layered glowing typographic interface */}
          <div className="lg:col-span-7 space-y-6 text-right order-2 lg:order-1">
            
            {/* Upper Telemetry Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-950/20 text-cyan-400 text-xs font-mono select-none animate-pulse">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>شريكك الاستراتيجي في بناء المستقبل</span>
              <span className="text-gray-500">//</span>
              <span className="text-gray-300">رؤية 2026</span>
            </div>

            {/* Majestic Title */}
            <h1 className="text-4xl sm:text-5.5xl lg:text-6.5xl font-display font-black text-white tracking-tight leading-tight md:leading-none">
              مجموعة فاس التنموية <br />
              <span className="text-gradient-cyan">نصيغ ملامح الغد</span> بمعايير عالمية
            </h1>

            {/* Dynamic Intro Description */}
            <p className="text-sm md:text-base text-gray-300 font-sans leading-relaxed max-w-2xl">
              خبراء ريادة الأعمال والاستشارات التطويرية العميقة، وقطاع التكنولوجيا، والذكاء الاصطناعي، والمقاولات، والرعاية الصحية، والاستثمار الرياضي الاحترافي. نبني الغد بشغف مستمر وثقة راسخة.
            </p>

            {/* Call to Actions / Cinematic Player */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              
              <button
                onClick={() => handleOpenBooking("")}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-display font-bold text-sm text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_35px_rgba(34,211,238,0.6)] cursor-pointer transition-all duration-200 flex items-center justify-center gap-2"
              >
                استكشف خدماتنا الاستثمارية
              </button>

              <button
                onClick={() => setIsVideoOpen(true)}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl font-display font-bold text-sm text-gray-300 hover:text-white border border-white/10 hover:border-cyan-500/40 hover:bg-cyan-950/10 cursor-pointer transition-all duration-200 flex items-center justify-center gap-2.5"
              >
                <div className="w-7 h-7 rounded-full bg-cyan-400/20 text-cyan-400 flex items-center justify-center animate-pulse">
                  <Play className="w-3.5 h-3.5 fill-cyan-400" />
                </div>
                شاهد الفيديو التعريفي
              </button>

            </div>

            {/* Quick Micro-Data Indicators */}
            <div className="pt-8 border-t border-white/5 flex flex-wrap gap-8 items-center justify-start text-right">
              <div className="space-y-1">
                <span className="text-3xl font-mono font-black text-white tracking-tight block">+50</span>
                <span className="text-xs text-gray-400 font-sans block">مشروع تنموي منجز</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10 hidden sm:block" />
              <div className="space-y-1">
                <span className="text-3xl font-mono font-black text-white tracking-tight block">8</span>
                <span className="text-xs text-gray-400 font-sans block">قطاعات تكاملية</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10 hidden sm:block" />
              <div className="space-y-1">
                <span className="text-3xl font-mono font-black text-white tracking-tight block">+15</span>
                <span className="text-xs text-gray-400 font-sans block">عام من التميز والخبرة</span>
              </div>
            </div>

          </div>

          {/* Hero Right: Holographic Tech Sphere & Visual Telemetry */}
          <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2 relative">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              
              {/* Outer Glowing Pulsing Circle */}
              <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-[30px] animate-pulse-glow" />

              {/* Multiple nested rotating tech rings simulating a holographic sphere */}
              <div className="absolute inset-0 rounded-full border border-cyan-400/20 border-dashed animate-spin" style={{ animationDuration: '30s' }} />
              <div className="absolute inset-4 rounded-full border border-indigo-400/15 animate-reverse-spin" style={{ animationDuration: '20s' }} />
              <div className="absolute inset-8 rounded-full border border-white/5 border-dotted" />

              {/* Core interactive holographic glass element */}
              <div className="absolute inset-12 rounded-full glass-panel-glow border border-cyan-500/30 flex flex-col items-center justify-center p-6 text-center select-none shadow-[inset_0_0_20px_rgba(6,182,212,0.15)] animate-float">
                <Flame className="w-12 h-12 text-cyan-400 animate-pulse mb-3" />
                <h3 className="text-lg font-display font-black text-white tracking-wide leading-tight">
                  نواة التنمية FAS
                </h3>
                <p className="text-[10px] font-mono text-cyan-400 mt-1 tracking-widest uppercase">
                  SYSTEM ACTIVE // 100%
                </p>
                <div className="mt-4 flex gap-1 items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] text-gray-400 font-sans">تزامن السحابة العصبية مفعل</span>
                </div>
              </div>

              {/* Decorative floating tech dots */}
              <div className="absolute -top-4 left-1/4 p-1.5 rounded-lg bg-gray-900/80 border border-white/10 text-[9px] font-mono text-cyan-400">
                AI.ENGINE_RUNNING
              </div>
              <div className="absolute bottom-8 right-0 p-1.5 rounded-lg bg-gray-900/80 border border-white/10 text-[9px] font-mono text-indigo-400">
                LATENCY // 4.2ms
              </div>
            </div>
          </div>

        </div>

        {/* Diagonal Down Arrow indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-gray-500 hover:text-cyan-400 cursor-pointer animate-bounce">
          <a href="#about" className="flex flex-col items-center gap-1">
            <span className="text-[9px] font-mono tracking-widest uppercase">تصفح للأسفل</span>
            <ChevronDown className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Concept Video Modal */}
      {isVideoOpen && (
        <div 
          onClick={() => setIsVideoOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
        >
          <div 
            className="w-full max-w-4xl rounded-3xl overflow-hidden glass-panel-glow border border-cyan-500/20 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-gray-950 border-b border-white/5 flex justify-between items-center">
              <h4 className="text-sm font-display font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                الفيديو التعريفي لمجموعة فاس التنموية 2026
              </h4>
              <button 
                onClick={() => setIsVideoOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:text-white hover:bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Simulated Quantum Hologram Video Player */}
            <div className="aspect-video bg-gray-950/80 relative flex flex-col items-center justify-center p-8 text-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_100%)]" />
              
              <div className="relative z-10 space-y-4 max-w-lg">
                <div className="w-20 h-20 rounded-full border border-cyan-500/40 bg-cyan-950/20 text-cyan-400 flex items-center justify-center mx-auto animate-pulse">
                  <Cpu className="w-10 h-10 animate-spin" style={{ animationDuration: '10s' }} />
                </div>
                <h3 className="text-xl font-display font-bold text-white">البث التعريفي ثلاثي الأبعاد</h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  يتم الآن تشفير وبث العرض الفني التنموي لمجموعة فاس. نشاهد فيه تكامل قطاع التشييد الذكي والاستثمار الرياضي التكنولوجي ومستقبل الرعاية الصحية الشاملة لعام 2026.
                </p>
                
                <div className="p-3 rounded-xl bg-cyan-950/10 border border-cyan-500/20 inline-flex items-center gap-2 text-xs font-mono text-cyan-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  حالة البث: جاهز للطلب الاستثماري
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Section: من نحن (About) & Core Values Nodes */}
      <section id="about" className="py-24 px-4 md:px-8 border-t border-white/5 relative z-10 bg-gray-950/20">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Header Description Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 text-right">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 border border-cyan-500/20 rounded-full px-3 py-1 bg-cyan-950/20 mb-4 uppercase">
                <Sparkles className="w-3.5 h-3.5" /> قصة التميز والاستشراف
              </div>
              <h2 className="text-3xl md:text-4.5xl font-display font-black text-white leading-tight">
                من نحن <br />
                <span className="text-gradient-cyan">مجموعة فاس التنموية</span>
              </h2>
            </div>
            
            <div className="lg:col-span-7 space-y-4 text-right">
              <p className="text-sm md:text-base text-gray-300 leading-relaxed font-sans">
                تأسست مجموعة فاس التنموية بناءً على عقيدة متأصلة ترتكز على الشغف بالريادة والابتكار. نحن كيان استثماري وتطويري متعدد القطاعات، نعمل بشغف والتزام لتذليل العقبات ورسم معايير تفوق عالمية في شتى أعمالنا العقارية، والطبية، والتكنولوجية، والرياضية.
              </p>
              <p className="text-xs md:text-sm text-gray-400 leading-relaxed font-sans">
                تمتد أنشطتنا التطويرية الفائقة لتشمل قطاعات تكاملية حيوية؛ من تشييد المباني الذكية وإدارة المشاريع، واستيراد السيارات وتوريدها للأسواق الإقليمية، وصولاً إلى تطوير البرمجيات المخصصة، تجهيز غرف العمليات الطبية، تأهيل الكوادر القيادية المتميزة، تنظيم السياحة وسلاسل الإمداد اللوجستية، وتصميم وتطوير البنى التحتية للملاعب الرياضية المتطورة.
              </p>
            </div>
          </div>

          {/* Interactive Core Value Nodes Section */}
          <div className="pt-8 border-t border-white/5">
            <div className="text-center mb-8">
              <h3 className="text-lg font-display font-bold text-white mb-1.5">قيمنا الأساسية الراسخة</h3>
              <p className="text-xs text-gray-400">انقر فوق أي قيمة لاستكشاف معيار الامتثال والتفوق المستقبل في مختبر فاس</p>
            </div>
            
            <ValuesNodes />
          </div>

        </div>
      </section>

      {/* 5. Section: خدماتنا (Services) - Cyber Sector Bento Grid */}
      <section id="sectors" className="py-24 px-4 md:px-8 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Header Title with HUD metadata */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 border border-cyan-500/20 rounded px-2.5 py-1 bg-cyan-950/20 uppercase tracking-widest">
              SEC_DEPT_08 // قطاعات متكاملة وعالمية
            </div>
            
            <h2 className="text-3xl md:text-4.5xl font-display font-black text-white leading-tight">
              قطاعات ومجالات عملنا التنموية
            </h2>
            
            <p className="text-xs md:text-sm text-gray-400 font-sans leading-relaxed">
              نعمل بكفاءة واحترافية متناهية في ثمانية قطاعات حيوية رئيسية لتمكين المجتمعات، وبناء البنية التحتية الصلبة، وتوريد أرقى المنتجات وحلول التكنولوجيا الذكية.
            </p>
          </div>

          {/* Interactive Bento Grid Component */}
          <SectorsGrid onBookConsultation={(sec) => handleOpenBooking(sec)} />

        </div>
      </section>

      {/* 6. Section: رؤية 2026 (Vision 2026) - HUD Dashboard timeline */}
      <section id="vision" className="py-24 px-4 md:px-8 border-t border-white/5 relative z-10 bg-gray-950/10">
        <div className="max-w-7xl mx-auto space-y-16">
          <VisionTimeline />
        </div>
      </section>

      {/* 7. Section: تواصل معنا (Contact) - Terminal Interactive Form */}
      <section id="contact" className="py-24 px-4 md:px-8 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">CONNECT_INTERFACE_2026</span>
            <h2 className="text-3xl md:text-4.5xl font-display font-black text-white">يسعدنا تواصلكم الدائم</h2>
            <p className="text-xs md:text-sm text-gray-400">فريقنا ومستشارونا جاهزون تماماً على مدار الساعة للرد على مقترحاتكم واستفساراتكم الاستثمارية واللوجستية.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Contact Info (col-span-5) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Terminal Contact Info Cards */}
              <div className="glass-panel-glow rounded-3xl p-6 md:p-8 space-y-6 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/5 rounded-full blur-2xl" />

                {/* Email Address */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-cyan-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-gray-500 tracking-wider">البريد الإلكتروني للشركاء</h4>
                    <p className="text-sm font-semibold text-white mt-1">fasdevgroup@gmail.com</p>
                    <p className="text-xs text-cyan-400 mt-0.5">info@Fasdev.org</p>
                  </div>
                </div>

                {/* Phone number */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-cyan-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-gray-500 tracking-wider">رقم الهاتف الدولي</h4>
                    <p className="text-sm font-mono font-bold text-white mt-1" dir="ltr">+44 501 501 643</p>
                    <p className="text-[10px] text-emerald-400 mt-0.5">متاح للاستشارة والواتساب</p>
                  </div>
                </div>

                {/* Physical Location */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-cyan-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-gray-500 tracking-wider">المقر الرئيسي / لندن</h4>
                    <p className="text-sm font-semibold text-white mt-1">182-184 High Street North</p>
                    <p className="text-xs text-gray-400 mt-0.5">East Ham, London, E6 2JA</p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-cyan-400">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-gray-500 tracking-wider">ساعات العمل الرسمية</h4>
                    <p className="text-sm font-semibold text-white mt-1">الأحد - الخميس</p>
                    <p className="text-xs text-gray-400 mt-0.5">9:00 ص - 6:00 م (بتوقيت لندن)</p>
                  </div>
                </div>

              </div>

              {/* High-Tech Coordinates map preview */}
              <div className="rounded-3xl p-4 border border-white/5 bg-gray-950/80 font-mono text-[10px] text-gray-500 space-y-2">
                <div className="flex justify-between">
                  <span>GPS COORDS // 51.5362° N, 0.0514° E</span>
                  <span className="text-cyan-400 font-sans">تتبع الإحداثيات:</span>
                </div>
                <div className="w-full bg-cyan-950/10 h-28 rounded-2xl border border-cyan-500/10 relative overflow-hidden flex items-center justify-center">
                  {/* Subtle matrix-dot mapping background */}
                  <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />
                  <div className="relative text-center z-10 space-y-1">
                    <div className="w-6 h-6 rounded-full bg-cyan-400/20 border border-cyan-400 flex items-center justify-center mx-auto animate-bounce">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                    <span className="text-[9px] text-white block font-sans">فاس لندن // مقر الرؤية والتحكم</span>
                    <a 
                      href="https://maps.google.com/?q=182-184+High+Street+North,+East+Ham,+London,+E6+2JA" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[8px] text-cyan-400 hover:underline mt-1 font-sans"
                    >
                      افتح خرائط Google <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Symmetrical Cybernetic Message Form (col-span-7) */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-3xl p-6 md:p-8 border border-white/5 relative">
                
                {contactSuccess ? (
                  <div className="text-center py-12 space-y-4 animate-in fade-in zoom-in-95 duration-300">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-white">تم بث رسالتك بنجاح!</h3>
                    <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
                      نشكرك لتواصلك مع مجموعة فاس التنموية. تم تأمين وتوجيه الطلب بنجاح لقسم العلاقات والشركاء وسوف يتصل بك أحد مستشارينا خلال 12 ساعة كحد أقصى.
                    </p>
                    <button
                      onClick={() => setContactSuccess(false)}
                      className="px-6 py-2.5 rounded-xl text-xs font-display font-semibold text-cyan-400 hover:text-white border border-cyan-500/20 hover:bg-cyan-950/20 cursor-pointer transition-all"
                    >
                      إرسال رسالة إضافية
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4 text-right">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-gray-400">الاسم الكامل *</label>
                        <input
                          required
                          type="text"
                          value={contactForm.name}
                          onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="أدخل اسمك"
                          className="w-full bg-gray-900/40 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/10 text-right"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-gray-400">البريد الإلكتروني *</label>
                        <input
                          required
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="example@email.com"
                          className="w-full bg-gray-900/40 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/10 text-left"
                          dir="ltr"
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-gray-400">رقم الهاتف (اختياري)</label>
                        <input
                          type="tel"
                          value={contactForm.phone}
                          onChange={(e) => setContactForm(prev => ({ ...prev, phone: e.target.value }))}
                          placeholder="+966 5XX XXX XXXX"
                          className="w-full bg-gray-900/40 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/10 text-left"
                          dir="ltr"
                        />
                      </div>

                      {/* Subject */}
                      <div className="space-y-1">
                        <label className="text-[11px] font-semibold text-gray-400">الموضوع</label>
                        <input
                          type="text"
                          value={contactForm.subject}
                          onChange={(e) => setContactForm(prev => ({ ...prev, subject: e.target.value }))}
                          placeholder="موضوع استفسارك"
                          className="w-full bg-gray-900/40 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/10 text-right"
                        />
                      </div>

                    </div>

                    {/* Message Body */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-gray-400">تفاصيل الرسالة *</label>
                      <textarea
                        required
                        rows={5}
                        value={contactForm.message}
                        onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                        placeholder="اكتب هنا كافة التفاصيل أو الأسئلة التي تود مشاركتها معنا..."
                        className="w-full bg-gray-900/40 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/10 text-right"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={contactLoading}
                        className="w-full py-4 rounded-xl font-display font-bold text-xs text-black bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] cursor-pointer transition-all duration-150 flex items-center justify-center gap-2"
                      >
                        {contactLoading ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            جاري بث الرسالة المشفرة...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 transform rotate-180" />
                            إرسال الرسالة إلى قسم العلاقات العامة
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. Symmetrical Futuristic Footer */}
      <footer className="bg-gray-950 pt-20 pb-8 px-4 md:px-8 border-t border-white/5 relative z-10 text-right">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Col 1: About Group / Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <span className="text-lg font-mono font-black">FAS</span>
              </div>
              <div>
                <h4 className="text-sm font-display font-black text-white">فاس التنموية</h4>
                <p className="text-[9px] font-mono text-gray-500 uppercase tracking-widest leading-none mt-1">FAS DEVELOPMENT</p>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              مجموعة استثمارية رائدة تعمل في ثمانية قطاعات متنوعة، نهدف إلى صياغة مستقبل أفضل ودعم الاقتصاد الوطني عبر معايير جودة وتميز عالمية.
            </p>

            {/* Social channels */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 rounded-lg bg-gray-900 border border-white/5 text-gray-400 hover:text-cyan-400 hover:border-cyan-500/20 transition-all cursor-pointer">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-gray-900 border border-white/5 text-gray-400 hover:text-cyan-400 hover:border-cyan-500/20 transition-all cursor-pointer">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-gray-900 border border-white/5 text-gray-400 hover:text-cyan-400 hover:border-cyan-500/20 transition-all cursor-pointer">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-display font-bold text-white border-r-2 border-cyan-400 pr-2">خدماتنا القطاعية</h4>
            <ul className="space-y-2 text-xs font-sans text-gray-400">
              <li><a href="#sectors" className="hover:text-cyan-400 transition-colors">المقاولات والتطوير العقاري</a></li>
              <li><a href="#sectors" className="hover:text-cyan-400 transition-colors">التجارة العامة والسيارات</a></li>
              <li><a href="#sectors" className="hover:text-cyan-400 transition-colors">التكنولوجيا والإعلام والـ AI</a></li>
              <li><a href="#sectors" className="hover:text-cyan-400 transition-colors">الرعاية الصحية المتكاملة</a></li>
              <li><a href="#sectors" className="hover:text-cyan-400 transition-colors">السياحة والسفر واللوجستيات</a></li>
              <li><a href="#sectors" className="hover:text-cyan-400 transition-colors">الاستثمار الرياضي والملاعب</a></li>
            </ul>
          </div>

          {/* Col 3: Company Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-display font-bold text-white border-r-2 border-cyan-400 pr-2">الشركة</h4>
            <ul className="space-y-2 text-xs font-sans text-gray-400">
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">من نحن</a></li>
              <li><a href="#vision" className="hover:text-cyan-400 transition-colors">رؤية 2026</a></li>
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">فريق العمل والقيادة</a></li>
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">قصتنا التأسيسية</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">المشاريع المنجزة</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">بوابة التوظيف المهني</a></li>
            </ul>
          </div>

          {/* Col 4: Support & Legal */}
          <div className="space-y-4">
            <h4 className="text-sm font-display font-bold text-white border-r-2 border-cyan-400 pr-2">الدعم والحوكمة</h4>
            <ul className="space-y-2 text-xs font-sans text-gray-400">
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">مركز الاتصال والدعم</a></li>
              <li><a href="#hero" className="hover:text-cyan-400 transition-colors">الأسئلة الشائعة للشركاء</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">سياسة الخصوصية الرقمية</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">الشروط والأحكام الاستثمارية</a></li>
              <li className="pt-2">
                <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-[10px] font-mono text-cyan-400 leading-normal">
                  FAS_GLOBAL_TRUST // VERIFIED
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Symmetrical Copyrights & Up Trigger */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-gray-500">
          
          <p>© 2026 مجموعة فاس التنموية. جميع الحقوق محفوظة للرؤية المستقبلية.</p>
          
          <div className="flex items-center gap-4">
            <span className="font-mono">IP_GATEWAY // 127.0.0.1</span>
            
            {showScrollTop && (
              <button 
                onClick={scrollToTop}
                className="p-2 rounded-xl bg-gray-900 hover:bg-cyan-400 text-gray-400 hover:text-black border border-white/5 hover:border-cyan-400 cursor-pointer transition-all flex items-center gap-1"
                title="العودة للأعلى"
              >
                <span className="text-[10px] font-display font-bold sm:inline hidden">العودة للأعلى</span>
                <ChevronUp className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      </footer>

      {/* 9. Floating AI Advisor Neural Widget (FAS Core-9) */}
      <AIAdvisor onOpenBooking={() => handleOpenBooking("")} />

      {/* 10. Quantum Evaluation & Booking Modal */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        preselectedSector={selectedSectorForBooking}
      />

    </div>
  );
}
