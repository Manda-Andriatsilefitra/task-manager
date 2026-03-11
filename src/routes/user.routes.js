import { Router } from "express";
import { createUser, deleteUser, getOneUser, getUsers, updateUser } from "../controllers/user.controller.js";
import { validationUser } from "../middlewares/validationUsers.js";


const router = Router()

router.post('/', validationUser, createUser)
router.get('/', getUsers)
router.get('/:id', getOneUser)
router.delete('/:id', deleteUser)
router.put('/:id', validationUser, updateUser)

export default router;