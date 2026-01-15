import { type RedisClientOptions } from "redis";
import dotenv from "dotenv";
dotenv.config();
const redisConfig: RedisClientOptions = {
  url: process.env.REDIS_URL||'',
};

export default redisConfig;
