import { Router } from "express";
import { verifyToken } from "../middleware/verifyToken.middleware.js";
import LabelController from "../controller/label.controller.js";
import { body } from "express-validator";
const route = Router();
const validateLabel = [
  body("title").notEmpty().trim().withMessage("Không có ký tự vui lòng nhập"),
  body("description").escape(),
];
route.get("/", verifyToken, LabelController.getLabels);

route.post("/", validateLabel, verifyToken, LabelController.createLabel);

route.put("/:labelId", validateLabel, verifyToken, LabelController.updateLabel);

route.delete("/:labelId", verifyToken, LabelController.deleteLabel);

export default route;
