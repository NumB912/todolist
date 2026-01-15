import { Children } from "react";
import { piority } from "../enum/piority.enum.js";
import { repeat } from "../enum/repeat.enum.js";
import type { task } from "../generated/prisma/client.js";
import { DatabaseService } from "../lib/db/db.service.js";
import type { Task } from "../model/task.model.js";
import type { promises } from "node:fs";

class TaskService {
  static async getTask(id: string, user_id: string) {
    try {
      const prisma = DatabaseService.getInstance();

      const client = (await prisma).getClient();

      const tasks = await client.task.findUnique({
        where: {
          id: id,
          user_id:user_id
        },

        select:{
          children:true,
          date_end:true,
          date_start:true,
          time_end:true,
          time_start:true,
          label_task:{
            select:{
              label:true,
            }
          },
          created_at:true,
          updated_at:true,
          description:true,
          is_completed:true,
          piority:true,
          repeat:true,
          taskCompleteds:{
            select:{
              completed_date:true,
              completed_time:true,
              created_at:true,
              id:true,
            }
          },
          title:true,
          section:true,
          _count:true,
        }
      });

      return {
        success: true,
        status: 200,
        data: tasks,
        message: "Lấy dữ liệu thành công",
      };
    } catch (error) {}
  }

  static async updateTask(task: Task) {
    try {
      const prisma = DatabaseService.getInstance();

      const client = (await prisma).getClient();

      const updateTask = await client.task.update({
        where: {
          id: task.id,
        },
        data: {
          date_start: task.date_start,
          description: task.description,
          is_completed: task.is_completed,
          parent_id: task.parent_id,
          piority_id: task.piority_id,
          project_id: task.project_id,
          section_id: task.section_id,
          repeat_id: task.repeat_id,
          user_id: task.user_id,
          title: task.title,
          updated_at: new Date(),
        },
      });

      return {
        status: 200,
        message: "Tạo task hoàn thành",
        success: true,
        data: updateTask,
      };
    } catch (error) {}
  }

  static async getTasksToday(user_id: string) {
    try {
      const prisma = DatabaseService.getInstance();

      const client = (await prisma).getClient();
      const start = new Date();
      start.setHours(7, 0, 0, 0);
      const end = new Date();
      end.setHours(30, 59, 59, 999);
      const tasks = await client.task.findMany({
        where: {
          user_id: user_id,
          OR: [
            {
              repeat: {
                is: {
                  name: repeat.daily,
                },
              },
            },
            {
              date_start: {
                lte: end,
                gte: start,
              },
            },
          ],
          is_completed: false,
        },

        select: {
          id: true,
          _count:true,
          created_at: true,
          date_start: true,
          date_end: true,
          is_completed: true,
          description: true,
          title: true,
          time_start: true,
          repeat: {
            select: {
              name: true,
              id: true,
            },
          },
          piority: {
            select: {
              name: true,
              id: true,
            },
          },
          taskCompleteds: true,
          label_task: {
            select: {
              label: {
                select: {
                  description: true,
                  id: true,
                  title: true,
                },
              },
            },
          },
          updated_at: true,
        },
      });
      return {
        success: true,
        status: 200,
        data: tasks,
        message: "Lấy dữ liệu thành công",
      };
    } catch (error) {
      throw new Error("Lỗi trong quá trình lấy task");
    }
  }

  static async getTasks(user_id: string) {
    try {
      const prisma = DatabaseService.getInstance();

      const client = (await prisma).getClient();

      async function taskGet(parent_id: string | null = null) {
        const tasks = await client.task.findMany({
          where: {
            parent_id:parent_id,
            user_id:user_id
          },
               select: {
          id: true,
          created_at: true,
          date_start: true,
          date_end: true,
          is_completed: true,
          description: true,
          title: true,
          time_start: true,
          piority: {
            select: {
              name: true,
              id: true,
            },
          },
          label_task: {
            select: {
              label: {
                select: {
                  description: true,
                  id: true,
                  title: true,
                },
              },
            },
          },

          taskCompleteds: {
            select: {
              id: true,
              completed_date: true,
              completed_time: true,
              created_at: true,
              updated_at: true,
            },
          },

          updated_at: true,
        }
        });

        return Promise.all(
          tasks.map(async (task):Promise<any> => {
            return {
              ...task,
              children: await taskGet(task.id),
            };
          })
        );
      }

      const task = await taskGet()
      return {
        success: true,
        status: 200,
        task:task,
        message: "Lấy dữ liệu thành công",
      };
    } catch (error) {
      console.log(error);
      throw new Error("Lỗi trong quá trình lấy task");
    }
  }

  static async createTask(task: Task, user_id: string) {
    try {
      const prisma = DatabaseService.getInstance();

      const client = (await prisma).getClient();
      const createTask = await client.task.create({
        data: {
          date_start: new Date(task.date_start),
          created_at: new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString(),
          description: task.description,
          is_completed: task.is_completed,
          parent_id: task.parent_id,
          piority_id: task.piority_id ? task.piority_id : piority.piority_4,
          project_id: task.project_id,
          section_id: task.section_id,
          repeat_id: task.repeat_id,
          user_id: user_id,
          title: task.title,
        },
      });

      return {
        status: 200,
        message: "Tạo task hoàn thành",
        success: true,
        data: createTask,
      };
    } catch (error) {
      throw new Error("Lỗ trong quá trình thực thi", {
        cause: error,
      });
    }
  }

  static async deleteTask(id:string){
    
  }

}

export default TaskService;
