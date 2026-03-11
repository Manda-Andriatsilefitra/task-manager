import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto.js";
import { UserService } from "../services/user.service.js";


const service = new UserService()

export const createUser = async (req, res) => {
    try {
        const userDTO = new CreateUserDTO(req.body)

        // Valider les données
        userDTO.validate()

        const user = await service.create(userDTO)
        if (!user) {
            console.log("Erreur lors de l'enregistrement de l'utilisateur");
        }
        res.status(201).json(user)
    } catch (e) {
        res.status(500).json({ error: e.message})
    }
}

export const getUsers = async (req, res) => {
    const users = await service.findAll();
    if (!users) {
        console.log("Erreur lors de la récupération des utilisateurs");
    }
    res.status(200).json(users)
}

export const deleteUser = async (req, res) => {
    try {
        await service.delete(req.params.id);
        res.status(204).send();
    } catch (e) {
        res.status(404).json({ error: "utilisateur introuvable ", e })
    }
}

export const getOneUser = async (req, res) => {
    try {
        const user = await service.findOne(req.params.id)
        res.status(200).json(user)
    } catch (e) {
        res.status(404).json({
            error: "Erreur lors de la récupération de l'utilsateur", message: e.message
        })
    }
}

export const updateUser = async (req, res) => {
    const { id } = req.params;
    try {
        const userUpdateDTO = new UpdateUserDTO(req.body)
        const userUpdate = await service.update(id, userUpdateDTO);
        if (!userUpdate) {
            console.log("Utilisateur introuvable");
        }
        res.status(200).json(userUpdate)
    } catch (e) {
        res.status(404).json({
            error: "Mise à jour impossible", message: e.message
        })
    }
}