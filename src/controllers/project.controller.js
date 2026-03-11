import { CreateProjectDTO, UpdateProjectDTO } from "../dtos/project.dto.js"
import { ProjectService } from "../services/project.service.js"

const service = new ProjectService() 
export const createProject = async (req, res) => {
    try {

        // Transformation en DTO
        const projectDTO = new CreateProjectDTO(req.body);

        // Validation des données
        projectDTO.validate();

        const project = await service.create(projectDTO)
        if (!project) {
            console.log("Erreur lors de l'enregistrement du projet");
        }
        res.status(201).json(project)
    } catch (e) {
        res.status(500).json({ error: e.message })
    }
}

export const getProjects = async (req, res) => {
    const projects = await service.findAll();
    if (!projects) {
        console.log("Erreur lors de la récupérationd des projets");
    }
    res.status(200).json(projects)
}

export const deleteProject = async (req, res) => {
    try {
        await service.delete(req.params.id);
        res.status(204).send();
    }catch (e) {
        res.status(404).json({ error: "Projet introuvable: ", e})
    }
}

export const updateProject = async (req, res) => {
    const { id } = req.params;
    try {
        // On filtre et ne prnd que ce qui sont dans le DTO
        const updateDTO = new UpdateProjectDTO(req.body)
        const projectUpdate = await service.update(id, updateDTO);
        if (!projectUpdate) {
            console.log("Projet introuvable");
        }
        res.status(200).json(projectUpdate)
    } catch (e) {
        res.status(404).json({
            error: "Mise à jour impossible", message: e.message
        })
    }
}