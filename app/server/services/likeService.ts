import {db} from "#server/utils/db";

export const LikeService = {
    async like(
        id: number,
        currentUserId: number,
    ) {
        await db.like.create({
            data: {
                userId: currentUserId,
                productId: id,
            },
        })
    },

    async dislike(
        id: number,
        currentUserId: number,
    ) {
        await db.like.delete({
            where: {
                id,
                userId: currentUserId,
            },
        })
    },
}