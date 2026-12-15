import {getHasMore} from "#server/utils/getHasMore.ts";

import {ProductService} from "#server/services/productService.ts";

import {pageLimitSchema} from "#server/schemas/pageLimitSchema.ts";
import {filtersSchema} from "#server/schemas/filtersSchema.ts";

export default defineEventHandler(async (event) => {
    const { page, limit } = await getValidatedQuery(event, pageLimitSchema.parse)
    const filters = await getValidatedQuery(event, filtersSchema.parse)
    const user = await getUser(event, false)
    const userId = user?.id ?? null

    const { products, filtersData, total, skip } = await ProductService.getProducts(filters, page, limit, userId)

    return {
        data: {
            products,
            filters: filtersData,
        },
        meta: {
            page,
            limit,
            total,
            hasMore: getHasMore(skip, limit, total),
        },
    }
})