import {LikeService} from "#server/services/likeService.ts";

import {idSchema} from "#server/schemas/idSchema.ts";

export default defineEventHandler(async (event) => {
    const {id} = await getValidatedRouterParams(event, idSchema.parse)
    const {id: userId} = await getUser(event)

    await LikeService.dislike(id, userId)

    setResponseStatus(event, 204)
})