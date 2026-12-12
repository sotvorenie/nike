import {PaymentService} from "#server/services/paymentService.ts";

import {amountSchema} from "#server/schemas/amountSchema.ts";

export default defineEventHandler(async (event) => {
    const {amount} = await readValidatedBody(event, amountSchema.parse)
    const user = await getUser(event, true)

    return await PaymentService.create(amount, user.id)
})