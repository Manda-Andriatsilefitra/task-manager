export const validationProjectData = (req, res, next) => {
    const { name, ownerId } = req.body;

    if (! name || name.length < 3) {
        return res.status(400).json({ error: "Le nom doit être supérieur à 3 caractères"})
    }

    if (!ownerId) {
        return res.status(400).json({ error: "L'ID de Owner est obligatoire"})
    }
    // Si aucune erreur
    next();
}