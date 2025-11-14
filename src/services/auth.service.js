const userRepository = require('../repositories/user.repository');
const { 
    generateToken, 
    generateRefreshToken, 
    REFRESH_SECRET, 
    REFRESH_EXPIRES_IN 
} = require('../utils/jwt.util');
const redis = require('../config/redis');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class AuthService {
    // Logic ĐĂNG KÝ
    async registerUser(data) {
        const { username, email, password, fullName, phone, role, organizationId } = data;

        const existingUser = await userRepository.findOneByEmail(data.email);

        if (existingUser) {
            throw new Error('Email đã được sử dụng');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await userRepository.create({
            username,
            email,
            password: hashedPassword,
            fullName: fullName,
            phone,
            role: role || 'user',
            organizationId
        });

        const token = generateToken({ id: user.id, role: user.role });
        const refreshToken = generateRefreshToken({ id: user.id });

        // Lưu Refresh Token vào Redis
        await redis.setex(`refresh_token:${user.id}`, REFRESH_EXPIRES_IN, refreshToken);

        return { user: user.toJSON(), token, refreshToken };
    }

    // Logic ĐĂNG NHẬP
    async loginUser(email, password) {

        const user = await userRepository.findOneByEmail(email);        
        if (!user) {
            throw new Error('Email hoặc mật khẩu không đúng');
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            throw new Error('Email hoặc mật khẩu không đúng');
        }

        if (!user.active) {
            throw new Error('Tài khoản đã bị vô hiệu hóa');
        }

        // Cập nhật last_login
        user.last_login = new Date();
        await user.save();

        const token = generateToken({ id: user.id, role: user.role });
        const refreshToken = generateRefreshToken({ id: user.id });

        // Lưu Refresh Token vào Redis
        await redis.setex(`refresh_token:${user.id}`, REFRESH_EXPIRES_IN, refreshToken);

        return { user: user.toJSON(), token, refreshToken };
    }

    // Logic LÀM MỚI TOKEN
    async refreshAccessToken(refreshToken) {
        if (!refreshToken) {
            throw new Error('Thiếu refresh token');
        }

        // Xác thực token và lấy decoded
        const decoded = jwt.verify(refreshToken, REFRESH_SECRET);
        
        const storedToken = await redis.get(`refresh_token:${decoded.id}`);

        if (!storedToken || storedToken !== refreshToken) {
            throw new Error('Refresh token không hợp lệ hoặc đã hết hạn');
        }

        const user = await userRepository.findByPk(decoded.id);        
        if (!user) {
            throw new Error('User không tồn tại');
        }

        // Tạo access token và refresh token mới
        const newToken = generateToken({ id: user.id, role: user.role });
        const newRefreshToken = generateRefreshToken({ id: user.id });

        // Lưu refresh token mới vào Redis
        await redis.setex(`refresh_token:${user.id}`, REFRESH_EXPIRES_IN, newRefreshToken);
        
        return { token: newToken, refreshToken: newRefreshToken };
    }

    // Logic ĐĂNG XUẤT
    async logoutUser(userId) {
        await redis.del(`refresh_token:${userId}`);
    }
}

module.exports = new AuthService();