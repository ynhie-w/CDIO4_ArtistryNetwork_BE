
const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const model = "gemini-2.5-flash";

const systemInstructionSQL = `
Bạn là một trợ lý thông minh chuyên dịch ngôn ngữ tự nhiên tiếng Việt thành câu lệnh MySQL.
    Chỉ trả lời bằng MỘT câu lệnh SQL, KHÔNG thêm bất kỳ giải thích, Markdown (như \`\`\`), hay văn bản nào khác.
    
    SCHEMA CƠ SỞ DỮ LIỆU:
    - Bảng 'artwork' (tác phẩm): (id INT, title TEXT, price DOUBLE, status VARCHAR, authorId INT, categoryId INT, views INT)
    - Bảng 'user' (người dùng): (id INT, name VARCHAR, email VARCHAR, roleId INT)
    - Bảng 'category' (thể loại): (id INT, name VARCHAR)
    - Bảng 'comment' (bình luận): (id INT, content VARCHAR, artworkId INT, authorId INT)

    Yêu cầu:
    1. Khi người dùng hỏi về số lượng, hãy dùng hàm COUNT(*).
    2. Chỉ sử dụng các bảng và cột đã được định nghĩa.
    3. Tên bảng LUÔN LUÔN là số ít: 'artwork', 'user', 'category'.
`;

async function generateSqlQuery(question) {
    const response = await ai.models.generateContent({
        model: model,
        contents: [{ role: "user", parts: [{ text: question }] }],
        config: {
            systemInstruction: systemInstructionSQL,
            temperature: 0.0,
        },
    });

    return response.text.trim();
}


async function generateFinalAnswer(question, sqlResult) {
    const prompt = `
        Người dùng đã hỏi: "${question}"
        Dữ liệu đã truy xuất từ cơ sở dữ liệu (MySQL) là: ${JSON.stringify(sqlResult)}

        Bạn phải tạo ra một đối tượng JSON duy nhất để đáp lại. KHÔNG trả lời bằng văn bản thuần.

        Nếu dữ liệu truy xuất là chi tiết TÁC PHẨM NGHỆ THUẬT (artwork), hãy trả về JSON theo định dạng sau:
        {
          "type": "artwork_card",
          "title": "Tác phẩm [title]",
          "text": "Đây là chi tiết...",
          "data": {
            "title": "[title]",
            "price": "[price] VND",
            "url": "/artwork/[id]",
            "imageUrl": "[public/uploads/artworks/imageUrl.png - Lấy URL hình ảnh ĐẦU TIÊN từ mảng imageUrls]" 
          }
        }
        
        Nếu dữ liệu là số lượng, thống kê, hoặc không liên quan đến tác phẩm, trả về:
        {
          "type": "text",
          "answer": "Câu trả lời thân thiện của Art Bot"
        }
    `;

    // Cần gọi API với cấu hình JSON output nếu mô hình hỗ trợ, hoặc dựa vào Prompt mạnh mẽ
    const response = await ai.models.generateContent({
        model: model,
        contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    return response.text; 
}

module.exports = {
    generateSqlQuery,
    generateFinalAnswer
};