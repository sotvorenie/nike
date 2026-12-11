import {cartService} from "#server/services/cartService.ts";

import {idSchema} from "#server/schemas/idSchema.ts";
import {quantitySchema} from "#server/schemas/quantitySchema.ts";

export default defineEventHandler(async (event) => {
    const { id: variantId } = await getValidatedRouterParams(event, idSchema.parse)
    const {quantity} = await readValidatedBody(event, quantitySchema.parse)
    const user = await getUser(event, true)

    return cartService.addItem(variantId, user.id, quantity)
})