// File: src/models/artwork.model.js
const { PrismaClient } = require('../generated/client');
const prisma = new PrismaClient();

const PAGE_SIZE = 12; // Số lượng tác phẩm trên mỗi trang

const findAll = async (options = {}) => {
    const { page = 1, sortBy = 'newest', categoryId, minPrice, maxPrice, loggedInUserId } = options;

    // --- Xây dựng các điều kiện truy vấn ---
    const whereClause = { status: 'approved' };
    if (categoryId) {
        whereClause.categoryId = parseInt(categoryId);
    }

    // Thêm điều kiện lọc theo khoảng giá
    if (minPrice || maxPrice) {
        whereClause.price = {};
        if (minPrice) {
            whereClause.price.gte = parseFloat(minPrice); // gte = Greater than or equal
        }
        if (maxPrice) {
            whereClause.price.lte = parseFloat(maxPrice); // lte = Less than or equal
        }
    }
    const orderByClause = (sortBy === 'popular') ? { reactions: { _count: 'desc' } } : { createdAt: 'desc' };
    const skip = (parseInt(page) - 1) * PAGE_SIZE;
    const take = PAGE_SIZE;

    // --- Thực hiện 2 truy vấn song song để tối ưu ---
    const [artworks, totalArtworks] = await prisma.$transaction([
        // 1. Lấy danh sách tác phẩm theo trang
        prisma.artwork.findMany({
            where: whereClause,
            orderBy: orderByClause,
            skip: skip,
            take: take,
            include: {
                author: { select: { id: true, name: true, avatarUrl: true } },
                _count: { select: { reactions: true, comments: true } },
                reactions: {
                    where: { userId: loggedInUserId || -1 },
                    include: { reactionType: true }
                }
            }
        }),
        // 2. Đếm tổng số tác phẩm khớp với bộ lọc
        prisma.artwork.count({ where: whereClause })
    ]);

    const totalPages = Math.ceil(totalArtworks / PAGE_SIZE);

    return { artworks, totalPages };
};


const findById = (id, loggedInUserId) => {
    // 1. SỬ DỤNG findFirst (Vì bạn cần logic OR phức tạp)
    return prisma.artwork.findFirst({
        where: {
            // 2. CHUYỂN id TỪ PARAM SANG INTEGER
            id: parseInt(id), 
            
            // 3. TẠO ĐIỀU KIỆN ẨN/DUYỆT
            OR: [
                // Nếu người dùng hiện tại là tác giả, cho phép xem (bỏ qua status)
                { authorId: loggedInUserId ? loggedInUserId : undefined }, 
                // Hoặc nếu tác phẩm đã được duyệt
                { status: "approved" } 
            ]
        },
        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                    avatarUrl: true,
                    email: true
                }
            },
            comments: {
                orderBy: {
                    createdAt: "desc"
                }
            },
            _count: {
                select: {
                    reactions: true,
                    comments: true
                }
            },
            reactions: {
                // 4. SỬ DỤNG loggedInUserId ĐỂ LỌC USER REACTION
                where: {
                    userId: loggedInUserId ? loggedInUserId : -1 // -1 là giá trị không tồn tại
                },
                include: {
                    reactionType: true
                }
            }
        }
    });
};

//Kiểm tra tác phẩm có tồn tại
const existingArtwork = (id) => {
    return prisma.artwork.findUnique({ where: { id } })
}

const create = (data) => {
    return prisma.artwork.create({ data });
};

const update = (id, data) => {
    return prisma.artwork.update({
        where: { id: parseInt(id) },
        data
    });
};

const remove = (id) => {
    return prisma.artwork.update({
        where: { id: parseInt(id) },
        data: { status: 'deleted' }
    });
};

//tìm tác phẩm nổi bật
const findFeatured = (loggedInUserId) => {
    return prisma.artwork.findMany({
        where: { status: 'approved' },
        orderBy: { createdAt: 'desc' },
        take: 5, // Chỉ lấy 5 tác phẩm
        include: {
            author: { select: { id: true, name: true, avatarUrl: true } },
            _count: {
                select: { reactions: true, comments: true }
            },
            reactions: {
                // Chỉ lấy reaction của user này
                where: { userId: loggedInUserId || -1 }, // Dùng -1 để không bao giờ khớp nếu user là khách
                include: { reactionType: true } // Lấy cả tên của reaction
            }
        }
    });
};

//tìm tác phẩm mới nhất
const findLatest = (loggedInUserId) => {
    return prisma.artwork.findMany({
        where: { status: 'approved' },
        orderBy: { createdAt: 'desc' },
        take: 5, // Chỉ lấy 5 tác phẩm
        include: {
            author: { select: { id: true, name: true, avatarUrl: true } },
            _count: { // <<< BỔ SUNG
                select: { reactions: true, comments: true }
            },
            reactions: {
                // Chỉ lấy reaction của user này
                where: { userId: loggedInUserId || -1 }, // Dùng -1 để không bao giờ khớp nếu user là khách
                include: { reactionType: true } // Lấy cả tên của reaction
            }
        }
    });
};
//admin 
//admin tìm các tác phẩm ở trạng thái chờ duêtj
const findByStatus = (status) => {
     return prisma.artwork.findMany({
        where: status ? { status } : {}, // nếu status không có thì lấy tất cả
        orderBy: { createdAt: 'asc' },
        include: {
            author: { select: { id: true, name: true } }
        }
    });
};
//api duyệt haowcj từ chối
const updateStatus = (id, status) => {
    return prisma.artwork.update({
        where: { id: parseInt(id) },
        data: { status }
    });
};


//Tăng lượt xem
const incrementViewCount = (id) => {
    return prisma.artwork.update({
        where: { id: parseInt(id) },
        data: {
            views: {
                increment: 1 // hàm có sẵn của Prisma để tăng giá trị
            }
        }
    });
};

//kiểm tra xem loại reaction này có trong database không
const findReaction = (nameReaction) => {
    return prisma.reactionType.findUnique({ where: { name: nameReaction } })
}
// Thêm hoặc cập nhật một reaction
const upsertReaction = (userId, artworkId, reactionTypeId) => {
    return prisma.reaction.upsert({
        where: {
            userId_artworkId: { // Dùng khóa kết hợp
                userId: userId,
                artworkId: parseInt(artworkId)
            }
        },
        update: { // Nếu đã có reaction rồi thì chỉ cập nhật loại reaction
            reactionTypeId: reactionTypeId
        },
        create: { // Nếu chưa có thì tạo mới
            userId: userId,
            artworkId: parseInt(artworkId),
            reactionTypeId: reactionTypeId
        }
    });
};

// Xóa một reaction
const deleteReaction = (userId, artworkId) => {
    return prisma.reaction.delete({
        where: {
            userId_artworkId: {
                userId: userId,
                artworkId: parseInt(artworkId)
            }
        }
    });
};

///08/12/2025
// Tìm kiếm tác phẩm theo nội dung
const searchArtworks = async (query, options = {}) => {
    const { page = 1, sortBy = 'newest', loggedInUserId } = options;

    if (!query || query.trim() === '') {
        return { artworks: [], totalPages: 0 };
    }

    // --- TÁI CẤU TRÚC: Tách logic tìm kiếm ---
    const searchConditions = {
        OR: [
            // 1. Tìm kiếm theo Tiêu đề
            { title: { contains: query } }, // <--- BỎ mode: 'insensitive'
            // 2. Tìm kiếm theo Mô tả
            { description: { contains: query } }, // <--- BỎ mode: 'insensitive'
            // 3. Tìm kiếm theo Tên Tác giả (Quan hệ Author)
            { author: { name: { contains: query } } } // <--- BỎ mode: 'insensitive'
        ]
    };
    
    // --- KẾT HỢP CÁC ĐIỀU KIỆN ---
    const whereClause = {
        status: 'approved', // Bắt buộc: Tác phẩm đã được duyệt
        ...searchConditions // Áp dụng các điều kiện tìm kiếm đa trường
    };
    // ------------------------------------

    const skip = (parseInt(page) - 1) * PAGE_SIZE;
    const take = PAGE_SIZE;

    const orderByClause = (sortBy === 'popular') ? { reactions: { _count: 'desc' } } : { createdAt: 'desc' };

    const [artworks, totalArtworks] = await prisma.$transaction([
        prisma.artwork.findMany({
            where: whereClause,
            orderBy: orderByClause,
            skip,
            take,
            include: {
                author: { select: { id: true, name: true, avatarUrl: true } },
                _count: { select: { reactions: true, comments: true } },
                reactions: {
                    where: { userId: loggedInUserId || -1 },
                    include: { reactionType: true }
                }
            }
        }),
        prisma.artwork.count({ where: whereClause })
    ]);

    const totalPages = Math.ceil(totalArtworks / PAGE_SIZE);

    return { artworks, totalPages };
};


module.exports = {
    findAll,
    findById,
    create,
    existingArtwork,
    update,
    remove,
    findFeatured,
    findLatest,
    findByStatus,
    updateStatus,
    upsertReaction,
    deleteReaction,
    findReaction,
    incrementViewCount,
    searchArtworks,
    incrementViewCount
};