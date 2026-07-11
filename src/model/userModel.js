const bcryptjs = require('bcryptjs');
const { PrismaClient } = require('../generated/client');
const prisma = new PrismaClient();

const nodemailer = require('nodemailer'); 


const EMAIL_USER = process.env.EMAIL_USER || 'yennhi.3h@gmail.com';
const EMAIL_PASS = process.env.EMAIL_PASS || 'dmek oics lrjn jbex'; 

// Khởi tạo Transporter
const transporter = nodemailer.createTransport({
    service: 'gmail', 
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
    },
});

const createUser = async (data) => {
    console.log("Dữ liệu client là: ", data);
    return prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: data.password,
            avatarUrl: data.avatar,
            roleId: data.roleId
        }
    });
}
const checkEmail = async (data) => {
    let existingUser;
    if (!data.id) {
        existingUser = await prisma.user.findFirst({
            where: {
                email: data.email
            },
        });
    } else {
        existingUser = await prisma.user.findFirst({
            where: {
                email: data.email,
                id: { not: data.id }
            },
        });
    }

    const errors = {};
    if (existingUser) {
        errors.email = 'email đã tồn tại';
    }
    return errors;
}
const checkLoginUser = async (data) => {
    const errors = {};

    // ======== VALIDATE EMAIL FORMAT ========
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        errors.email = 'Email không hợp lệ';
        return { errors };
    }

    // ======== CHECK EMAIL EXIST ========
    const existingUser = await prisma.user.findFirst({
        where: { email: data.email },
    });

    if (!existingUser) {
        return { message: 'Email không tồn tại' };
    }

    // ======== CHECK PASSWORD ========
    const passwordMatch = await bcryptjs.compare(data.password, existingUser.password);

    if (!passwordMatch) {
        return { message: 'Mật khẩu không chính xác' };
    }

    // ======== SUCCESS ========
    return { user: existingUser };
};

const getUserById = async (id) => {
    return await prisma.user.findUnique({
        where: { id: parseInt(id) },
        include: {
            role: true,
            artworks: true,
            comments: true,
            reactions: true,
            following: true,
            followers: true,
            sentMessages: true,
            receivedMessages: true
        }
    });
}

const findById = (id) => {
    return prisma.user.findUnique({
        where: { id: parseInt(id) },
        select: {
            id: true,
            name: true,
            email: true,
            avatarUrl: true,
            coverPhotoUrl: true,
            bio: true,
        }
    });
};

const updateProfile = (id, data) => {
    return prisma.user.update({
        where: { id: parseInt(id) },
        data: data 
    });
};

//Láy thông tin cơ bản của user
const findBasicProfileById = async (id, loggedInUserId) => {
    const profileId = parseInt(id);
    const loggedInId = loggedInUserId ? parseInt(loggedInUserId) : null;
    
    const [profileUser, followCheck] = await Promise.all([
        prisma.user.findUnique({
            where: { id: profileId },
            select: { id: true, name: true, avatarUrl: true, bio: true, coverPhotoUrl: true }
        }),
        // Kiểm tra xem loggedInUser có đang follow profileId không
        loggedInId ? prisma.follows.count({
            where: {
                followerId: loggedInId,
                followingId: profileId,
            }
        }) : 0
    ]);
    if (!profileUser) return null;
    
    return {
        ...profileUser,
        isFollowing: followCheck > 0
    };
};

//thống kê
const getStatsById = async (id) => {
    const userId = parseInt(id);

    const [artworkCount, followersCount, followingCount] = await Promise.all([
        // Đếm số tác phẩm đã duyệt
        prisma.artwork.count({
            where: { authorId: userId, status: 'approved' }
        }),
        // Đếm số người theo dõi mình
        prisma.follows.count({
            where: { followingId: userId }
        }),
        // Đếm số người mình đang theo dõi
        prisma.follows.count({
            where: { followerId: userId }
        })
    ]);

    return {
        artworks: artworkCount,
        followers: followersCount,
        following: followingCount
    };
};
//lấy tác phẩm đã được duyệt
const findApprovedArtworksByAuthor = (authorId, loggedInUserId) => {
    const loggedInId = loggedInUserId ? parseInt(loggedInUserId) : -1;

    return prisma.artwork.findMany({
        where: {
            authorId: parseInt(authorId),
            status: 'approved'
        },
        orderBy: { createdAt: 'desc' },

        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                    avatarUrl: true
                }
            },
            _count: {
                select: {
                    reactions: true, // Đếm số lượng reactions
                    comments: true  // Đếm số lượng comments
                }
            },
            reactions: {
                // Chỉ lấy reaction của user này
                where: { userId: loggedInId }, 
                include: { reactionType: true } // Lấy cả tên của reaction
            }
        }
    });
};
const findNonPublicArtworksByAuthor = (authorId) => {
    return prisma.artwork.findMany({
        where: {
            authorId: parseInt(authorId),
            status: { in: ['draft', 'pending', 'rejected', 'deleted'] }
        },
        orderBy: { updatedAt: 'desc' }
    });
};
const follow = (followerId, followingId) => {
    return prisma.follows.create({
        data: { followerId, followingId }
    });
};

const unfollow = (followerId, followingId) => {
    return prisma.follows.delete({
        where: {
            followerId_followingId: { followerId, followingId }
        }
    });
};

// --- ADMIN FUNCTIONS ---

const getAllUsers = async ({ search, roleId}) => {
    let where = {};
    
    if (search) {
        where.OR = [
            { name: { contains: search, mode: 'insensitive' } },
            { email: { contains: search, mode: 'insensitive' } }
        ];
    }

    if (roleId) where.roleId = parseInt(roleId);

    return prisma.user.findMany({
        where,
        select: {
            id: true,
            name: true,
            email: true,             
            createdAt: true,
            role: { select: { id: true, name: true } },
            _count: { select: { artworks: true } }
        },
        orderBy: { createdAt: 'desc' }
    });
};

const updateUserByAdmin = async (id, data) => {
    const userId = parseInt(id);
    const cleanData = Object.fromEntries(
        Object.entries(data).filter(([_, v]) => v !== undefined)
    );
    // Lưu ý: Nếu Admin có thể update password, bạn cần hash nó trước khi gọi hàm này
    return prisma.user.update({
        where: { id: userId },
        data: cleanData
    });
};


// Hàm tiện ích gửi email
const sendResetPasswordEmail = async (userEmail, resetUrl) => {
    try {
        const mailOptions = {
            to: userEmail,
            from: EMAIL_USER,
            subject: 'Đặt lại mật khẩu ArtistryNetwork',
            html: `
                <h2>Xin chào,</h2>
                <p>Bạn nhận được email này vì bạn đã yêu cầu đặt lại mật khẩu.</p>
                <p>Vui lòng nhấp vào liên kết sau để đặt lại mật khẩu:</p>
                <a href="${resetUrl}" style="color: #1a73e8;">${resetUrl}</a>
                <p>Liên kết này sẽ hết hạn sau 1 giờ.</p>
                <p>Nếu bạn không yêu cầu điều này, vui lòng bỏ qua email này.</p>
            `,
        };
        await transporter.sendMail(mailOptions);
        console.log('Email đặt lại mật khẩu đã được gửi thành công đến:', userEmail);
    } catch (error) {
        console.error('Lỗi khi gửi email đặt lại mật khẩu:', error);
        // Ném lỗi với thông báo chung để tránh tiết lộ lỗi cấu hình
        throw new Error('Lỗi gửi email. Vui lòng thử lại sau.');
    }
};

// ----------------------------------------------------
// 🔑 CHỨC NĂNG QUÊN MẬT KHẨU (FORGOT PASSWORD)
// ----------------------------------------------------

const  findUserByEmail = (email) => {
    return prisma.user.findUnique({
        where: { email },
        select: {
            id: true,
            email: true
        }
    });
};


const updateUserToken = (userId, token, expires) => {
    return prisma.user.update({
        where: { id: userId },
        data: {
            resetPasswordToken: token,
            resetPasswordExpires: expires,
        }
    });
};

const findUserByToken = (token) => {
    return prisma.user.findFirst({
        where: {
            resetPasswordToken: token,
            resetPasswordExpires: { gt: new Date() }
        }
    });
};

const updatePassword = async (userId, newPassword) => {
    const salt = await bcryptjs.genSalt(10);
    const hashed = await bcryptjs.hash(newPassword, salt);

    return prisma.user.update({
        where: { id: userId },
        data: {
            password: hashed,
            resetPasswordToken: null,
            resetPasswordExpires: null
        }
    });
};

//
module.exports = {
    createUser,
    checkEmail,
    checkLoginUser,
    findById,
    getUserById,
    updateProfile,
    follow,
    unfollow,
    findBasicProfileById,
    getStatsById,
    findApprovedArtworksByAuthor,
    findNonPublicArtworksByAuthor,
    // Hàm Admin mới:
    getAllUsers,
    updateUserByAdmin,
    findUserByEmail,
    updateUserToken,
    findUserByToken,
    updatePassword,
    sendResetPasswordEmail 
}