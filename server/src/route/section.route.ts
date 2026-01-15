import { Router } from "express";
import SectionController from "../controller/section.controller.js";
const route = Router({mergeParams:true});

route.get("/", SectionController.getsection);
route.post("/", SectionController.createSection)
route.put("/:sectionId", SectionController.updateSection)
route.delete("/:sectionId", SectionController.deleteSection)

export default route;
