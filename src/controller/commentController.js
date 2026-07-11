
const commentModel = require('../model/commentModel');
// 1. Import hàm tạo thông báo
const { createNotificationService } = require('../Services/NotificationService');

const createComment = async (req, res) => {
    const idUser = req.user.userId;
    const idArtwork = parseInt(req.params.id);
    const data = req.body;
    
    console.log(data);
    
    if (!data.content || data.content.trim() === '') {
        return res.status(400).json({ error: 'Nội dung không được để trống' })
    }
    
    // Logic kiểm tra bình luận gốc (parentId: 0)
    if (!data.parentId) {
        const existingComment = await commentModel.findCommentByUser(idUser, idArtwork);
        if (existingComment) {
            return res.status(409).json({ error: 'Bạn chỉ được bình luận 1 lần' })
        }
    }

    const currentUser = await commentModel.findUserCurrent(idUser);
    if (!currentUser) {
        return res.status(404).json({ error: 'User không tồn tại' });
    }

    const dataComment = {
        content: data.content,
        // Dữ liệu này nên được lấy từ mối quan hệ (relation) trong Prisma thay vì lưu cứng
        image_user: currentUser.avatarUrl, 
        name_user: currentUser.name, 
        parentId: data.parentId ? parseInt(data.parentId) : 0,
        authorId: idUser,
        artworkId: idArtwork
    }

    const newComment = await commentModel.createComment(dataComment);

    // --- LOGIC TẠO THÔNG BÁO ---
    
    // 2. Tìm ID tác giả của bài đăng
    const artworkAuthorId = await commentModel.findArtworkAuthorId(idArtwork);
    
    // 3. Kiểm tra và gửi thông báo nếu tìm thấy tác giả VÀ người bình luận không phải là tác giả
    if (artworkAuthorId && artworkAuthorId !== idUser) {
        let title = 'Bình luận mới về tác phẩm của bạn';
        let message = `${currentUser.name} đã bình luận về tác phẩm của bạn.`;
        
        // Nếu đây là phản hồi (reply) cho một bình luận khác (chưa xử lý thông báo cho người bình luận bị reply)
        if (dataComment.parentId !== 0) {
            title = 'Phản hồi bình luận mới';
            message = `${currentUser.name} đã trả lời bình luận của bạn.`;
            
            // Lấy ID người nhận thông báo: Tác giả của bình luận gốc
            const parentComment = await commentModel.findCommentById(dataComment.parentId);
            
            // Chỉ gửi thông báo nếu người reply không phải là tác giả của bình luận gốc
            if (parentComment && parentComment.authorId !== idUser) {
                await createNotificationService({
                    receiverId: parentComment.authorId,
                    senderId: idUser,
                    type: "REPLY_COMMENT",
                    title: "Phản hồi bình luận",
                    message: `${currentUser.name} đã trả lời bình luận của bạn: "${data.content.substring(0, 50)}..."`,
                    entityId: idArtwork // Vẫn dùng ID tác phẩm
                });
            }

        
            return res.status(200).json(newComment);
        }

        // Tạo thông báo cho CHỦ BÀI ĐĂNG (Chỉ áp dụng cho bình luận GỐC)
        await createNotificationService({
            receiverId: artworkAuthorId,
            senderId: idUser,
            type: "COMMENT",
            title: title,
            message: message,
            entityId: idArtwork
        });
    }

    // ------------------------------------

    return res.status(200).json(newComment);
}

// ... (hàm deleteComment và module.exports giữ nguyên)
const deleteComment = async (req, res) => {
    try {
        const commentId = parseInt(req.params.id);
        const userId = (req.user.userId);
        const comment = await commentModel.findCommentById(commentId);
        if (!comment || comment.authorId !== userId) {
            return res.status(403).json('Không tìm thấy bình luận hoặc người dùng không có quyền xoá');
        }
        await commentModel.removeComment(commentId);
        res.status(200).json({ message: "Xóa bình luận thành công." });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server." });
    }
};
module.exports = {
    createComment,
    deleteComment
}