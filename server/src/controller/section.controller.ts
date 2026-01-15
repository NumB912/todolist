import type { Request, Response } from "express";
import sectionService from "../service/section.service.js";

class SectionController {
  static async getsection(req: Request, res: Response) {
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

      if (!projectId) {
        return res.status(400).json({
          message: "Không tồn tại project",
          status: 400,
          success: false,
        });
      }

      const getSection = await sectionService.getsection(projectId, id);

      return res.status(getSection.status).json({
        ...getSection,
      });
    } catch (error) {
      return res.status(500).json({
        status: 500,
        message: "Lỗi thực thi server",
        success: false,
      });
    }
  }

  static async createSection(req: Request, res: Response) {
    try {
      const { id } = req.payload;
      const {projectId} = req.params
      const { name } = req.body;
      if (!id) {
        return res.status(400).json({
          message: "Vui lòng đăng nhập",
          status: 400,
          success: false,
        });
      }

      if(!projectId){
        return res.status(400).json({
          message: "Thiếu trường project vui lòng thử lại",
          status: 400,
          success: false,
        });
      }

      const createsectionService = await sectionService.createsection(
        name,
        projectId,
        id
      );

      return res.status(createsectionService.status).json({
        ...createsectionService,
      });
    } catch (error) {
      return res.status(500).json({
        status: 500,
        message: "Lỗi thực thi server",
        success: false,
      });
    }
  }

  static async updateSection(req: Request, res: Response) {
    try {
      const { id } = req.payload;
      const { name } = req.body;

      const { sectionId,projectId } = req.params;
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

      if (!sectionId) {
        return res.status(400).json({
          message: "Không tồn tại section vui lòng thử lại",
          status: 400,
          success: false,
        });
      }

      const createsectionService = await sectionService.updatesection(
        sectionId,
        name,
        projectId,
        id
      );

      return res.status(createsectionService.status).json({
        ...createsectionService,
      });
    } catch (error) {
      return res.status(500).json({
        status: 500,
        message: "Lỗi thực thi server",
        success: false,
      });
    }
  }

  static async deleteSection(req: Request, res: Response) {
    try {
      const { id } = req.payload;
      const { sectionId,projectId } = req.params;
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

      if (!sectionId) {
        return res.status(400).json({
          message: "Không tồn tại section vui lòng thử lại",
          status: 400,
          success: false,
        });
      }


      const deletesectionService = await sectionService.deletesection(
        sectionId,
        projectId,
        id
      );

      return res.status(deletesectionService.status).json({
        ...deletesectionService,
      });
    } catch (error) {
      console.log(error)
      return res.status(500).json({
        status: 500,
        message: "Lỗi thực thi server",
        success: false,
      });
    }
  }
}

export default SectionController;
