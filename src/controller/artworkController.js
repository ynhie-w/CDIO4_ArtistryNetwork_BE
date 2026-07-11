// File: src/controllers/artwork.controller.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const validateArtwork = require('../validation/validateArtwork');
const artworkModel = require('../model/artworkModel');
const { createNotificationService } = require('../Services/NotificationService');

const { formatArtwork } = require('../utils/artworkFormatter');
const { error } = require('console');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/artworks');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    },
});
// const upload = multer({ storage });
const upload = multer({ storage }).array('imageUrls', 5);
// Lấy tất cả tác phẩm đã duyệt 
// const getApprovedArtworks = async (req, res) => {
//     try {
//         // Lấy ID người dùng từ middleware (nếu có)
//         const loggedInUserId = req.user ? req.user.userId : null;
//         const artworks = await artworkModel.findAllApproved(loggedInUserId);
//         const responseData = artworks.map(art => formatArtwork(art));
//         // Bạn có thể thêm logic để format dữ liệu ở đây nếu cần
//         res.status(200).json(responseData);
//     } catch (error) {
//         res.status(500).json({ message: "Lỗi server khi lấy tác phẩm.", error: error.message });
//     }
// };

const getApprovedArtworks = async (req, res) => {
    try {
        // Lấy các tham số từ query string, ví dụ: /artworks?page=2&sortBy=popular
        const { page, sortBy, categoryId, minPrice, maxPrice } = req.query;
        const loggedInUserId = req.user ? req.user.userId : null;

        // Gọi model với các tùy chọn
        const { artworks, totalPages } = await artworkModel.findAll({
            page,
            sortBy,
            categoryId,
            minPrice,
            maxPrice,
            loggedInUserId
        });

        // Định dạng lại dữ liệu trước khi gửi đi
        const responseData = artworks.map(art => formatArtwork(art, loggedInUserId));

        res.status(200).json({
            artworks: responseData,
            totalPages: totalPages,
            currentPage: parseInt(page) || 1
        });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server khi lấy tác phẩm.", error: error.message });
    }
};

// Lấy// Lấy chi tiết một tác phẩm
const getArtworkById = async (req, res) => {
    try {
        const { id } = req.params;
        const loggedInUserId = req.user ? req.user.userId : null;
        
        // Chắc chắn ID là số nguyên
        const artworkId = parseInt(id);

        // 1. Fetch dữ liệu
        const artwork = await artworkModel.findById(artworkId, loggedInUserId);

        // 2. KIỂM TRA LỖI 404 TRƯỚC
        if (!artwork) {
            return res.status(404).json({ message: "Không tìm thấy tác phẩm." });
        }
        
        // 3. Format dữ liệu chính
        const responseData = formatArtwork(artwork, loggedInUserId);

        // 4. XỬ LÝ COMMENTS VỚI KIỂM TRA AN TOÀN
        // Dùng (artwork.comments || []) để đảm bảo nó luôn là một mảng
        const commentsWithOwnership = (artwork.comments || []).map(comment => ({
            ...comment,
            // Chắc chắn loggedInUserId là số nguyên để so sánh
            isOwner: loggedInUserId && loggedInUserId === comment.authorId 
        }));

        const finnalResponse = {
            ...responseData,
            comments: commentsWithOwnership
        }

        // 5. Trả về kết quả
        res.status(200).json(finnalResponse);
    } catch (error) {
        // QUAN TRỌNG: Thêm console.error để xem lỗi chính xác là gì ở Backend!
        console.error("Lỗi server khi lấy chi tiết tác phẩm:", error); 
        res.status(500).json({ message: "Lỗi server khi lấy chi tiết tác phẩm.", error: error.message });
    }
};

// Tạo tác phẩm mới
const createArtwork = async (req, res) => {
    console.log(req.body);
    const authorId = req.user.userId;
    const imageUrls = req.files || [];
    try {
        const data = req.body;
        const errors = validateArtwork(data, imageUrls);
        if (Object.keys(errors).length > 0) {
            if (imageUrls.length > 0) {
                imageUrls.forEach(image => {
                    fs.unlinkSync(image.path)
                });
            }
            return res.status(400).json(errors);
        }
        data.image = imageUrls ? imageUrls.map(file => file.path) : [];
        data.image = JSON.stringify(data.image);
        const artworkData = ({
            title: data.title,
            description: data.description,
            price: parseFloat(data.price),
            status: 'pending', // Mặc định là chờ duyệt
            imageUrls: data.image,
            dimensions: data.dimensions,
            authorId: authorId,
            categoryId: parseInt(data.categoryId),
        });
        console.log(artworkData);
        const newArtwork = await artworkModel.create(artworkData);
        res.status(201).json(newArtwork);
    } catch (error) {
        imageUrls.forEach(image => {
            fs.unlinkSync(image.path)
        });
        res.status(500).json({ message: "Lỗi server khi tạo tác phẩm.", error: error.message })
    }
};
const updateArtwork = async (req, res) => {
    const newImage = req.files || [];
    const cleanupNewImages = () => {
        if (newImage.length > 0) {
            newImage.forEach(file => fs.unlinkSync(file.path));
        }
    };
    try {
        const data = req.body;
        const artworkId = parseInt(req.params.id);
        const userId = parseInt(req.user.userId);
        const existingArtwork = await artworkModel.existingArtwork(artworkId);

        if (!existingArtwork) {
            cleanupNewImages();
            return res.status(404).json({ error: 'Không tìm thấy artwork' });
        }

        if (existingArtwork.authorId !== userId) {
            cleanupNewImages();
            return res.status(403).json({ error: 'Bạn không có quyền chỉnh sửa artwork này' });
        }

        const error = validateArtwork(data, newImage, true);
        if (Object.keys(error).length > 0) {
            cleanupNewImages();
            return res.status(400).json(error);
        }
        const imageDelete = data.imageDelete ? JSON.parse(data.imageDelete) : [];
        const oldImage = JSON.parse(existingArtwork.imageUrls || '[]');
        if (imageDelete.length > 0) {
            imageDelete.forEach(image => {
                if (fs.existsSync(image)) {
                    fs.unlinkSync(image);
                }
            });
        }
        const remainOldImage = oldImage.filter(image => !imageDelete.includes(image));
        const newImagePaths = newImage ? newImage.map(image => image.path) : [];
        const finalImage = [...remainOldImage, ...newImagePaths];
        if (finalImage.length === 0) {
            return res.status(400).json({ error: 'Tối thiểu là 1 ảnh' });
        }
        if (finalImage.length > 5) {
            return res.status(400).json({ error: 'Tối đa là 5 ảnh' });
        }
        const dataUpdate = {
            title: data.title,
            description: data.description,
            price: parseFloat(data.price),
            status: 'pending',
            imageUrls: JSON.stringify(finalImage),
            dimensions: data.dimensions,
            authorId: userId,
            categoryId: parseInt(data.categoryId),
        }
        const update = await artworkModel.update(artworkId, dataUpdate);
        res.json({ message: 'Cập nhật sản phẩm thành công', artwork: update });
    } catch (error) {
        console.error('Lỗi khi cập nhật artwork');
        if (newImage.length > 0) {
            newImage.forEach(file => fs.unlinkSync(file.path));
        }
        res.status(500).json('Lỗi ở phía server');
    }
}
const removeArtwork = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const userId = parseInt(req.user.userId);
        const artwork = await artworkModel.existingArtwork(id);
        if (!artwork) {
            return res.status(404).json({ error: 'Không tìm thấy tác phẩm' });
        }
        if (artwork.authorId !== userId) {
            return res.status(403).json({ error: 'Bạn không có quyền xoá artwork này' });
        }
        // const imagePath = JSON.parse(artwork.imageUrls || '[]');
        // if (imagePath.length > 0) {
        //     imagePath.forEach((image) => {
        //         try {
        //             if (fs.existsSync(image)) {
        //                 fs.unlinkSync(image);
        //             }
        //         } catch (error) {
        //             console.log('Lỗi khi xoá file ', error);
        //         }
        //     })
        // }
        await artworkModel.remove(id);
        return res.json({ message: 'Xoá thành công' });
    } catch (error) {
        return res.status(500).json({error: 'Lỗi khi xoá tác phẩm ', error})
    }
}
//tìm tác phẩm nổi bật
const getFeaturedArtworks = async (req, res) => {
    try {
        // Lấy ID người dùng từ middleware (nếu có)
        const loggedInUserId = req.user ? req.user.userId : null;
        // console.log('userid ở controller: ', req.user);
        const artworks = await artworkModel.findFeatured(loggedInUserId);

        const responseData = artworks.map(art => formatArtwork(art, loggedInUserId));
        res.status(200).json(responseData);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server." });
    }
};

//tìm tác phẩm mới nhất
const getLatestArtworks = async (req, res) => {
    try {
        // Lấy ID người dùng từ middleware (nếu có)
        const loggedInUserId = req.user ? req.user.userId : null;
        const artworks = await artworkModel.findLatest(loggedInUserId);
        const responseData = artworks.map(art => formatArtwork(art, loggedInUserId));
        res.status(200).json(responseData);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server." });
    }
};
//admin
// Lấy danh sách các tác phẩm đang chờ duyệt
const getPendingArtworks = async (req, res) => {
    try {
        // Nếu muốn lọc theo query ?status=..., có thể dùng req.query.status
        const { status } = req.query; 
        const artworks = await artworkModel.findByStatus(status); // Nếu status undefined => lấy tất cả
        res.status(200).json(artworks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Lỗi server." });
    }
};
// Duyệt một tác phẩm
const approveArtwork = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const adminId = req.user.userId; // ID của Admin là người gửi thông báo
        
        // 1. Lấy thông tin bài đăng trước khi duyệt để tìm tác giả
        const artwork = await artworkModel.existingArtwork(id);
        if (!artwork) {
            return res.status(404).json({ message: "Không tìm thấy tác phẩm." });
        }

        // 2. Cập nhật trạng thái
        await artworkModel.updateStatus(id, 'approved');

        // --- BƯỚC TẠO THÔNG BÁO ---
        await createNotificationService({
            receiverId: artwork.authorId, // Tác giả là người nhận
            senderId: adminId,            // Admin là người gửi
            type: "POST_APPROVED",        // Loại thông báo: Duyệt bài
            title: "Tác phẩm đã được phê duyệt",
            message: `Tác phẩm "${artwork.title}" của bạn đã được duyệt và hiển thị công khai.`,
            entityId: id                  // ID của tác phẩm
        });
        // -------------------------

        res.status(200).json({ message: "Tác phẩm đã được phê duyệt." });
    } catch (error) {
        console.error("Lỗi khi duyệt tác phẩm:", error);
        res.status(500).json({ message: "Lỗi server." });
    }
};

// Từ chối một tác phẩm
const rejectArtwork = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const adminId = req.user.userId; // ID của Admin là người gửi thông báo
        
        // 1. Lấy thông tin bài đăng trước khi từ chối
        const artwork = await artworkModel.existingArtwork(id);
        if (!artwork) {
            return res.status(404).json({ message: "Không tìm thấy tác phẩm." });
        }

        // 2. Cập nhật trạng thái
        await artworkModel.updateStatus(id, 'rejected');

        // --- BƯỚC TẠO THÔNG BÁO ---
        await createNotificationService({
            receiverId: artwork.authorId, // Tác giả là người nhận
            senderId: adminId,            // Admin là người gửi
            type: "POST_REJECTED",        // Loại thông báo: Từ chối bài
            title: "Tác phẩm bị từ chối",
            message: `Tác phẩm "${artwork.title}" của bạn đã bị từ chối. Vui lòng kiểm tra lại nội dung.`,
            entityId: id                  // ID của tác phẩm
        });
        // -------------------------

        res.status(200).json({ message: "Tác phẩm đã bị từ chối." });
    } catch (error) {
        console.error("Lỗi khi từ chối tác phẩm:", error);
        res.status(500).json({ message: "Lỗi server." });
    }
};

//cập nhật lượt xem cho tác phẩm
const handleViewCount = async (req, res) => {
    try {
        const { id } = req.params;
        await artworkModel.incrementViewCount(id);
        res.status(200).json({ success: true });
    } catch (error) {
        console.error("Lỗi khi tăng lượt xem:", error);
        res.status(500).json({ message: "Lỗi server." });
    }
};
// Xử lý việc thêm/sửa reaction
const handleReaction = async (req, res) => {
    try {
        const artworkId = parseInt(req.params.id); // Chắc chắn là số nguyên
        const userId = req.user.userId;

        const { reactionType } = req.body; // vd: 'like', 'love'
        
        // 1. Tìm ID của loại reaction từ tên
        const reactionTypeRecord = await artworkModel.findReaction(reactionType);
        if (!reactionTypeRecord) {
            return res.status(400).json({ message: "Loại reaction không hợp lệ." });
        }

        // 2. Thêm hoặc cập nhật reaction
        await artworkModel.upsertReaction(userId, artworkId, reactionTypeRecord.id);

        // --- BƯỚC TẠO THÔNG BÁO ---
        // 3. Lấy thông tin bài đăng để tìm Tác giả (người nhận)
        const artwork = await artworkModel.existingArtwork(artworkId);
        
        // 4. Kiểm tra và gửi thông báo nếu người reaction không phải là tác giả bài đăng
        if (artwork && artwork.authorId !== userId) {
            // Lấy thông tin người reaction (sender) để hiển thị tên trong thông báo
            // Giả định bạn có một hàm userModel.getUserById(userId) hoặc lấy từ req.user.username/name
            const senderName = req.user.username || 'Ai đó'; // Sử dụng tên từ token hoặc giá trị mặc định

            await createNotificationService({
                receiverId: artwork.authorId, // Tác giả bài đăng là người nhận
                senderId: userId,             // Người reaction là người gửi
                type: "REACTION",             // Loại thông báo: REACTION
                title: `Cảm xúc mới: ${reactionTypeRecord.name.toUpperCase()}`,
                message: `${senderName} vừa bày tỏ cảm xúc ${reactionTypeRecord.name} với tác phẩm của bạn: "${artwork.title}"`,
                entityId: artworkId           // ID của tác phẩm
            });
        }
        // -------------------------
        
        res.status(200).json({ message: "Cập nhật cảm xúc thành công." });

    } catch (error) {
        console.error("Lỗi khi xử lý reaction:", error);
        res.status(500).json({ message: "Lỗi server." });
    }
};

// Xử lý việc bỏ reaction
const removeReaction = async (req, res) => {
    try {
        const artworkId = req.params.id;
        const userId = req.user.userId;

        await artworkModel.deleteReaction(userId, artworkId);
        res.status(200).json({ message: "Đã bỏ cảm xúc." });
    } catch (error) {
        // Bắt lỗi nếu người dùng cố xóa reaction không tồn tại
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Bạn chưa có cảm xúc nào với tác phẩm này." });
        }
        res.status(500).json({ message: "Lỗi server." });
    }
    
};
// const searchArtworks = async (req, res) => {
//     try {
//         const query = req.query.q || '';         // Chuỗi tìm kiếm từ query param
//         const page = req.query.page || 1;       // Trang hiện tại
//         const loggedInUserId = req.user?.id;    // Lấy userId nếu user đã login (middleware auth)

//         // Gọi hàm model
//         const result = await Artwork.searchArtworks(query, { page, loggedInUserId });

//         // Trả dữ liệu về client
//         res.json(result);
//     } catch (error) {
//         console.error('Lỗi tìm kiếm tác phẩm:', error);
//         res.status(500).json({ message: 'Lỗi tìm kiếm tác phẩm', error: error.message });
//     }
// };
const searchArtworks = async (req, res) => {
    try {
        // --- ĐÃ SỬA LỖI: Lấy tham số 'query' thay vì 'q' ---
        // Nếu URL là ?query=oke, phải dùng req.query.query
        const query = req.query.query || '';     // <<<< ĐÂY LÀ DÒNG BẠN CẦN SỬA
        // Hoặc nếu bạn muốn dùng 'q' thì phải gọi URL là ?q=oke
        
        const page = req.query.page || 1;       
        const loggedInUserId = req.user?.userId;

        // Gọi hàm model (sử dụng artworkModel)
        const result = await artworkModel.searchArtworks(query, { page, loggedInUserId });

        // Định dạng lại dữ liệu trước khi gửi đi
        const formattedArtworks = result.artworks.map(art => formatArtwork(art, loggedInUserId));

        // Trả dữ liệu về client
        res.json({
            artworks: formattedArtworks,
            totalPages: result.totalPages,
            currentPage: parseInt(page)
        });
    } catch (error) {
        console.error('Lỗi tìm kiếm tác phẩm:', error);
        res.status(500).json({ message: 'Lỗi tìm kiếm tác phẩm', error: error.message });
    }
};
module.exports = {
    upload,
    updateArtwork,
    removeArtwork,
    getApprovedArtworks,
    getArtworkById,
    getLatestArtworks,
    getFeaturedArtworks,
    createArtwork,
    getPendingArtworks,
    approveArtwork,
    rejectArtwork,
    handleReaction,
    removeReaction,
    handleViewCount,
    searchArtworks
};