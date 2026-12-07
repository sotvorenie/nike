import {db} from "#server/utils/db";
import {getSkip} from "#server/utils/getSkip";

import {productSelect} from "#server/selects/productSelect";

export const ProductService = {
    async getProducts(page: number, limit: number) {
        const skip = getSkip(page, limit)

        const [products, total] = await Promise.all([
            db.product.findMany({
                select: productSelect,
                skip,
                take: limit,
                orderBy: {
                    createdAt: "desc",
                },
            }),

            db.product.count(),
        ])

        return {
            products,
            total,
            skip,
        }
    },

    async getProduct(id: number) {
        return db.product.findUnique({
            where: {
                id,
            },
            select: productSelect,
        })
    }
}