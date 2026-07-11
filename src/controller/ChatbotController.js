// src/controllers/ChatbotController.js
const { generateSqlQuery, generateFinalAnswer } = require('../services/ChatbotService');

module.exports = ({ prisma }) => {
    
    async function chat(req, res) {
        const userQuestion = req.body.question;
        if (!userQuestion) {
            return res.status(400).json({ error: 'Missing question in request body.' });
        }
        
        // KHAI BÁO BIẾN TRƯỚC VÀ TRUYỀN NÓ
        let sqlQuery = ''; 
        let rows = []; 

        try {
            // 1. Dùng AI tạo SQL
            sqlQuery = await generateSqlQuery(userQuestion); 

            // 2. THỰC THI TRUY VẤN DATABASE BẰNG PRISMA
            rows = await prisma.$queryRawUnsafe(sqlQuery);
        
            // 3. Truyền kết quả (rows) và câu hỏi gốc cho AI để tạo chuỗi JSON
            const rawJsonString = await generateFinalAnswer(userQuestion, rows);
        
            // 4. LÀM SẠCH VÀ PHÂN TÍCH CHUỖI JSON (Fix lỗi '`')
            let cleanJsonString = rawJsonString.trim();
            if (cleanJsonString.startsWith('```')) {
                cleanJsonString = cleanJsonString.substring(cleanJsonString.indexOf('\n') + 1);
            }
            if (cleanJsonString.endsWith('```')) {
                cleanJsonString = cleanJsonString.substring(0, cleanJsonString.lastIndexOf('```'));
            }
            
            const parsedData = JSON.parse(cleanJsonString);
        
            // 5. NẾU LÀ ARTWORK CARD, XỬ LÝ URL HÌNH ẢNH
            if (parsedData.type === 'artwork_card' && parsedData.data && rows && rows.length > 0) {
                 // Dữ liệu imageUrls là chuỗi JSON trong MySQL, cần parse lại
                 const imageUrls = JSON.parse(rows[0].imageUrls); 
                 
                 // Lấy URL đầu tiên và chuẩn hóa (thay \ thành /)
                 const publicUrl = imageUrls[0].replace(/\\/g, '/'); 
                 
                 // Gán URL công khai đầy đủ
                 parsedData.data.imageUrl = `http://localhost:3000/${publicUrl}`;
            }

            // 6. TRẢ VỀ ĐỐI TƯỢNG JSON ĐÃ XỬ LÝ
            // Ghi nhớ: Frontend cần structuredResponse
            res.json({ structuredResponse: parsedData, sqlExecuted: sqlQuery, dbResult: rows });
        } catch (error) {
            console.error('Chatbot processing error:', error);
            res.status(500).json({ 
                error: 'Lỗi trong quá trình xử lý Chatbot.', 
                details: error.message 
            });
        }
    }

    return { chat }; 
};