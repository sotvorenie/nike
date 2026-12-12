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
        const { variantId, signal } = payload

        return api(`/cart/check/${variantId}`, {signal})
    },

    addItem(
        payload: {
            variantId: number,
            quantity: number,
            signal?: AbortSignal,
        }
    ): Promise<CartHasItem> {
        const { variantId, quantity, signal } = payload

        return api(`/cart/${variantId}`, {
            method: 'POST',
            body: {
                quantity,
            },
            signal,
        })
    },

    updateItem(
        payload: {
            cartItemId: number,
            quantity: number,
            signal?: AbortSignal,
        }
    ): Promise<void> {
        const { cartItemId, quantity, signal } = payload

        return api(`/cart/${cartItemId}`, {
            method: 'PATCH',
            body: {
                quantity,
            },
            signal,
        })
    },

    deleteItem(
        payload: {
            cartItemId: number,
            signal?: AbortSignal,
        }
    ): Promise<void> {
        const { cartItemId, signal } = payload

        return api(`/cart/${cartItemId}`, {
            method: 'DELETE',
            signal,
        })
    },
}