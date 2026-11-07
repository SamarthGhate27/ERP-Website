import { prisma } from "../lib/prisma";

export async function searchCategory(key: string) {

    const result = await prisma.category.findMany({
        where: {
            name: {
                contains: key.trim(),
                mode: "insensitive"
            }
        },
        include: {
            image: true
        },
        orderBy: {
            createdAt: "desc"
        }
    });

    return result;
}