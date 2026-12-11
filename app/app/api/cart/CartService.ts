import type {CartHasItem, CartItem} from "~/types/cart.ts";

import {api} from "~/api";

export const CartService = {
    getItems(
        signal?: AbortSignal,
    ): Promise<ListResponse<CartItem>> {
        return api(`/cart`, {signal})
    },

    checkItem(
        payload: {
            variantId: number,
            signal?: AbortSignal,
        }
    ): Promise<CartHasItem> {
        return api(`/cart/check/${payload.variantId}`, {signal: payload.signal})
    },

    addItem(
        payload: {
            variantId: number,
            quantity: number,
            signal?: AbortSignal,
        }
    ): Promise<CartHasItem> {
        return api(`/cart/${payload.variantId}`, {
            method: 'POST',
            body: {
                quantity: payload.quantity,
            },
            signal: payload.signal,
        })
    },

    updateItem(
        payload: {
            cartItemId: number,
            quantity: number,
            signal?: AbortSignal,
        }
    ): Promise<void> {
        return api(`/cart/${payload.cartItemId}`, {
            method: 'PATCH',
            body: {
                quantity: payload.quantity,
            },
            signal: payload.signal,
        })
    },

    deleteItem(
        payload: {
            cartItemId: number,
            signal?: AbortSignal,
        }
    ): Promise<void> {
        return api(`/cart/${payload.cartItemId}`, {
            method: 'DELETE',
            signal: payload.signal,
        })
    },
}