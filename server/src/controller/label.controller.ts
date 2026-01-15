import type { Request, Response } from "express";
import LabelService from "../service/label.service.js";
import { validationResult } from "express-validator";

class LabelController {
  static async getLabels(req: Request, res: Response) {
    try {
      const { id } = req.payload;
      if (!id) {
        return res.status(401).json({
          success: false,
          message: "Vui lòng đăng nhập",
          status: 401,
        });
      }

      const result = await LabelService.getLabels(id);

      return res.status(result.status).json(result);
    } catch (error) {
      console.error("getLabels controller error:", error);

      return res.status(500).json({
        success: false,
        message: "Lỗi server",
        status: 500,
      });
    }
  }

  static async createLabel(req: Request, res: Response) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({
        errors: error.array(),
      });
    }

    try {
      const { id } = req.payload;
      const { title, description } = req.body;
      if (!id) {
        return res.status(401).json({
          success: false,
          message: "Vui lòng đăng nhập",
          status: 401,
        });
      }

      const result = await LabelService.createLabel(title, description, id);

      return res.status(result.status).json(result);
    } catch (error) {
      console.error("getLabels controller error:", error);

      return res.status(500).json({
        success: false,
        message: "Lỗi server",
        status: 500,
        error: error,
      });
    }
  }

  static async updateLabel(req: Request, res: Response) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({
        errors: error.array(),
      });
    }

    try {
      const { id } = req.payload;
      const { labelId } = req.params;
      const { title, description } = req.body;
      if (!id) {
        return res.status(401).json({
          success: false,
          message: "Vui lòng đăng nhập",
          status: 401,
        });
      }

      if (!labelId) {
        return res.status(400).json({
          success: false,
          message: "Không tồn tại dữ liêu label, vui lòng thử lại",
          status: 401,
        });
      }

      const result = await LabelService.updateLabel(
        title,
        description,
        id,
        labelId
      );

      return res.status(result.status).json(result);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Lỗi server",
        status: 500,
        error: error,
      });
    }
  }

  static async deleteLabel(req: Request, res: Response) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({
        errors: error.array(),
      });
    }

    try {
      const { id } = req.payload;
      const { labelId } = req.params;
      if (!id) {
        return res.status(401).json({
          success: false,
          message: "Vui lòng đăng nhập",
          status: 401,
        });
      }

      if (!labelId) {
        return res.status(400).json({
          success: false,
          message: "Không tồn tại dữ liệu label, vui lòng thử lại",
          status: 401,
        });
      }
      const result = await LabelService.deleteLabel(id, labelId);

      return res.status(result.status).json(result);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Lỗi server",
        status: 500,
        error: error,
      });
    }
  }
}

export default LabelController;
