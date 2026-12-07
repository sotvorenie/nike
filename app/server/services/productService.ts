import {db} from "#server/utils/db";
import {getSkip} from "#server/utils/getSkip";

import {productFullSelect, productPreviewSelect} from "#server/selects/productSelect";

export const ProductService = {
    async getProducts(
        currentUserId: number,
        page: number,
        limit: number,
    ) {
        const skip = getSkip(page, limit)

        const [products, total] = await Promise.all([
            db.product.findMany({
                select: {
                    ...productPreviewSelect,
                    like: {
                        where: {
                            userId: currentUserId,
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
            result,
            total,
            skip,
        }
    },

    async getProduct(
        id: number,
        currentUserId: number,
    ) {
        const product =  db.product.findUnique({
            where: {
                id,
            },
            select: {
                ...productFullSelect,
                like: {
                    where: {
                        userId: currentUserId,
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
    }
}