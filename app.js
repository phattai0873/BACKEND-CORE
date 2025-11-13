//nhớ xóa
// const express = require("express");
// const { createClient } = require("redis");

// const app = express();
// const port = 3000;

// // Kết nối Redis
// const redisClient = createClient({
//   url: "redis://localhost:6379",
// });

// redisClient.on("error", (err) => console.log("Redis Client Error", err));

// (async () => {
//   await redisClient.connect();
//   console.log("✅ Connected to Redis");

//   // Test lưu và lấy giá trị
//   await redisClient.set("test-key", "Hello Redis");
//   const value = await redisClient.get("test-key");
//   console.log("Redis test value:", value);
// })();

// app.get("/", (req, res) => {
//   res.send("Server is running!");
// });

// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
// });
