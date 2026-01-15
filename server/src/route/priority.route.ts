import { Router } from "express";
import PriorityController from "../controller/priority.controller.js";
const route = Router();

route.get(
  "/",
 PriorityController.getPriorities
);




export default route;
