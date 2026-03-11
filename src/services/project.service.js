import prisma from "../config/prisma.js"

export class ProjectService {
    async create(data) {
        return await prisma.project.create({ data })
    }

    async findAll() {
        return await prisma.project.findMany({
            // include: { owner: true, _count: { select: { tasks: true }}}
            include: { owner: true }
        })
    }

    async findOne(id) {
        return await prisma.project.findUnique({
            where: { id: Number(id) },
            include: { tasks: true }
        })
    }

    async update(id, data) {
        return await prisma.project.update({
            where: { id: Number(id) },
            data: {
                name: data.name,
                description: data.description,
            }
        })
    }

    async delete(id) {
        return await prisma.project.delete({ where: { id: Number(id)} })
    }
}