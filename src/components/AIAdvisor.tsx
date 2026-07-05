/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { 
  MessageSquare, 
  Send, 
  X, 
  Bot, 
  User, 
  ArrowLeft,
  Sparkles,
  RefreshCw,
  Terminal,
  ShieldCheck,
  Cpu,
  Bookmark
} from "lucide-react";

interface AIAdvisorProps {
  onOpenBooking: () => void;
}

export default function AIAdvisor({ onOpenBooking }: AIAdvisorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with greeting if empty
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          role: "model",
          content: "مرحباً بك في مركز الاستشراف الذكي لمجموعة فاس التنموية. أنا المستشار الرقمي المستقبلي **FAS Core-9**، مدعوم بأحدث تقنيات الشبكات العصبية والذكاء الاصطناعي الفائق لعام 2026.\n\nيسعدني جداً مرافقتك اليوم للإجابة على جميع استفساراتك حول فرص الشراكة والاستثمار في قطاعاتنا الثمانية الرائدة، أو تزويدك بتفاصيل حصرية حول رؤيتنا الطموحة لبناء مستقبل الأعمال والتنمية والرياضة.\n\nما الذي ترغب في استكشافه أو بنائه معنا اليوم؟",
          timestamp: new Date()
        }
      ]);
    }
  }, [messages]);

  // Scroll to bottom on message updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const presetPrompts = [
    "ما هي رؤية فاس لعام 2026؟",
    "أخبرني عن الاستثمار الرياضي والملاعب",
    "كيف تدعم مجموعة فاس حلول التكنولوجيا؟",
    "أرغب بحجز موعد استشارة استثمارية"
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    setErrorText(null);
    const userMsgId = Math.random().toString(36).substring(7);
    const newUserMessage: ChatMessage = {
      id: userMsgId,
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      // Gather context history (excluding welcome and keeping last 8 messages)
      const historyContext = messages
        .filter(m => m.id !== "welcome")
        .slice(-8)
        .map(m => ({
          role: m.role,
          content: m.content
        }));

      const response = await fetch("/api/advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          history: historyContext
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "فشل الاتصال بالنواة العصبية.");
      }

      const assistantMsgId = Math.random().toString(36).substring(7);
      setMessages(prev => [...prev, {
        id: assistantMsgId,
        role: "model",
        content: data.text || "عذراً، لم أتمكن من صياغة إجابة دقيقة في هذه اللحظة.",
        timestamp: new Date()
      }]);

    } catch (error: any) {
      console.error("AI Advisor error:", error);
      setErrorText(error.message || "حدث انقطاع مؤقت في الاتصال السحابي الاستشاري.");
      
      // Fallback response inside message feed
      setMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        role: "model",
        content: "🚨 **تنبيه بالنظام**: حدث اتصال متقطع بالشبكة السحابية المستقلة لمجموعة فاس التنموية. يرجى مراجعة مفتاح API الخاص بـ Gemini في لوحة الأسرار أو معاودة محاولة الاتصال.\n\nبإمكانك دائماً التواصل الفوري معنا عبر البريد: fasdevgroup@gmail.com أو الهاتف: +44 501 501 643 لحجز استشارتك.",
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handlePresetClick = (prompt: string) => {
    if (prompt === "أرغب بحجز موعد استشارة استثمارية") {
      onOpenBooking();
      return;
    }
    handleSendMessage(prompt);
  };

  const handleResetChat = () => {
    setMessages([]);
    setErrorText(null);
  };

  return (
    <>
      {/* Persistent Futuristic Float Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          id="advisor-float-trigger"
          onClick={() => setIsOpen(!isOpen)}
          className={`relative p-4 rounded-full text-black font-bold transition-all duration-300 shadow-[0_0_25px_rgba(6,182,212,0.4)] cursor-pointer flex items-center justify-center group ${
            isOpen 
              ? "bg-rose-500 hover:bg-rose-400 rotate-90 shadow-[0_0_25px_rgba(244,63,94,0.4)]" 
              : "bg-cyan-400 hover:bg-cyan-300 animate-float"
          }`}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <>
              {/* Ring pulse back-animation */}
              <span className="absolute inset-0 rounded-full bg-cyan-400/40 animate-ping" />
              <Bot className="w-7 h-7 text-gray-950 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -left-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
              </span>
            </>
          )}
        </button>
      </div>

      {/* Futuristic Holographic Side Panel Drawer */}
      {isOpen && (
        <div 
          id="advisor-panel-drawer"
          className="fixed bottom-24 right-6 left-6 md:left-auto md:w-[480px] h-[650px] max-h-[80vh] z-40 rounded-3xl overflow-hidden glass-panel-glow border border-cyan-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col animate-in slide-in-from-bottom duration-300"
        >
          {/* Holographic scanner top header glow */}
          <div className="h-[3px] w-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-cyan-500" />

          {/* Panel Header */}
          <div className="p-4 bg-gray-950/80 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative p-2 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-cyan-400">
                <Cpu className="w-5 h-5 animate-spin-slow" style={{ animationDuration: '10s' }} />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-gray-950" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-display font-bold text-white text-sm">FAS Core-9</h4>
                  <span className="px-1.5 py-0.5 text-[8px] font-mono text-cyan-400 border border-cyan-400/30 rounded bg-cyan-950/20">AI FUTURE CORE</span>
                </div>
                <span className="text-[10px] font-mono text-gray-400 tracking-wider">SECURE CONNECTION: TERMINAL 09</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={handleResetChat}
                title="إعادة تهيئة المحادثة"
                className="p-2 text-gray-400 hover:text-cyan-400 hover:bg-white/5 rounded-xl transition-all cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 text-gray-400 hover:text-rose-400 hover:bg-white/5 rounded-xl transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-[#030712] to-gray-950/80">
            {messages.map((msg, index) => {
              const isModel = msg.role === "model";
              return (
                <div 
                  key={msg.id || index} 
                  className={`flex items-start gap-2.5 ${isModel ? "justify-start" : "justify-end"}`}
                >
                  {/* System Avatar */}
                  {isModel && (
                    <div className="p-1.5 rounded-lg bg-cyan-950/50 text-cyan-400 border border-cyan-500/20 mt-1">
                      <Terminal className="w-4 h-4" />
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed font-sans ${
                    isModel 
                      ? "bg-gray-900/60 border border-white/5 text-gray-200" 
                      : "bg-cyan-500 text-black font-semibold rounded-tl-none shadow-[0_0_12px_rgba(6,182,212,0.2)]"
                  }`}>
                    {/* Preserve line breaks and custom formatting */}
                    <div className="whitespace-pre-wrap">
                      {msg.content}
                    </div>
                    
                    {/* Timestamp / Role Label */}
                    <div className={`text-[8px] mt-1.5 font-mono ${
                      isModel ? "text-gray-500 text-left" : "text-cyan-950 text-right"
                    }`}>
                      {isModel ? "FAS CORE-9" : "زائر المجهر"} • {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </div>
                  </div>

                  {/* User Avatar */}
                  {!isModel && (
                    <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 mt-1">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* AI Typing Indicator */}
            {isTyping && (
              <div className="flex items-start gap-2.5 justify-start">
                <div className="p-1.5 rounded-lg bg-cyan-950/50 text-cyan-400 border border-cyan-500/20 mt-1">
                  <Terminal className="w-4 h-4 animate-pulse" />
                </div>
                <div className="bg-gray-900/60 border border-white/5 rounded-2xl p-3 text-xs text-gray-400 flex items-center gap-1.5">
                  <span>جاري معالجة الاستفسار بنواة المستقبل</span>
                  <span className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Preset Queries */}
          <div className="p-3 bg-gray-950/90 border-t border-white/5 space-y-2">
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-cyan-400" /> استعلامات ذكية مقترحة:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {presetPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePresetClick(prompt)}
                  className="px-2.5 py-1.5 text-[10px] font-sans text-gray-300 hover:text-cyan-400 bg-gray-900 border border-white/5 hover:border-cyan-500/20 rounded-lg cursor-pointer transition-all duration-150"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Panel */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="p-3 bg-gray-950 border-t border-white/5 flex gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="اسأل المستشار الذكي FAS Core-9 عن أي شيء..."
              className="flex-1 bg-gray-900 text-xs text-white placeholder-gray-500 px-4 py-3 rounded-xl border border-white/5 focus:border-cyan-500/40 focus:outline-none focus:ring-1 focus:ring-cyan-500/20 text-right font-sans"
              dir="rtl"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="p-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 text-black font-bold cursor-pointer transition-all duration-150 flex items-center justify-center"
            >
              <Send className="w-4 h-4 transform rotate-180" />
            </button>
          </form>

          {/* Bottom Security Credit Line */}
          <div className="p-1.5 bg-gray-950 text-center border-t border-white/5 text-[9px] font-mono text-gray-600 tracking-wider">
            SECURE SYMMETRIC END-TO-END // POWERED BY GEMINI PRO-CORE
          </div>
        </div>
      )}
    </>
  );
}
