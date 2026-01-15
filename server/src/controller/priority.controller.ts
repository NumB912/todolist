import type { Request, Response } from "express";
import PriorityService from "../service/piority.service.js";

class PriorityController {
  static async getPriorities(req: Request, res: Response) {
    try {


      const result = await PriorityService.getPriority();

      return res.status(result.status).json(result);
    } catch (error) {

      return res.status(500).json({
        success: false,
        message: "Lỗi server",
        status: 500,
      });
    }
  }

}

export default PriorityController;
