import type { Request, Response } from "express";
import TaskService from "../service/task.service.js";

class TaskController {
  static async getTasksToday(req: Request, res: Response) {
    try {
      const { id } = req.payload;
      const result = await TaskService.getTasksToday(id);
      return res.status(result.status).json(result);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Lỗi server",
        status: 500,
      });
    }
  }

  static async getTask(req: Request, res: Response) {
    try {
      const { id: userId } = req.payload;
      const { id: taskId } = req.params;

      if (!taskId) {
        return res.status(400).json({
          message: "",
          status: 400,
          success: false,
        });
      }

      const result = await TaskService.getTask(taskId, userId);
      return res.status(result.status).json(result);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Lỗi server",
        status: 500,
      });
    }
  }

  static async getTasks(req: Request, res: Response) {
    try {
      const { id } = req.payload;
      const result = await TaskService.getTasks(id);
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

  static async createTask(req: Request, res: Response) {
    try {
      const { id } = req.payload;
      const task = req.body;

      if (!task) {
        return res.status(400).json({
          success: false,
          message: "Lỗi server",
          status: 500,
        });
      }

      if (!id) {
        return res.status(400).json({
          success: false,
          message: "Vui lòng đăng nhập",
          status: 500,
        });
      }

      const result = await TaskService.createTask(task, id);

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

  static async updateTask(req: Request, res: Response) {
    try {
    } catch (error) {}
  }
}

export default TaskController;
