const { User } = require('../models');
const { generateToken, generateRefreshToken, REFRESH_SECRET,REFRESH_EXPIRES_IN, } = require('../utils/jwt.util');
const redis = require('../config/redis');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { username, email, password, fullName, phone, role, organizationId } = req.body;

    // Check existing user
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email đã được sử dụng'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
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

    await redis.setex(`refresh_token:${user.id}`, REFRESH_EXPIRES_IN, refreshToken);


    res.status(201).json({
      success: true,
      message: 'Đăng ký thành công',
      data: {
        user: user.toJSON(),
        token,
        refreshToken
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi đăng ký user',
      error: error.message
    });
  }
};


exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ success: false, message: 'Thiếu refresh token' });
    }

    const decoded = jwt.verify(refreshToken, REFRESH_SECRET);
    const storedToken = await redis.get(`refresh_token:${decoded.id}`);

    if (!storedToken || storedToken !== refreshToken) {
      return res.status(401).json({ success: false, message: 'Refresh token không hợp lệ hoặc đã hết hạn' });
    }

    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User không tồn tại' });
    }

    // Tạo access token mới
    const newToken = generateToken({ id: user.id, role: user.role });

    // Tạo refresh token mới và lưu Redis
    const newRefreshToken = generateRefreshToken({ id: user.id });
    await redis.setex(`refresh_token:${user.id}`, REFRESH_EXPIRES_IN, newRefreshToken);
    res.json({
      success: true,
      message: 'Làm mới token thành công',
      data: { token: newToken, refreshToken: newRefreshToken }
    });
  } catch (error) {
    console.error(error);
    res.status(401).json({
      success: false,
      message: 'Refresh token không hợp lệ',
      error: error.message
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email hoặc mật khẩu không đúng'
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({
        success: false,
        message: 'Email hoặc mật khẩu không đúng'
      });
    }

    if (!user.active) {
      return res.status(403).json({
        success: false,
        message: 'Tài khoản đã bị vô hiệu hóa'
      });
    }

    user.last_login = new Date();
    await user.save();

    const token = generateToken({ id: user.id, role: user.role });
    const refreshToken = generateRefreshToken({ id: user.id });

    await redis.setex(`refresh_token:${user.id}`, REFRESH_EXPIRES_IN, refreshToken);

    res.json({
      success: true,
      message: 'Đăng nhập thành công',
      data: {
        user: user.toJSON(),
        token,
        refreshToken
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Lỗi đăng nhập',
      error: error.message
    });
  }
};

exports.logout = async (req, res) => {
  try {
    await redis.del(`refresh_token:${req.user.id}`);
    res.json({ success: true, message: 'Đăng xuất thành công' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Lỗi đăng xuất', error: error.message });
  }
};



exports.getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      include: ['organization']
    });

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi lấy thông tin user',
      error: error.message
    });
  }
};
