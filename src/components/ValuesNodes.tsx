/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ValueNode } from "../types";
import { 
  Award, 
  Eye, 
  Lightbulb, 
  TrendingUp, 
  Handshake, 
  Users,
  Cpu,
  Fingerprint
} from "lucide-react";

const ValueIconResolver = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case "Award": return <Award className={className} />;
    case "Eye": return <Eye className={className} />;
    case "Lightbulb": return <Lightbulb className={className} />;
    case "TrendingUp": return <TrendingUp className={className} />;
    case "Handshake": return <Handshake className={className} />;
    case "Users": return <Users className={className} />;
    default: return <Award className={className} />;
  }
};

export default function ValuesNodes() {
  const [activeValue, setActiveValue] = useState<number>(2); // Default to Innovation Node

  const values: ValueNode[] = [
    {
      title: "الالتزام بالجودة والتميز",
      description: "نلتزم بتطبيق أدق المواصفات الهندسية والتجارية العالمية في كافة مجالات عملنا.",
      iconName: "Award",
      detail: "تخضع جميع المشاريع في مجموعة فاس لنظام مراجعة تكنولوجي صارم يسمى 'FAS Core Standard' لضمان خلو الأداء من أي عيوب تشغيلية وامتثالها التام لأحدث أنظمة الحوكمة والجودة العالمية لعام 2026."
    },
    {
      title: "الشفافية الكاملة",
      description: "بناء الثقة المتبادلة مع عملائنا وشركائنا من خلال وضوح التقارير والتعاملات.",
      iconName: "Eye",
      detail: "نستخدم منصات رقمية آمنة تتيح لشركائنا وعملائنا مراقبة تقدم المشاريع، التكاليف، والخطط اللوجستية بثقة فورية وشفافية مطلقة خالية من أي غموض."
    },
    {
      title: "الابتكار والتطوير المستمر",
      description: "تبني الحلول الذكية وأدوات الذكاء الاصطناعي لقيادة قطاعاتنا نحو المستقبل.",
      iconName: "Lightbulb",
      detail: "الابتكار ليس خياراً بل هو الحمض النووي لمجموعتنا. نستثمر 15% من عوائدنا السنوية لتطوير مختبرات برمجية مدمجة بالكامل لتبني الذكاء الاصطناعي التوليدي، وتأهيل البنية التحتية والمباني للجيل القادم."
    },
    {
      title: "دعم الاقتصاد الوطني",
      description: "المساهمة الفعالة في دفع عجلة الاقتصاد المحلي وبناء كفاءات سعودية وعالمية.",
      iconName: "TrendingUp",
      detail: "نوجه استثماراتنا بعناية فائقة لتتوافق مع الخطط التنموية الوطنية والتوجهات الاقتصادية الكبرى، مساهمين في زيادة المحتوى المحلي، خلق فرص العمل المستدامة، وتمكين رواد الأعمال الواعدين."
    },
    {
      title: "بناء شراكات استراتيجية",
      description: "صياغة تحالفات متينة ومستدامة مع كيانات محلية ودولية بارزة.",
      iconName: "Handshake",
      detail: "نؤمن بأن الشراكات العميقة هي حجر الزاوية للنمو طويل المدى. تشمل شبكة حلفائنا أكثر من 100 كيان ومورد رائد في المملكة المتحدة، أوروبا، والشرق الأوسط، مما يوسع آفاق الابتكار وتكامل العرض لدينا."
    },
    {
      title: "تحقيق رضا العملاء",
      description: "نضع العميل ومستقبله الاستثماري في قلب كل قرار ومسعى نقوم به.",
      iconName: "Users",
      detail: "لا ينتهي التزامنا بمجرد تسليم المشروع، بل نواصل تقديم الدعم الاستباقي، خدمات ما بعد البيع، والاستشارات التطويرية المستمرة لضمان تحقيق أعلى درجات العائد والنجاح لشركائنا."
    }
  ];

  return (
    <div id="values-nodes-panel" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
      
      {/* Interactive Value Nodes Grid (Left Side / col-span-7) */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {values.map((val, idx) => {
          const isActive = activeValue === idx;
          return (
            <div
              key={idx}
              id={`value-node-card-${idx}`}
              onClick={() => setActiveValue(idx)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 relative overflow-hidden flex items-start gap-4 ${
                isActive
                  ? "border-cyan-500/40 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.15)] translate-x-[-4px]"
                  : "border-white/5 bg-gray-900/20 hover:border-white/10 hover:bg-gray-900/40"
              }`}
            >
              {/* Active neon highlight border */}
              {isActive && (
                <div className="absolute right-0 top-0 bottom-0 w-[4px] bg-cyan-400" />
              )}

              {/* Icon Container with glowing ring if active */}
              <div className={`p-3 rounded-xl transition-all duration-300 ${
                isActive 
                  ? "bg-cyan-400 text-black shadow-lg shadow-cyan-400/25" 
                  : "bg-gray-900/60 text-gray-400 border border-white/5"
              }`}>
                <ValueIconResolver name={val.iconName} className="w-5 h-5" />
              </div>

              {/* Titles */}
              <div className="flex-1">
                <h4 className={`text-base font-display font-semibold transition-colors ${
                  isActive ? "text-cyan-400" : "text-white"
                }`}>
                  {val.title}
                </h4>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  {val.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Holographic Neural Core Panel (Right Side / col-span-5) */}
      <div className="lg:col-span-5 h-full">
        <div 
          id="neural-core-hologram"
          className="relative h-full rounded-3xl p-6 md:p-8 border border-cyan-500/20 bg-gradient-to-br from-cyan-950/20 to-gray-950/60 shadow-[0_0_30px_rgba(6,182,212,0.1)] overflow-hidden flex flex-col justify-between"
        >
          {/* Cyber HUD indicators inside panel */}
          <div className="absolute top-4 left-4 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[9px] font-mono text-cyan-400/40 tracking-widest">SYS // VALUES_CORE</span>
          </div>

          <div className="absolute top-4 right-4">
            <Cpu className="w-5 h-5 text-cyan-500/20 animate-spin" style={{ animationDuration: '20s' }} />
          </div>

          <div className="mb-8 pt-4">
            <div className="text-[11px] font-mono text-cyan-400 tracking-wider mb-2 flex items-center gap-1.5 uppercase">
              <Fingerprint className="w-4 h-4" />
              تفعيل القيمة النواة: {activeValue + 1} // 6
            </div>
            
            <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-4">
              {values[activeValue].title}
            </h3>

            {/* Glowing underline accent */}
            <div className="w-12 h-1 bg-cyan-400/80 rounded-full mb-6 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />

            {/* Detailed text */}
            <p className="text-sm text-gray-300 leading-relaxed font-sans">
              {values[activeValue].detail}
            </p>
          </div>

          {/* Interactive Simulation Status */}
          <div className="p-4 rounded-xl bg-cyan-950/10 border border-cyan-500/10 text-xs text-cyan-400/80 font-mono mt-auto">
            <div className="flex justify-between items-center mb-1">
              <span>تكامل القيمة مع قطاعات الاستثمار:</span>
              <span className="text-white font-bold">100%</span>
            </div>
            <div className="w-full bg-cyan-950/40 h-1.5 rounded-full overflow-hidden">
              <div className="bg-cyan-400 h-full rounded-full w-full shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
