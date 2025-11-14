const authService = require('../services/auth.service'); 
const userService = require('../services/user.service'); 


// 1. REGISTER CONTROLLER
exports.register = async (req, res) => {
    try {
        const data = req.body;
        
        const result = await authService.registerUser(data); 

        res.status(201).json({
            success: true,
            message: 'Đăng ký thành công',
            data: result
        });
    } catch (error) {
        const statusCode = error.message.includes('Email đã được sử dụng') ? 400 : 500;
        res.status(statusCode).json({
            success: false,
            message: error.message,
        });
    }
};

// 2. LOGIN CONTROLLER
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await authService.loginUser(email, password);

        res.json({
            success: true,
            message: 'Đăng nhập thành công',
            data: result
        });
    } catch (error) {
        let statusCode = 500;
        if (error.message.includes('Email hoặc mật khẩu không đúng')) {
            statusCode = 401;
        } else if (error.message.includes('Tài khoản đã bị vô hiệu hóa')) {
            statusCode = 403;
        }
        
        res.status(statusCode).json({
            success: false,
            message: error.message,
        });
    }
};

// 3. REFRESH TOKEN CONTROLLER
exports.refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;
        
        const result = await authService.refreshAccessToken(refreshToken);

        res.json({
            success: true,
            message: 'Làm mới token thành công',
            data: result
        });
    } catch (error) {
        res.status(401).json({
            success: false,
            message: error.message,
        });
    }
};

// 4. LOGOUT CONTROLLER
exports.logout = async (req, res) => {
    try {
        await authService.logoutUser(req.user.id); 
        res.json({ success: true, message: 'Đăng xuất thành công' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Lỗi đăng xuất', error: error.message });
    }
};

// 5. GET PROFILE CONTROLLER
exports.getProfile = async (req, res) => {
    try {
        const user = await userService.getUserProfile(req.user.id);
        
        res.json({
            success: true,
            data: user
        });
    } catch (error) {
        const statusCode = error.message.includes('không tồn tại') ? 404 : 500;
        res.status(statusCode).json({
            success: false,
            message: error.message,
        });
    }
};