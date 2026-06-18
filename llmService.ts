import { TranslationResult } from "./types";

export const translatePoem = async (
  poemText: string, 
  methodDescription: string, 
  targetLanguage: string
): Promise<TranslationResult> => {
  // Use environment variables for the generic LLM service
  const apiKey = import.meta.env.VITE_LLM_API_KEY;
  const baseUrl = import.meta.env.VITE_LLM_BASE_URL || "https://openrouter.ai/api/v1/chat/completions";
  const model = import.meta.env.VITE_LLM_MODEL || "google/gemini-2.5-flash";

  const prompt = `
    You are an expert scholar of Classical Chinese poetry and the Xuanji Tu (Star Gauge).
    
    Task: Translate and interpret the following character sequence extracted from the Xuanji Tu.
    
    Target Language: ${targetLanguage}
    Reading Method Used: ${methodDescription}
    Classical Chinese Text: ${poemText}

    Requirements:
    1. Provide a poetic translation in ${targetLanguage} that captures the emotion (longing, grief, loyalty).
    2. Provide the Pinyin (or phonetic equivalent if not applicable).
    3. Provide a brief analysis of the meaning (Scholar's Notes). 
       CRITICAL: The Scholar's Notes MUST be written entirely in ${targetLanguage}.

    Return the result in strictly valid JSON format matching this schema:
    {
      "translation": "The poetic translation in ${targetLanguage}",
      "pinyin": "The phonetic reading",
      "notes": "Brief scholar notes in ${targetLanguage}"
    }
  `;

  try {
    if (!apiKey) {
      throw new Error("Missing VITE_LLM_API_KEY environment variable");
    }

    const response = await fetch(baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model,
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
      throw new Error(`LLM API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error("No response content from LLM");
    }
    
    const json = JSON.parse(content);

    return {
      original: poemText,
      translation: json.translation || "Translation unavailable.",
      pinyin: json.pinyin || "",
      notes: json.notes || "No notes provided.",
    };
  } catch (error) {
    console.error("LLM Translation Error:", error);
    return {
      original: poemText,
      translation: "Translation service temporarily unavailable.",
      pinyin: "",
      notes: "Please check your LLM API configuration or connection.",
    };
  }
};
