import {FavoritesService} from "#server/services/favoritesService.ts";

import {idSchema} from "#server/schemas/idSchema.ts";

export default defineEventHandler(async (event) => {
    const {id: productId} = await getValidatedRouterParams(event, idSchema.parse)
    const {id: userId} = await getUser(event, true)

    await FavoritesService.dislike(productId, userId)

    setResponseStatus(event, 204)
})