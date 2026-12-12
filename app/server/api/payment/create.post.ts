import {amountSchema} from "#server/schemas/amountSchema.ts";

interface YooKassaResponse {
    confirmation: {
        confirmation_url: string
    }
}

export default defineEventHandler(async (event) => {
    const {amount} = await readValidatedBody(event, amountSchema.parse)

    const config = useRuntimeConfig()

    const basicAuth = Buffer.from(`${config.yookassa.shopId}:${config.yookassa.secretKey}`).toString('base64')

    try {
        const response = await $fetch<YooKassaResponse>('https://api.yookassa.ru/v3/payments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Idempotence-Key': crypto.randomUUID(),
                'Authorization': `Basic ${basicAuth}`,
            },
            body: {
                amount: { value: amount.toFixed(2), currency: 'RUB' },
                capture: true,
                confirmation: {
                    type: 'redirect',
                    return_url: 'http://localhost:3000/payment/success',
                },
                description: 'Тестовый заказ',
            },
        })

        return { url: response.confirmation.confirmation_url }
    } catch (error) {
        throw createError({ status: 500, message: 'Ошибка платежа' })
    }
})