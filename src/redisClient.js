const { createClient } = require("redis");

const redisClient = createClient({
  url: "redis://localhost:6379", // địa chỉ Redis server
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));

(async () => {
  await redisClient.connect(); // kết nối Redis
  console.log("✅ Connected to Redis");
})();

module.exports = redisClient;
