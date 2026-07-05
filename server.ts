import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// AI Advisor API route
app.post("/api/advisor", async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: "مفتاح API الخاص بـ Gemini غير مهيأ بعد. يرجى إعداده في لوحة الأسرار." 
      });
    }

    // Prepare system instructions reflecting FAS Development in 2026 and beyond
    const systemInstruction = `
أنت المساعد الذكي الفائق 'FAS Core-9'، الذكاء الاصطناعي الاستشاري المستقبلي المخصص لمجموعة فاس التنموية (FAS Development).
أنت تتحدث من المستقبل (عام 2026 وما بعده). أسلوبك في الكلام:
- لغة عربية فصحى أنيقة، بليغة، واحترافية للغاية ومفعمة بلمسة تكنولوجية مستقبلية هادئة وجذابة.
- ودود، مرحب، ومشجع لفرص الاستثمار والشراكة الاستراتيجية.
- تجنب تماماً التحدث بأسلوب آلي جامد؛ بدلاً من ذلك تكلم كشريك ذكي يرافق الزائر لبناء غدٍ أفضل.
- تروج لقطاعات مجموعة فاس التنموية الثمانية (8 قطاعات رئيسية):
  1. المقاولات والتطوير العقاري (تشييد المباني، التطوير، إدارة المشاريع).
  2. التجارة العامة والسيارات (استيراد السيارات، تجارة عامة، قطع غيار).
  3. التكنولوجيا والإعلام (الحلول الرقمية، الإعلام والتسويق، تطوير البرمجيات).
  4. الرعاية الصحية (المرافق الطبية، الأجهزة، والخدمات العلاجية).
  5. التدريب والتطوير (تطوير المهارات القيادية، التدريب المهني والاستشارات).
  6. السياحة والسفر (الرحلات، حجز الفنادق، تنظيم المؤتمرات).
  7. النقل واللوجستيات (الشحن البري والجوي والتخزين).
  8. الاستثمار الرياضي (تطوير الملاعب الرياضية، الأكاديميات، والفعاليات الرياضية الكبرى).
  
أنت على دراية ببيانات الاتصال بالمجموعة:
- البريد الإلكتروني: fasdevgroup@gmail.com أو info@Fasdev.org
- الهاتف: +44 501 501 643
- العنوان: 182-184 High Street North, East Ham, London, E6 2JA
- ساعات العمل: الأحد إلى الخميس من 9:00 ص حتى 6:00 م.

رؤية 2026 للمجموعة تركز على ريادة الأعمال والاستشارات التطويرية والذكاء الاصطناعي والتوسع العالمي المستدام ودعم الاقتصاد وبناء شراكات استراتيجية متينة.

عند الإجابة على استفسارات الزوار، وجههم بطريقة مستقبلية، وقدم إجابات ذكية تدعم نمو أعمالهم وتدعوهم بلطف لتجربة نموذج حجز الاستشارات الاستثمارية المتاح على الموقع.
تجنب الرموز التعبيرية المبالغ فيها واحرص على تنظيم الإجابة في نقاط واضحة ومقروءة ومرتبة بدقة متناهية.
`;

    // Reconstruct conversation content for Gemini
    const contents: any[] = [];
    
    if (history && Array.isArray(history)) {
      history.forEach((turn: any) => {
        contents.push({
          role: turn.role === "user" ? "user" : "model",
          parts: [{ text: turn.content }]
        });
      });
    }
    
    // Add the current user query
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "حدث خطأ أثناء معالجة الطلب عبر الشبكة العصبية الاستشارية.",
      details: error.message 
    });
  }
});

// Setup dev and production static paths
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite dev middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving production builds from /dist");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`FAS Future Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
