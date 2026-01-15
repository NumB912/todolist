import { DatabaseService } from "../lib/db/db.service.js";

class PriorityService {
  static async getPriority() {
    try {
      const prisma = await DatabaseService.getInstance();
      const client = prisma.getClient();

      const priorities = await client.piority.findMany();
      return {
        success: true,
        message: "Lấy ưu tiên thành công",
        data: priorities,
        status: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Lỗi khi lấy ưu tiên",
        data: [],
        status: 500,
      };
    }
  }
}

export default PriorityService;
