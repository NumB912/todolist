import { DatabaseService } from "../lib/db/db.service.js";

class LabelService {
  static async getLabels(user_id: string) {
    try {
      const prisma = await DatabaseService.getInstance();
      const client = prisma.getClient();

      const labels = await client.label.findMany({
        where: {
          user_id: user_id,
        },
      });

      return {
        success: true,
        message: "Lấy label thành công",
        data: labels,
        status: 200,
      };
    } catch (error) {
      console.error("getLabels error:", error);

      return {
        success: false,
        message: "Lỗi khi lấy label",
        data: [],
        status: 500,
      };
    }
  }

  static async createLabel(
    title: string,
    description: string,
    user_id: string
  ) {
    try {
      const prisma = await DatabaseService.getInstance();
      const client = prisma.getClient();

      const label = await client.label.findFirst({
        where: {
          user_id: user_id,
          title: title,
        },
        select: {
          id: true,
        },
      });

      if (label) {
        return {
          success: false,
          message: "Đã có label rồi",
          status: 400,
        };
      }

      const createLabel = await client.label.create({
        data: {
          title: title,
          description: description,
          user_id: user_id,
        },
      });

      return {
        success: true,
        message: "tạo label thành công",
        data: createLabel,
        status: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Lỗi tạo label",
        data: [],
        status: 500,
      };
    }
  }

  static async updateLabel(
    title: string,
    description: string,
    user_id: string,
    id: string
  ) {
    try {
      const prisma = await DatabaseService.getInstance();
      const client = prisma.getClient();

      const label = await client.label.findFirst({
        where: {
          user_id: user_id,
        },
        select: {
          id: true,
          title: true,
        },
      });

      if (!label) {
        return {
          success: false,
          message: "Không tồn tại label vui lòng thử lại",
          status: 400,
        };
      }

      if (title === label?.title) {
        return {
          success: false,
          message: "Đã tồn tại thẻ này rồi",
          status: 400,
        };
      }

      const updateLabel = await client.label.update({
        where: {
          id: id,
          user_id:user_id
        },
        data: {
          title: title,
          description: description,
        },
      });


      return {
        success: true,
        message: "tạo label thành công",
        data: updateLabel,
        status: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Lỗi tạo label",
        data: [],
        status: 500,
      };
    }
  }

  static async deleteLabel(user_id: string, id: string) {
    try {
      const prisma = await DatabaseService.getInstance();
      const client = prisma.getClient();

      const label = await client.label.findUnique({
        where: {
          id:id,
          user_id: user_id,
        },select:{
          id:true,
        }
      });

      if (!label) {
        return {
          success: false,
          message: "Không tồn tại label vui lòng thử lại",
          status: 400,
        };
      }

      const deleteLabel = await client.label.delete({
        where: {
          id: id,
          user_id: user_id,
        },
      });

      return {
        success: true,
        message: "Xóa label thành công",
        data: deleteLabel,
        status: 200,
      };
    } catch (error) {
      return {
        success: false,
        message: "Lỗi tạo label",
        data: [],
        status: 500,
      };
    }
  }
}

export default LabelService;
