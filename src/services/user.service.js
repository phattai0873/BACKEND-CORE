const userRepository = require('../repositories/user.repository');

class UserService {
    async getUserProfile(userId) {
        const user = await userRepository.findByPk(userId, {
            attributes: { exclude: ['password'] },
            include: ['organization']
        });

        if (!user) {
            throw new Error('User không tồn tại');
        }

        return user;
    }
}

module.exports = new UserService();