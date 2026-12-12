import {PaymentService} from "#server/services/paymentService.ts";

import {idSchema} from "#server/schemas/idSchema.ts";

export default defineEventHandler(async (event) => {
    const {id: paymentId} = await getValidatedRouterParams(event, idSchema.parse)
    const user = await getUser(event, true)

    return await PaymentService.check(paymentId, user.id)
})