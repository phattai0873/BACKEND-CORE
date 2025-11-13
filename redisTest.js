const redisClient = require("./config/redisClient");

async function testRedis() {
  await redisClient.set("test", "Hello Redis");
  const value = await redisClient.get("test");
  console.log("Redis test value:", value);
}

testRedis();
