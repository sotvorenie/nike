import type {PaymentStatus} from "#shared/types/payment.ts";

export interface PaymentResponse {
    id: string
    confirmation: {
        confirmation_url: string
    }
}

export interface Payment {
    id: string
    status: PaymentStatus
    paid: boolean
}