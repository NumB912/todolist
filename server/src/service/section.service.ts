import { DatabaseService } from "../lib/db/db.service.js";

class SectionService {
  static async getsection(project_id: string, user_id: string) {
    try {
      const prisma = DatabaseService.getInstance();
      const client = (await prisma).getClient();
      const sections = await client.section.findMany({
        where: {
          project_id: project_id,
          project: {
            user_id: user_id,
          },
        },
      });

      return {
        message: "Lấy dữ liệu thành công",
        status: 200,
        data: sections,
        success: false,
      };
    } catch (error) {
      throw new Error("Lỗi trong quá trình thực thi");
    }
  }

  static async createsection(
    name: string,
    project_id: string,
    user_id: string
  ) {
    try {
      const prisma = DatabaseService.getInstance();
      const client = (await prisma).getClient();

      const project = await client.project.findUnique({
        where: {
          user_id: user_id,
          id: project_id,
        },
      });

      console.log(project);
      if (!project) {
        return {
          message: "Không tồn tại dự án vui lòng thử lại",
          status: 400,
          success: false,
        };
      }

      const sections = await client.section.create({
        data: {
          name: name,
          project_id: project_id,
          created_at: new Date(),
        },
      });

      return {
        message: "Lấy dữ liệu thành công",
        status: 200,
        data: sections,
        success: false,
      };
    } catch (error) {
      throw new Error("Lỗi trong quá trình thực thi");
    }
  }

  static async updatesection(
    id: string,
    name: string,
    project_id: string,
    user_id: string
  ) {
    try {
      const prisma = DatabaseService.getInstance();
      const client = (await prisma).getClient();

      const sections = await client.section.update({
        where: {
          project_id: project_id,
          id: id,
          project: {
            user_id: user_id,
          },
        },
        data: {
          name: name,
          project_id: project_id,
          updated_at: new Date(),
        },
      });

      return {
        message: "đôi dữ liệu thành công",
        status: 200,
        data: sections,
        success: false,
      };
    } catch (error) {
      throw new Error("Lỗi trong quá trình thực thi");
    }
  }

  static async deletesection(id: string, project_id: string, user_id: string) {
    try {
      const prisma = DatabaseService.getInstance();
      const client = (await prisma).getClient();

      const findSection = await client.section.findUnique({
        where: {
          project_id: project_id,
          id: id,
          project: {
            user_id: user_id,
          },
        },
      });

      if (!findSection) {
        return {
          message: "Không tồn tại section vui lòng thử lại",
          status: 400,

          success: false,
        };
      }

      const sections = await client.section.delete({
        where: {
          project_id: project_id,
          id: id,
          project: {
            user_id: user_id,
          },
        },
      });

      return {
        message: "xóa dữ liệu thành công",
        status: 200,
        data: sections,
        success: false,
      };
    } catch (error) {
      throw new Error("Lỗi trong quá trình thực thi");
    }
  }
}

export default SectionService;
