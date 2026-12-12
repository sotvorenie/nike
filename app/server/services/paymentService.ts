import {OrderStatus} from "#server/generated/prisma/enums.ts";

import {Payment, PaymentResponse} from "#server/types/payment.ts";

import {checkPaymentException, createPaymentException} from "#server/utils/httpExceptions.ts";

const createBasicAuth = () => {
    const config = useRuntimeConfig()

    return Buffer.from(`${config.yookassa.shopId}:${config.yookassa.secretKey}`).toString('base64')
}

export const PaymentService = {
    async create(
        amount: number,
        userId: number,
    ) {
        const {id: orderId} = await db.order.create({
            data: {
              userId,
                amount,
                status: OrderStatus.PENDING,
            },
            select: {
                id: true,
            },
        })

        try {
            const response = await $fetch<PaymentResponse>('https://api.yookassa.ru/v3/payments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Idempotence-Key': String(orderId),
                    'Authorization': `Basic ${createBasicAuth()}`,
                },
                body: {
                    amount: { value: amount.toFixed(2), currency: 'RUB' },
                    capture: true,
                    confirmation: {
                        type: 'redirect',
                        return_url: `http://localhost:3000/payment/success?orderId=${orderId}`
                    },
                    description: 'Тестовый заказ',
                    metadata: {
                        orderId: String(orderId),
                    },
                },
            })

            await db.order.update({
                where: {
                    id: orderId,
                },
                data: {
                    paymentId: response.id,
                },
            })

            return { url: response.confirmation.confirmation_url }
        } catch {
            await db.order.delete({
                where: {
                    id: orderId,
                },
            })
            throw createPaymentException()
        }
    },

    async check(
        orderId: number,
        userId: number,
    ) {
        const order = await db.order.findUnique({
            where: {
                id: orderId,
                userId,
            },
            select: {
                paymentId: true,
                status: true,
            },
        })
        if (!order?.paymentId) throw checkPaymentException()

        try {
            const payment = await $fetch<Payment>(`https://api.yookassa.ru/v3/payments/${order.paymentId}`, {
                headers: {
                    'Authorization': `Basic ${createBasicAuth()}`,
                },
            })

            if (payment.status === 'succeeded' && order.status !== OrderStatus.PAID) {
                await db.order.update({
                    where: {
                        id: orderId,
                    },
                    data: {
                      status: OrderStatus.PAID,
                    },
                })
            } else if (payment.status === 'canceled' && order.status === OrderStatus.PENDING) {
                await db.order.delete({
                    where: {
                      id: orderId,
                    },
                })
            }

            return payment.status
        } catch {
            throw checkPaymentException()
        }
    },
}