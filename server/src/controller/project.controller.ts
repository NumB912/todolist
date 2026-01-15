import type { Request, Response } from "express";
import ProjectService from "../service/project.service.js";

class ProjectController {
  static async getProject(req: Request, res: Response) {
    try {
      const { id } = req.payload;

      if (!id) {
        return res.status(400).json({
          message: "Vui lòng đăng nhập",
          status: 400,
          success: false,
        });
      }

      const projectService = await ProjectService.getProject(id);

      return res.status(projectService.status).json({
        ...projectService,
      });
    } catch (error) {
      return res.status(500).json({
        status: 500,
        message: "Lỗi thực thi server",
        success: false,
      });
    }
  }

  static async createProject(req: Request, res: Response) {
    try {
      const { id } = req.payload;
      const { name } = req.body;
      if (!id) {
        return res.status(400).json({
          message: "Vui lòng đăng nhập",
          status: 400,
          success: false,
        });
      }

      const createProjectService = await ProjectService.createProject(name, id);

      return res.status(createProjectService.status).json({
        ...createProjectService,
      });
    } catch (error) {
      return res.status(500).json({
        status: 500,
        message: "Lỗi thực thi server",
        success: false,
      });
    }
  }

  static async updateProject(req: Request, res: Response) {
    try {
      const { id } = req.payload;
      const { name } = req.body;
      const {projectId} = req.params
      if (!id) {
        return res.status(400).json({
          message: "Vui lòng đăng nhập",
          status: 400,
          success: false,
        });
      }
      
      if(!projectId){
        return res.status(400).json({
          message: "Không tồn tại project vui lòng thử lại",
          status: 400,
          success: false,
        });
      }

      const updateProjectService = await ProjectService.updateProject(
        projectId,
        name,
        id
      );

      return res.status(updateProjectService.status).json({
        ...updateProjectService,
      });
    } catch (error) {
      return res.status(500).json({
        status: 500,
        message: "Lỗi thực thi server",
        success: false,
      });
    }
  }

  static async deleteProject(req: Request, res: Response) {
    try {
      const { id } = req.payload;
      const { projectId } = req.params;
      if (!id) {
        return res.status(400).json({
          message: "Vui lòng đăng nhập",
          status: 400,
          success: false,
        });
      }

      if(!projectId){
        return res.status(400).json({
          message: "Không tồn tại project vui lòng thử lại",
          status: 400,
          success: false,
        });
      }

      const deleteProjectService = await ProjectService.deleteProject(
        projectId,
        id
      );

      return res.status(deleteProjectService.status).json({
        ...deleteProjectService,
      });
    } catch (error) {
      return res.status(500).json({
        status: 500,
        message: "Lỗi thực thi server",
        success: false,
      });
    }
  }
}

export default ProjectController;
