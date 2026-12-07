import { ProductService } from "#server/services/productService";

import { pageLimitSchema } from "#server/schemas/pageLimitSchema";

export default defineEventHandler(async (event) => {
    const { page, limit } = await getValidatedQuery(event, pageLimitSchema.parse)

    const { products, total, skip } =
        await ProductService.getProducts(page, limit);

    return {
        data: products,
        meta: {
            page,
            limit,
            total,
            hasMore: skip + limit < total,
        },
    }
})