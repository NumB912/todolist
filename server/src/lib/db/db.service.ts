import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.js";
import configDB from "../../config/db.config.js";

export class DatabaseService {
  private static instance: DatabaseService;
  private readonly prismaDB: PrismaClient;
  private connected = false;

  private constructor() {
    const adapter = new PrismaPg({
      connectionString: configDB.url,
    });

    this.prismaDB = new PrismaClient({
      adapter,
      log: ['error', 'warn'],
    });
  }

  static async getInstance(): Promise<DatabaseService> {
    if (!this.instance) {
      this.instance = new DatabaseService();
      await this.instance.connect();
    }
    return this.instance;
  }

  private async connect() {
    if (!this.connected) {
      await this.prismaDB.$connect();
      this.connected = true;
    }
  }

  getClient(): PrismaClient {
    return this.prismaDB;
  }

  async isAlive(): Promise<boolean> {
    try {
      await this.prismaDB.$queryRaw`SELECT 1`;
      return true;
    } catch {
      return false;
    }
  }

  async disconnect() {
    await this.prismaDB.$disconnect();
    this.connected = false;
  }
}
