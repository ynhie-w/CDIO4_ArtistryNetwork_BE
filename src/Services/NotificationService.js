// SỬ DỤNG INSTANCE PRISMA DUY NHẤT TỪ CONFIG
const prisma = require('../config/prisma'); 

const createNotificationService = async ({ 
    receiverId, 
    senderId, 
    type, 
    title, 
    message, 
    entityId 
}) => {
    try {
        // Khai báo và khởi tạo notificationData
        const notificationData = {
            receiverId: Number(receiverId),
            senderId: Number(senderId),
            type: type,
            title: title,
            message: message,
        };

        if (entityId !== undefined && entityId !== null) {
            notificationData.entityId = Number(entityId);
        }
        
        // Gọi prisma.notification.create(). Biến 'prisma' đảm bảo đã được định nghĩa.
        return await prisma.notification.create({
            data: notificationData,
        });

    } catch (error) {
        console.error("❌ Lỗi khi tạo thông báo:", error);
        return null;
    }
};

module.exports = { createNotificationService };