import { Router } from "express";
import { createProject, deleteProject, getProjects, updateProject } from "../controllers/project.controller.js";
import { validationProjectData } from "../middlewares/validationProject.js";

const router = Router()

router.post('/', validationProjectData, createProject)
router.get('/', getProjects)
router.delete('/:id', deleteProject)
router.put('/:id', validationProjectData, updateProject)

export default router;