import {cartService} from "#server/services/cartService.ts";

export default defineEventHandler(async (event) => {
    const user = await getUser(event, true)

    return cartService.getItems(user.id);
})