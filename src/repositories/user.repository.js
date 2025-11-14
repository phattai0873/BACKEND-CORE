const { User } = require('../models'); 

class UserRepository {
    
    async findOneByEmail(email) {
        return User.findOne({ where: { email } });
    }

    async create(userData) {
        return User.create(userData);
    }

    async findByPk(id, options = {}) {
        return User.findByPk(id, options);
    }
    
    async updateLastLogin(user) {
        user.last_login = new Date();
        return user.save();
    }
    
    // Xóa refresh token (Nếu bạn muốn   quản lý cả logic DB và Redis Key)
    // Tuy nhiên, thường thì logic Redis nên nằm ở Service hoặc một Repository/Cache riêng.
    // Nếu giữ nguyên cấu trúc cũ, việc setex/del Redis vẫn nên ở Service/AuthService.
    // Ví dụ này chỉ tập trung vào Sequelize.

}

// Khởi tạo và export instance của class
module.exports = new UserRepository();