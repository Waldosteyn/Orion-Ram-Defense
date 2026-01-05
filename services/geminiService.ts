
import { GoogleGenAI, Modality } from "@google/genai";
import { ScanResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Deep Forensic Analysis using Gemini 3 Pro
 */
export const analyzeScanResults = async (results: ScanResult) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Analyze this RAM memory scan for rootkit activity: ${JSON.stringify(results)}`,
      config: {
        systemInstruction: `You are ORION, a world-class kernel memory forensics expert. 
        Your goal is to analyze scan results (Cross-view processes, SSDT hooks, and malfind regions) and explain the threat to the user.
        
        Focus on:
        1. Explaining what the SSDT hooks might be hiding.
        2. Explaining why unlinked processes (visible in RAM but not System API) are dangerous.
        3. Identifying the likely rootkit family or technique (e.g., DKOM, SSDT Inline Hooking).
        4. Provide a clear 'Verdict' and 'Remediation Step'.
        
        Keep your tone professional, authoritative, and concise. Use Markdown for formatting.`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Error: Unable to connect to Orion Neural Processor for deep analysis.";
  }
};

/**
 * Fast Heuristic Assessment using Gemini 3 Flash
 */
export const fastHeuristicAssessment = async (results: ScanResult) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Quick summary of these threats: ${JSON.stringify(results.processes.filter(p => !p.visibleInSystem))}`,
      config: {
        systemInstruction: "You are a speed-focused forensic triage bot. Provide a 2-sentence summary of the detected anomalies only.",
      }
    });
    return response.text;
  } catch (e) {
    return "Error connecting to triage engine.";
  }
};

export const generateSpeech = async (text: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Speak this as Orion the forensic agent: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Zephyr' },
          },
        },
      },
    });

    const audioData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return audioData;
  } catch (error) {
    console.error("Speech Generation Error:", error);
    return null;
  }
};
