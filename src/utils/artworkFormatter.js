// File: src/utils/artworkFormatter.js

function formatArtwork(artwork, loggedInUserId) {
    // Nếu đối tượng artwork bị null (lỗi 404 đã được xử lý ở controller, nhưng phòng ngừa)
    if (!artwork) return null; 
    
    // Tách mảng reactions và các thông tin còn lại
    // SỬA LỖI: Cung cấp giá trị mặc định là mảng rỗng cho reactions nếu nó bị thiếu/null
    const { reactions = [], ...restOfArt } = artwork; 
    
    const isOwner = loggedInUserId === artwork.authorId;
    
    // Tìm reaction của người dùng hiện tại (nếu có)
    // Giả định: Trường reactions chỉ chứa reaction của loggedInUserId (theo cách query của Model)
    const userReaction = reactions.length > 0 ? reactions[0].reactionType.name : null;
    
    return {
        ...restOfArt,
        // userReaction đã được định nghĩa an toàn
        userReaction: userReaction, 
        isOwner: isOwner
    };
}

module.exports = {
    formatArtwork,
};