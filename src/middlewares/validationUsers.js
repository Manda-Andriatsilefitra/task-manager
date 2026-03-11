export const validationUser = async (req, res, next) => {
    const { name, email, password } = req.body

    if (!name || name.length < 3) {
        return res.status(400).json({ error: "Le nom est obligatoire et doit être supérieur à " })
    }

    if (!email) {
        return res.status(400).json({ error: "L'email est obligatoire"})
    }
    // Validation de format d'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {
        return res.status(400).json({error: "Format email invalide"})
    }

    // On pas au controller
    next()
}