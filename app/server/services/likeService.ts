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
        productId: number,
        currentUserId: number,
    ) {
        await db.like.deleteMany({
            where: {
                productId,
                userId: currentUserId,
            },
        })
    },
}