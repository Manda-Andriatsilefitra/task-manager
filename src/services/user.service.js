import prisma from "../config/prisma.js"


export class UserService {
    async create(data) {
        return await prisma.user.create({ data })
    }

    async findAll() {
        return await prisma.user.findMany({ include: {projects: true }})
    }

    async findOne(id) {
        return await prisma.user.findUnique({
            where: { id: Number(id) },
            include: { projects: true }
        })
    }

    async update(id, data) {
        return await prisma.user.update({
            where: { id: Number(id) },
            data: {
                name: data.name,
                email: data.email,
                password: data.password
            }
        })
    }

    async delete(id) {
        return await prisma.user.delete({})
    }
}