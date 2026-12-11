import {cartService} from "#server/services/cartService.ts";

import {idSchema} from "#server/schemas/idSchema.ts";

export default defineEventHandler(async (event) => {
    const { id: variantId } = await getValidatedRouterParams(event, idSchema.parse)
    const user = await getUser(event, true)

    return cartService.checkItem(variantId, user.id)
})