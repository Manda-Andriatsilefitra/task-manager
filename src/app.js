import express from "express"
import dotenv from "dotenv"
import projectRoutes from "./routes/project.routes.js"
import userRoutes from "./routes/user.routes.js"

dotenv.config();

const app = express()

app.use(express.json())

app.use('/api/projects', projectRoutes);
app.use('/api/users', userRoutes)

const PORT = process.env.APP_PORT || 3000
app.listen(PORT, () => {
    console.log('Serveur tourne sur le port: ', PORT)
})