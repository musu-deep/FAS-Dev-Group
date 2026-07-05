/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Users, 
  Globe2, 
  TrendingUp, 
  Lightbulb, 
  Cpu, 
  Calendar,
  Sparkles,
  ArrowUpRight
} from "lucide-react";

export default function VisionTimeline() {
  const [activeGoal, setActiveGoal] = useState<number>(0);

  const goals = [
    {
      title: "شريك استراتيجي",
      tagline: "التحالف الأول للمشاريع التنموية والنهضوية",
      description: "تهدف مجموعة فاس التنموية أن تكون الشريك الاستراتيجي الأول والذراع التنفيذي الأقوى للمشاريع السيادية والكبرى، وصناعة الفارق الاستثماري.",
      metric: "100%",
      metricLabel: "شراكة موثوقة",
      icon: Users,
      color: "cyan",
      cyberCode: "STRATEGIC_PARTNERSHIP_01"
    },
    {
      title: "انتشار عالمي",
      tagline: "تجاوز الحدود الجغرافية وترسيخ المكانة الدولية",
      description: "توسيع نطاق أعمالنا الفنية واللوجستية والاستثمارية لتشمل أسواقاً جديدة حول العالم، وتأسيس مكاتب تمثيلية إضافية في القارة الأوروبية والشرق الأوسط.",
      metric: "+12",
      metricLabel: "مكاتب إقليمية ومحلية",
      icon: Globe2,
      color: "indigo",
      cyberCode: "GLOBAL_EXPANSION_NODE"
    },
    {
      title: "نمو مستدام",
      tagline: "تنمية الاقتصاد الوطني وتحصين الأصول التنموية",
      description: "صياغة وتطبيق نماذج عمل اقتصادية صديقة للبيئة تركز على تحقيق نمو مالي مستدام يدعم الاقتصاد الوطني ويتوافق مع معايير الحوكمة البيئية.",
      metric: "+35%",
      metricLabel: "نمو أصول سنوي مستهدف",
      icon: TrendingUp,
      color: "emerald",
      cyberCode: "SUSTAINABLE_GROWTH_9"
    },
    {
      title: "ابتكار وتطوير",
      tagline: "قيادة ريادة الأعمال وصناعة التكنولوجيا الفائقة",
      description: "تمكين الابتكار التقني وقيادة التحول الرقمي في قطاع المقاولات، الرعاية الصحية، والملاعب عبر أنظمة متكاملة مستوحاة من تطلعات الغد.",
      metric: "15%",
      metricLabel: "من الأرباح لتدعيم الـ R&D",
      icon: Lightbulb,
      color: "amber",
      cyberCode: "INNOVATION_TECH_CORE"
    }
  ];

  return (
    <div id="vision-timeline-wrapper" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
      
      {/* Circle Dashboard Dial Widget (Left Side / col-span-5) */}
      <div className="lg:col-span-5 flex flex-col items-center justify-center">
        <div 
          id="vision-hud-dial"
          className="relative w-72 h-72 rounded-full border border-cyan-500/10 flex items-center justify-center bg-gray-950/40 shadow-[0_0_40px_rgba(6,182,212,0.05)]"
        >
          {/* External decorative spinning rings */}
          <div className="absolute inset-2 rounded-full border border-dashed border-cyan-400/20 animate-spin" style={{ animationDuration: '40s' }} />
          <div className="absolute inset-6 rounded-full border border-cyan-400/5 animate-reverse-spin" style={{ animationDuration: '25s' }} />

          {/* Core progress SVG */}
          <svg className="absolute w-64 h-64 transform rotate-[-90deg]">
            <circle
              cx="128"
              cy="128"
              r="110"
              stroke="rgba(6, 182, 212, 0.05)"
              strokeWidth="6"
              fill="transparent"
            />
            {/* 75% progress stroke */}
            <circle
              cx="128"
              cy="128"
              r="110"
              stroke="#22d3ee"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 110}
              strokeDashoffset={2 * Math.PI * 110 * 0.25} // 75%
              className="transition-all duration-1000 ease-out filter drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]"
            />
          </svg>

          {/* Central numeric display */}
          <div className="text-center z-10">
            <span className="text-5xl font-mono font-black text-white block tracking-tighter">75%</span>
            <span className="text-[10px] font-mono text-cyan-400 tracking-widest block uppercase mt-1">
              معدل التقدم العام
            </span>
            <div className="inline-flex items-center gap-1 mt-3 px-3 py-1 bg-cyan-950/20 border border-cyan-500/20 rounded-full text-[9px] font-mono text-cyan-400">
              <Calendar className="w-3 h-3" />
              أفق الرؤية: 2026
            </div>
          </div>
        </div>

        {/* Dynamic quote card under the dial */}
        <div className="mt-6 text-center max-w-sm px-4">
          <p className="text-xs text-gray-400 italic leading-relaxed">
            &quot;نهدف من خلال استراتيجية رؤيتنا 2026 لتأمين مستقبل مستدام وحوكمة ريادية متكاملة تعزز نمو الاقتصاد وتضمن التفوق.&quot;
          </p>
        </div>
      </div>

      {/* Interactive Goals Dashboard Grid (Right Side / col-span-7) */}
      <div className="lg:col-span-7 space-y-4">
        <div className="mb-4">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-1 mb-1">
            <Sparkles className="w-3.5 h-3.5" /> الاستحقاقات الاستراتيجية الأربعة
          </span>
          <h3 className="text-xl md:text-2xl font-display font-black text-white">
            مستهدفات طموحة نسابق بها الزمن
          </h3>
        </div>

        <div className="space-y-3">
          {goals.map((goal, idx) => {
            const isActive = activeGoal === idx;
            const Icon = goal.icon;
            return (
              <div
                key={idx}
                id={`goal-item-${idx}`}
                onClick={() => setActiveGoal(idx)}
                className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden ${
                  isActive
                    ? "border-cyan-500/30 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.1)]"
                    : "border-white/5 bg-gray-900/10 hover:border-white/10 hover:bg-gray-900/30"
                }`}
              >
                {/* Accordion header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl transition-all duration-300 ${
                      isActive 
                        ? "bg-cyan-400 text-black shadow-lg shadow-cyan-400/20" 
                        : "bg-gray-900/50 text-gray-400"
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm md:text-base font-display font-bold text-white">
                        {goal.title}
                      </h4>
                      <p className="text-[10px] font-mono text-cyan-500/40 tracking-wider">
                        {goal.cyberCode}
                      </p>
                    </div>
                  </div>

                  <span className={`text-xs font-mono font-bold px-2 py-1 rounded bg-gray-950/40 border border-white/5 text-gray-300 ${
                    isActive ? "text-cyan-400 border-cyan-500/20" : ""
                  }`}>
                    {goal.metric}
                  </span>
                </div>

                {/* Collapsible active details body */}
                {isActive && (
                  <div className="mt-4 pt-3 border-t border-white/5 text-right animate-in fade-in slide-in-from-top-1 duration-200">
                    <p className="text-xs text-cyan-400 font-sans font-semibold mb-1">
                      {goal.tagline}
                    </p>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans">
                      {goal.description}
                    </p>

                    {/* Detailed Metric Card */}
                    <div className="mt-3 flex items-center justify-between p-3 rounded-xl bg-gray-950/60 border border-white/5">
                      <span className="text-[10px] text-gray-500 font-sans">{goal.metricLabel}</span>
                      <span className="text-xs font-mono font-bold text-white flex items-center gap-1">
                        <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
                        {goal.metric}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
