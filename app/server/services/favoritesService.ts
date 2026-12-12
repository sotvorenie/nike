import {getHasMore} from "#server/utils/getHasMore.ts";

import {productPreviewSelect} from "#server/selects/productSelect.ts";

export const FavoritesService = {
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

    async getItems(
        currentUserId: number,
        page: number = 1,
        limit: number = 21,
    ) {
        const skip = getSkip(page, limit)

        const [items, total] = await Promise.all([
            db.like.findMany({
                where: {
                    userId: currentUserId,
                },
                skip,
                take: limit,
                orderBy: {
                    date: 'desc',
                },
                select: {
                    product: {
                        select: productPreviewSelect,
                    },
                },
            }),
            db.like.count({where: {userId: currentUserId}})
        ])

        const formattedData = items.map(item => ({
            ...item.product,
        }))

        return {
            data: formattedData,
            total,
            hasMore: getHasMore(skip, limit, total),
        }
    }
}