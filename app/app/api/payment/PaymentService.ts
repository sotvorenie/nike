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
}