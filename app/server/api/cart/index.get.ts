import {cartService} from "#server/services/cartService.ts";

export default defineEventHandler(async (event) => {
    const user = await getUser(event, true)

    const results = await cartService.getItems(user.id)

    console.log(results)

    return {
        data: results,
    }
})