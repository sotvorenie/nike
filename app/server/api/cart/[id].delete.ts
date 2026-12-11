import {cartService} from "#server/services/cartService.ts";

import {idSchema} from "#server/schemas/idSchema.ts";

export default defineEventHandler(async (event) => {
    const { id: cartItemId } = await getValidatedRouterParams(event, idSchema.parse)
    const user = await getUser(event, true)

    await cartService.deleteItem(cartItemId, user.id)

    setResponseStatus(event, 204)
})