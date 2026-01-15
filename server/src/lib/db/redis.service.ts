import { createClient, type RedisClientType } from "redis";
import redisConfig from "../../config/redis.config.js";

class Redis {
  private static instance: Redis;
  private readonly ClientRedis: RedisClientType;
  private constructor() {
    this.ClientRedis = createClient({
      url: redisConfig.url || "",
    });

    this.ClientRedis.on("connect", () => {
      console.log("Kết nối thành công");
    });

    this.ClientRedis.on("error", (error) => {
      console.log("Lỗi chưa thể kết nối", error);
    });
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new Redis();
      this.instance.ClientRedis.connect();
    }
    return this.instance;
  }

  getClient() {
    return this.ClientRedis;
  }

  async disconnectRedis() {
    if (this?.ClientRedis?.isOpen) {
      await this.ClientRedis.quit();
    }
  }
}

export default Redis;
