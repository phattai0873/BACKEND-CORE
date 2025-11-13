const app = require('./src/app');
const sequelize = require('./src/config/database');
const redis = require('./src/config/redis');
const PORT = process.env.PORT || 5000;

let server;

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ PostgreSQL.');

        redis.on('ready', () => {
            if (!server) {
                server = app.listen(PORT, () => {
                    console.log(`Server chạy: http://localhost:${PORT}`);
                });
            }
        });

        redis.on('error', (err) => {
            console.error('Redis Server không phản hồi. Server sẽ không khởi động.');
            // process.exit(1); 
        });

    } catch (error) {
        console.error('LỖI KHỞI ĐỘNG SERVER (DB):', error.message);
        process.exit(1);
    }
};

app.listen(PORT, () => {
  console.log(`Server chạy: http://localhost:${PORT}`);
});

// Xử lý lỗi EADDRINUSE (Cổng đã bị chiếm)
if (server) {
    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.error(`Lỗi: Cổng ${PORT} đã được sử dụng. Vui lòng chọn cổng khác.`);
            process.exit(1);
        } else {
            console.error(err);
        }
    });
}