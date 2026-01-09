
import { GoogleGenAI, Type } from "@google/genai";
import { OSTGenerationRequest, OSTGenerationResponse } from "../types";

export const generateOST = async (request: OSTGenerationRequest): Promise<OSTGenerationResponse> => {
  const savedKey = localStorage.getItem('GEMINI_API_KEY');
  const apiKey = savedKey || process.env.API_KEY || '';
  
  const ai = new GoogleGenAI({ apiKey });
  
  const finalMood = request.mood === 'Tùy chỉnh thể loại' ? request.customMood : request.mood;
  
  const prompt = `
    Đóng vai là một Nhà soạn nhạc Phim chuyên nghiệp và chuyên gia Suno AI.
    Phân tích kịch bản phim ngắn sau đây và tạo cấu hình OST.
    
    Kịch bản: "${request.script}"
    Thời lượng mong muốn: ${request.duration}
    Tâm trạng/Thể loại: ${finalMood}
    Loại: ${request.hasLyrics ? 'Bài hát có lời' : 'Nhạc không lời (Instrumental)'}

    Cung cấp kết quả dưới định dạng JSON (với các nội dung văn bản bằng tiếng Việt chuẩn Unicode dựng sẵn):
    1. title: Một tiêu đề phù hợp cho bản nhạc.
    2. styleTags: Danh sách các thẻ phong cách (style tags) tương thích với Suno AI (phân cách bằng dấu phẩy, ví dụ: "Cinematic, Epic Orchestral, Emotional, 80bpm"). Sử dụng thuật ngữ âm nhạc tiếng Anh.
    3. musicalStructure: Phác thảo ngắn gọn về cách âm nhạc phát triển (ví dụ: Mở đầu -> Cao trào -> Kết thúc).
    4. lyrics: (Quan trọng) Nếu có lời, hãy viết lời bài hát trình bày theo kiểu thơ/nhạc, BẮT BUỘC XUỐNG DÒNG SAU MỖI CÂU. Sử dụng các thẻ [Intro], [Verse], [Chorus], [Outro] rõ ràng. Nếu không có lời, trả về null.
    5. explanation: Giải thích tại sao các lựa chọn âm nhạc này phù hợp (bằng tiếng Việt).
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          styleTags: { type: Type.STRING },
          musicalStructure: { type: Type.STRING },
          lyrics: { type: Type.STRING, nullable: true },
          explanation: { type: Type.STRING }
        },
        required: ["title", "styleTags", "musicalStructure", "explanation"]
      }
    }
  });

  return JSON.parse(response.text) as OSTGenerationResponse;
};
