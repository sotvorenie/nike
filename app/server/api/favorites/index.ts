import {FavoritesService} from "#server/services/favoritesService.ts";

import {pageLimitSchema} from "#server/schemas/pageLimitSchema.ts";

export default defineEventHandler(async (event) => {
    const { page, limit } = await getValidatedQuery(event, pageLimitSchema.parse)
    const user = await getUser(event, true)

    const {data, total, hasMore} = await FavoritesService.getItems(user.id)

    return {
        data,
        meta: {
            total,
            page,
            limit,
            hasMore,
        },
    }
})