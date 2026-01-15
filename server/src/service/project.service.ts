import type { task } from "../generated/prisma/client.js";
import { DatabaseService } from "../lib/db/db.service.js";

class ProjectService {
  static async getProject(user_id: string) {
    try {
      const prisma = DatabaseService.getInstance();
      const client = (await prisma).getClient();

      const projects = await client.project.findMany({
        where: {
          user_id: user_id,
        },
        select: {
          id: true,
          name: true,
          updated_at: true,
          created_at: true,
        },
      });


      return {
        message: "Lấy dữ liệu thành công",
        status: 200,
        data: projects,
        success: false,
      };
    } catch (error) {
      throw new Error("Lỗi trong quá trình thực thi");
    }
  }

  static async createProject(name: string, user_id: string) {
    try {
      const prisma = DatabaseService.getInstance();
      const client = (await prisma).getClient();

      const projects = await client.project.create({
        data: {
          name: name,
          user_id: user_id,
          created_at: new Date(),
        },
      });

      return {
        message: "Lấy dữ liệu thành công",
        status: 200,
        data: projects,
        success: false,
      };
    } catch (error) {
      throw new Error("Lỗi trong quá trình thực thi");
    }
  }

  static async updateProject(id: string, name: string, user_id: string) {
    try {
      const prisma = DatabaseService.getInstance();
      const client = (await prisma).getClient();

      const projects = await client.project.update({
        where: {
          user_id: user_id,
          id: id,
        },
        data: {
          name: name,
          user_id: user_id,
          updated_at: new Date(),
        },
      });

      return {
        message: "đôi dữ liệu thành công",
        status: 200,
        data: projects,
        success: false,
      };
    } catch (error) {
      throw new Error("Lỗi trong quá trình thực thi");
    }
  }

  static async deleteProject(id: string, user_id: string) {
    try {
      const prisma = DatabaseService.getInstance();
      const client = (await prisma).getClient();
      const projects = await client.project.delete({
        where: {
          user_id: user_id,
          id: id,
        },
      });

      return {
        message: "xóa dữ liệu thành công",
        status: 200,
        data: projects,
        success: false,
      };
    } catch (error) {
      throw new Error("Lỗi trong quá trình thực thi");
    }
  }
}

export default ProjectService;
