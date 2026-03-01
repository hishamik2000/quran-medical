
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ResearchResult, Flashcard } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const performResearch = async (query: string): Promise<ResearchResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `بصفتك خبيراً في الإعجاز الطبي في القرآن الكريم والسنة النبوية، قدم بحثاً مفصلاً حول الموضوع التالي: "${query}". 

      يجب أن يتضمن الرد الأقسام التالية مفصولة بعلامات محددة:
      1. البحث الرئيسي: الآيات القرآنية، الأحاديث، الشرح الطبي الحديث، والربط بينهما.
      2. قسم التفسير: أضف قسماً تحت عنوان "[TAFSIR_SECTION]" يتضمن تفسيراً موجزاً وموثوقاً للآيات المذكورة (بالاعتماد على أمهات كتب التفسير مثل ما يتوفر في tafsir.app).
      3. قسم المصطلحات: أضف قسماً تحت عنوان "[GLOSSARY_SECTION]" يتبعه قائمة من 20 إلى 25 مصطلحاً طبياً.
      
      شروط قائمة المصطلحات:
      - Term in English (المصطلح بالعربي): الشرح البسيط بالعربي
      
      استخدم محرك بحث جوجل لضمان دقة المصادر العلمية والشرعية، وابحث بشكل خاص عن تفسير الآيات المرتبطة بالموضوع في tafsir.app لضمان الدقة في المعنى اللغوي والشرعي.`,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      },
    });

    const fullText = response.text || "عذراً، لم أتمكن من العثور على نتائج دقيقة لهذا البحث حالياً.";
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    let mainText = fullText;
    let tafsirText = "";
    let flashcards: Flashcard[] = [];

    // Extract Glossary
    if (mainText.includes("[GLOSSARY_SECTION]")) {
      const parts = mainText.split("[GLOSSARY_SECTION]");
      const glossaryPart = parts[1].trim();
      mainText = parts[0].trim();
      
      const lines = glossaryPart.split('\n');
      flashcards = lines
        .map(line => {
          const cleanLine = line.replace(/^-\s*/, '').trim();
          if (cleanLine.includes(':')) {
            const [term, ...defParts] = cleanLine.split(':');
            return {
              term: term.trim(),
              definition: defParts.join(':').trim()
            };
          }
          return null;
        })
        .filter((card): card is Flashcard => card !== null && card.term !== '' && card.definition !== '');
    }

    // Extract Tafsir
    if (mainText.includes("[TAFSIR_SECTION]")) {
      const parts = mainText.split("[TAFSIR_SECTION]");
      tafsirText = parts[1].trim();
      mainText = parts[0].trim();
    }

    return { text: mainText, sources, flashcards, tafsir: tafsirText };
  } catch (error) {
    console.error("Research Error:", error);
    return {
      text: "حدث خطأ أثناء معالجة البحث. يرجى التأكد من اتصالك بالإنترنت والمحاولة مرة أخرى.",
      sources: [],
      flashcards: []
    };
  }
};
