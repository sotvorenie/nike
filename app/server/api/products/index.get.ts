import {getHasMore} from "#server/utils/getHasMore.ts";

import {ProductService} from "#server/services/productService.ts";

import {pageLimitSchema} from "#server/schemas/pageLimitSchema.ts";

export default defineEventHandler(async (event) => {
    const { page, limit } = await getValidatedQuery(event, pageLimitSchema.parse)
    const user = await getUser(event, false)
    const userId = user?.id ?? null

    const { products, total, skip } = await ProductService.getProducts(page, limit, userId)

    return {
        data: products,
        meta: {
            page,
            limit,
            total,
            hasMore: getHasMore(skip, limit, total),
        },
    }
})