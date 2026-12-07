import {db} from "#server/utils/db";
import {getSkip} from "#server/utils/getSkip";

import {productFullSelect, productPreviewSelect} from "#server/selects/productSelect";

export const ProductService = {
    async getProducts(
        page: number,
        limit: number,
        currentUserId?: number | null,
    ) {
        const skip = getSkip(page, limit)

        const [products, total] = await Promise.all([
            db.product.findMany({
                select: {
                    ...productPreviewSelect,
                    like: {
                        where: {
                            userId: currentUserId ?? -1,
                        },
                        select: {
                            id: true,
                        },
                    },
                },
                skip,
                take: limit,
                orderBy: {
                    createdAt: "desc",
                },
            }),

            db.product.count(),
        ])

        const result = products.map(product => ({
            ...product,
            isLiked: !!product.like.length,
            like: undefined,
        }))

        return {
            products: result,
            total,
            skip,
        }
    },

    async getProduct(
        id: number,
        currentUserId?: number,
    ) {
        const product = await db.product.findUnique({
            where: {
                id,
            },
            select: {
                ...productFullSelect,
                like: {
                    where: {
                        userId: currentUserId ?? -1,
                    },
                    select: {
                        id: true,
                    },
                },
            },
        })

        return product ? {
                ...product,
                isLiked: product.like.length > 0,
                like: undefined,
            } : null
    },
}