import { Router } from "express";
import TaskController from "../controller/task.controller.js";
import { verifyToken } from "../middleware/verifyToken.middleware.js";

const route = Router();

route.get('/today',verifyToken,TaskController.getTasksToday)
route.get('/inbox',verifyToken,TaskController.getTasks)
route.get('/:id',verifyToken,TaskController.getTask)
route.post('/',verifyToken,TaskController.createTask)
route.put('/:id',verifyToken,TaskController.updateTask)

export default route;
