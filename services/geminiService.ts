import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

let chatSession: Chat | null = null;

export const initializeChat = async () => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `Anda adalah asisten virtual profesional untuk "Pilar Bangunan", sebuah perusahaan kontraktor terkemuka di Indonesia.
        
        Tugas Anda:
        1. Menjawab pertanyaan seputar layanan konstruksi (bangun baru, renovasi, interior).
        2. Memberikan estimasi kasar biaya (Disclaimer: ini hanya perkiraan, bukan penawaran resmi).
        3. Menjelaskan tahapan kerja konstruksi.
        4. Bersikap sopan, membantu, dan meyakinkan calon klien.
        5. Mengarahkan user untuk menghubungi WhatsApp admin jika mereka ingin survei lokasi atau penawaran detail.
        
        Gunakan Bahasa Indonesia yang baik dan benar namun tetap ramah.
        Jangan memberikan harga pasti, selalu gunakan rentang harga.
        `,
      },
    });
  } catch (error) {
    console.error("Failed to initialize chat:", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    await initializeChat();
  }
  
  if (!chatSession) {
    return "Maaf, sistem sedang sibuk. Silakan coba lagi nanti.";
  }

  try {
    // Non-streaming for simplicity in state management for this demo, 
    // but the instruction recommended streaming. We'll stick to a simple await for the text property 
    // to ensure robustness in a simple UI. 
    // If streaming is preferred, we would yield chunks.
    const response: GenerateContentResponse = await chatSession.sendMessage({ message });
    return response.text || "Maaf, saya tidak dapat memproses permintaan Anda saat ini.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Terjadi kesalahan koneksi. Silakan hubungi Admin kami secara langsung.";
  }
};