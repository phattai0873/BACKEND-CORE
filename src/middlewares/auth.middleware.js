const jwt = require('jsonwebtoken');
const { User } = require('../models');
const jwtConfig = require('../config/jwt');

exports.protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Không có token. Vui lòng đăng nhập'
      });
    }

    const decoded = jwt.verify(token, jwtConfig.secret);
    const user = await User.findByPk(decoded.id);

    if (!user || !user.active) {
      return res.status(401).json({
        success: false,
        message: 'User không tồn tại hoặc đã bị vô hiệu hóa'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token không hợp lệ hoặc đã hết hạn',
      error: error.message
    });
  }
};

exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role ${req.user.role} không có quyền truy cập`
      });
    }
    next();
  };
};

exports.checkOrganization = async (req, res, next) => {
  try {
    const user = req.user;

    // Admin và Provincial Manager có thể truy cập tất cả
    if (['admin', 'provincial_manager'].includes(user.role)) {
      return next();
    }

    // Enterprise admin và user chỉ truy cập organization của mình
    const organizationId = parseInt(req.params.organizationId || req.body.organizationId);

    if (user.organizationId !== organizationId) {
      return res.status(403).json({
        success: false,
        message: 'Bạn không có quyền truy cập organization này'
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi kiểm tra quyền',
      error: error.message
    });
  }
};
