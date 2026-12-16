import {getHasMore} from "#server/utils/getHasMore.ts";

import {ProductService} from "#server/services/productService.ts";

import {pageLimitSchema} from "#server/schemas/pageLimitSchema.ts";
import {filtersSchema} from "#server/schemas/filtersSchema.ts";
import {nameOptionalSchema} from "#server/schemas/nameSchema.ts";

export default defineEventHandler(async (event) => {
    const querySchema = pageLimitSchema
        .extend(nameOptionalSchema.shape)
        .extend(filtersSchema.shape)
    const query = await getValidatedQuery(event, querySchema.parse)
    const {
        page, limit, name,
        include_filters, gender, category, product_type, size, price, color, sort_by,
    } = query
    const user = await getUser(event, false)
    const userId = user?.id ?? null

    const filters = {
        includeFilters: include_filters,
        gender,
        category,
        productType: product_type,
        size,
        price,
        color,
        sortBy: sort_by,
    }

    const { products, filtersData, total, skip } = await ProductService.getProducts(filters, page, limit, name, userId)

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