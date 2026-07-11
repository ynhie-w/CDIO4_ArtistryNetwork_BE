    const multer = require('multer');
    const path = require('path');
    const bcryptjs = require('bcryptjs');
    const jwt = require('jsonwebtoken');
    // Cấu hình môi trường (Giả định lấy từ process.env)
    const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

    const fs = require('fs');
    const userModel = require('../model/userModel');
    
    const validateAccount = require('../validation/validateAccount');
    const { formatArtwork } = require('../utils/artworkFormatter');
        
    const { PrismaClient } = require("../../generated/client");
    const prisma = new PrismaClient();

    //Thiết lập multer để xử lý tệp hình ảnh
    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, 'public/uploads/member');
        },
        filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
        },
    });
    // const upload = multer({ storage });
    const upload = multer({ storage }).single('avatar');
    // const createMember = async (req, res) => {
    //     let avatarFile;
    //     try {
    //         const data = req.body;
    //         avatarFile = req.file;
    //         const errors = validateAccount(data, avatarFile, false);
    //         if (Object.keys(errors).length > 0) {
    //             if (avatarFile) {
    //                 fs.unlinkSync(avatarFile.path);
    //             }
    //             return res.status(400).json(errors);
    //         }
    //         const check = await userModel.checkEmail(req.body);
    //         if (check.email) {
    //             return res.status(400).json({ error: check.email });
    //         }

    //         const errorsEmail = await userModel.checkEmail(data);
    //         if (Object.keys(errorsEmail).length > 0) {
    //             if (avatarFile) {
    //                 fs.unlinkSync(avatarFile.path);
    //             }
    //             return res.status(400).json(errorsEmail);
    //         }
    //         data.roleId = 2;
    //         data.avatar = avatarFile ? avatarFile.path : '';
    //         //Mã hoá pass
    //         data.password = await bcryptjs.hash(data.password, 10);
    //         const member = await userModel.createUser(data);
    //         res.json(member);
    //     } catch (error) {
    //         fs.unlinkSync(avatarFile.path);
    //         return res.status(500).json({ message: "Lỗi rồi ", error })
    //     }

    // }

    const createMember = async (req, res) => {
    let avatarFile = req.file;

    try {
        const data = req.body;

        // Validate input
        const errors = validateAccount(data, avatarFile, false);
        if (Object.keys(errors).length > 0) {
            if (avatarFile) fs.unlinkSync(avatarFile.path);
            return res.status(400).json({ message: errors });
        }

        // Kiểm tra email trùng
        const check = await userModel.checkEmail(data);
        if (check.email) {
            if (avatarFile) fs.unlinkSync(avatarFile.path);
            return res.status(400).json({ message: check.email });
        }

        // Thêm role & avatar
        data.roleId = 2;
        data.avatar = avatarFile ? avatarFile.path : '';

        // Hash password
        data.password = await bcryptjs.hash(data.password, 10);

        // Tạo user
        const member = await userModel.createUser(data);

        return res.json(member);

    } catch (error) {
        console.error(error);
        if (avatarFile) fs.unlinkSync(avatarFile.path);
        return res.status(500).json({ message: "Lỗi server", error });
    }
};

    function createJWT(userId, username, roleId) {
        const token = jwt.sign({ userId, username, roleId }, 'sang181224', { expiresIn: '5h' });
        return token;
    }
const loginMember = async (req, res) => {
    const data = req.body;

    const result = await userModel.checkLoginUser(data);

    // Lỗi validate email
    if (result.errors) {
        return res.status(400).json({ errors: result.errors });
    }

    // Email sai hoặc mật khẩu sai
    if (result.message) {
        return res.status(400).json({ message: result.message });
    }

    // Đăng nhập thành công
    const user = result.user;

    const token = createJWT(user.id, user.name, user.roleId);

    res.json({
        message: 'Đăng nhập thành công',
        token,
        user
    });
};

    const getMemberById = async (req, res) => {
        const userId = parseInt(req.user.userId);
        const user = await userModel.getUserById(userId);
        if (!user) {
            return res.status(404).json({ message: "Không tìm thấy user" });
        }
        console.log("Đã tìm thấy user ", user);
        res.json(user);
    }
    const updateMemberById = async (req, res) => {
        try {
            const userId = parseInt(req.user.userId);
            const data = req.body;
            const avatarFile = req.file;
            console.log('image cũ: ', data.oldAvatar);
            console.log('image mới', avatarFile);
            data.id = userId;
            const errors = validateAccount(data, avatarFile, true);
            if (Object.keys(errors).length > 0) {
                if (avatarFile) {
                    fs.unlinkSync(avatarFile.path);
                }
                return res.status(400).json(errors);
            }
            const errorsEmail = await userModel.checkEmail(data);
            if (Object.keys(errorsEmail).length > 0) {
                if (avatarFile) {
                    fs.unlinkSync(avatarFile.path);
                }
                return res.status(400).json(errorsEmail);
            }
            const dataToUpdate = {
                name: data.name,
                email: data.email,
                phone: data.phone,
                address: data.address,
                id_country: parseInt(data.id_country),
            };
            if (avatarFile) {
                dataToUpdate.avatar = avatarFile.path;
                if (data.oldAvatar && fs.existsSync(data.oldAvatar)) {
                    fs.unlinkSync(data.oldAvatar);
                }
            } else {
                dataToUpdate.avatar = data.oldAvatar || '';
            }
            dataToUpdate.id_country = parseInt(data.id_country);
            dataToUpdate.password = await bcryptjs.hash(data.password, 10);
            const user = await userModel.updateUserById(dataToUpdate, userId);
            if (!user) {
                return res.status(404).json({ message: "Không tìm thấy user" });
            }
            console.log("Đã update thành công: ", user);
            return res.json({ message: "Cập nhật thành công", user });
        } catch (error) {
            console.error("Lỗi khi update admin: ", error);
            return res.status(500).json({ message: "Đã xảy ra lỗi khi cập nhật người dùng" });
        }
    }
    //Láy thông tin user cơ bản
    const getProfile = async (req, res) => {
        try {
            const profileId = req.params.id;
            const loggedInUserId = req.user ? req.user.userId : null;

            const profile = await userModel.findBasicProfileById(profileId, loggedInUserId);

            if (!profile) {
                return res.status(404).json({ message: 'Không tìm thấy hồ sơ người dùng.' });
            }
            const { isFollowing, ...profileData } = profile;
            const isOwner = loggedInUserId === profile.id;

            res.status(200).json({
                isOwner,
                isFollowing,
                profile: profileData,

            });
        } catch (error) {
            console.error("Lỗi khi lấy thông tin profile:", error);
            res.status(500).json({ message: "Lỗi server." });
        }
    };
    //thống kê dữ liệu số folloew, số tác phẩm đã duyệt, số người theo dõi
    const getProfileStats = async (req, res) => {
        try {
            const { id } = req.params;
            const stats = await userModel.getStatsById(id);
            res.status(200).json(stats);
        } catch (error) {
            console.error("Lỗi khi lấy thông tin stats:", error);
            res.status(500).json({ message: "Lỗi server." });
        }
    };
    // HÀM MỚI: Lấy tác phẩm công khai cho tab tác phẩm
    const getProfileArtworks = async (req, res) => {
        try {
            // Lấy ID người dùng từ middleware (nếu có)
            const { id } = req.params;
            const loggedInUserId = req.user ? req.user.userId : null;
            const artworks = await userModel.findApprovedArtworksByAuthor(id, loggedInUserId);

            const responseData = artworks.map(art => formatArtwork(art, loggedInUserId));
            
            res.status(200).json(responseData);
        } catch (error) {
            res.status(500).json({ message: "Lỗi server." });
        }
    };

    //Lấy các bài đăng cần quản lý cho tab 'Quản lý bài đăng'
    const getProfileDrafts = async (req, res) => {
        try {
            const profileId = req.params.id;
            const loggedInUserId = req.user.userId;
            if (loggedInUserId !== parseInt(profileId)) {
                return res.status(403).json({ message: "Không có quyền truy cập." });
            }

            const drafts = await userModel.findNonPublicArtworksByAuthor(profileId);
            res.status(200).json(drafts);
        } catch (error) {
            res.status(500).json({ message: "Lỗi server." });
        }
    };


    // --- Admin ---
    const getAllUsers = async (req, res) => {
        const users = await userModel.getAllUsers(req.query);
        res.json(users);
    };

    const getUserByIdAdmin = async (req, res) => {
        const user = await userModel.getUserById(parseInt(req.params.id));
        if (!user) return res.status(404).json({ message: "Không tìm thấy user" });
        res.json(user);
    };

    const updateUserAdmin = async (req, res) => {
        const updated = await userModel.updateUserByAdmin(req.params.id, req.body);
        res.json({ message: "Cập nhật thành công", updated });
    };

    //notification
    const getNotifications = async (req, res) => {
        const notifications = await prisma.notification.findMany({
            where: { receiverId: +req.params.userId },
            orderBy: { createdAt: 'desc' }
        });
        res.json(notifications);
    };

    const getUnreadCount = async (req, res) => {
        const count = await prisma.notification.count({
            where: { receiverId: +req.params.userId, read: false }
        });
        res.json({ count });
    };

    const markAsRead = async (req, res) => {
        try {
            const notification = await prisma.notification.update({
            where: { id: +req.params.id },
            data: { read: true }
            });
            res.json(notification);
        } catch (error) {
            // Xử lý lỗi P2025 nếu thông báo không tồn tại
            if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Notification not found.' });
            }
            res.status(500).json({ error: 'Internal Server Error' });
        }
        };
    const getUserById = async (req, res) => {
        try {
            const id = parseInt(req.params.id);
            const user = await userModel.getUserById(id);

            if (!user) {
                return res.status(404).json({ message: "Không tìm thấy người dùng" });
            }

            res.json(user);
        } catch (err) {
            console.error("Lỗi khi lấy người dùng theo id:", err);
            return res.status(500).json({ message: "Lỗi server" });
        }
    };

   //password 
 const forgotPassword = async (email) => {
    const user = await userModel.findUserByEmail(email);
    if (!user) return null;

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "1h" });
    const expires = new Date(Date.now() + 3600000);

    await userModel.updateUserToken(user.id, token, expires);

    const resetUrl = `http://localhost:3000/reset-password?token=${token}`;
    try {
        await userModel.sendResetPasswordEmail(user.email, resetUrl);
    } catch (error) {
        // Log lỗi, nhưng không nên ném lỗi ra bên ngoài nếu bạn đã cập nhật token thành công
        // Điều này có thể khiến token đã cập nhật bị bỏ qua do retry.
        // Tốt nhất là để hàm Model ném lỗi, và Controller xử lý, tránh retry nếu lỗi là do email.
        console.warn("Không thể gửi email, nhưng token đã được tạo:", error.message);
        // Bạn có thể chọn trả về true/message thành công nhưng có cảnh báo, hoặc ném lỗi cụ thể.
        throw new Error("Tạo liên kết đặt lại mật khẩu thành công, nhưng không thể gửi email."); 
    }
    return true;
};


const resetPassword = async (token, newPassword) => {
    try {
        jwt.verify(token, JWT_SECRET);
    } catch (e) {
        throw new Error("Token không hợp lệ hoặc đã hết hạn.");
    }

    const user = await userModel.findUserByToken(token);
    if (!user) throw new Error("Token hết hạn hoặc không hợp lệ.");

    await userModel.updatePassword(user.id, newPassword);

    return true;
};

    module.exports = {
        createMember,
        upload,
        loginMember,
        getMemberById,
        updateMemberById,
        getProfile,
        getProfileStats,
        getProfileArtworks,
        getProfileDrafts,
        getAllUsers,
        getUserByIdAdmin,
        updateUserAdmin,
        getNotifications,
        getUnreadCount,
        markAsRead,
        getUserById,
        forgotPassword,
        resetPassword
    };
