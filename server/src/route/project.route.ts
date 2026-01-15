import { Router } from "express";
import ProjectController from "../controller/project.controller.js";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
import routeSection from "./section.route.js";
const route = Router();
route.get("/", verifyToken, ProjectController.getProject);
route.post("/",verifyToken, ProjectController.createProject)
route.put("/:projectId",verifyToken, ProjectController.updateProject)
route.delete("/:projectId",verifyToken, ProjectController.deleteProject)

route.use('/:projectId/section',verifyToken,routeSection)
export default route;
