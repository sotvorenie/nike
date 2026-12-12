import type {PaymentStatus} from "#shared/types/payment.ts";

import {api} from "~/api";

export const PaymentService = {
    createPayment(
        payload: {
            amount: number,
            signal?: AbortSignal,
        }
    ): Promise<{url: string}> {
        const { amount, signal } = payload

        return api(`/payment/create`, {
            method: 'POST',
            body: {
                amount,
            },
            signal,
        })
    },
    checkPayment(
        payload: {
            paymentId: number,
            signal?: AbortSignal,
        }
    ): Promise<PaymentStatus> {
        const { paymentId, signal } = payload

        return api(`/payment/check/${paymentId}`, {signal})
    },
}