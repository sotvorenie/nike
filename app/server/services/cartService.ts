import {cartItemException, variantException} from "#server/utils/httpExceptions.ts";

import {productPreviewSelect} from "#server/selects/productSelect.ts";

export const cartService = {
    async getItems(
        userId: number,
    ) {
         return db.cartItem.findMany({
            where: {
                userId,
            },
            orderBy: {
                date: 'desc',
            },
            select: {
                id: true,
                quantity: true,

                variant: {
                    select: {
                        id: true,
                        size: true,
                        count: true,
                        isAvailable: true,

                        product: {
                            select: productPreviewSelect,
                        },
                    },
                },
            },
        })
    },

    async checkItem(
        variantId: number,
        userId: number,
    ) {
        return db.cartItem.findUnique({
            where: {
                userId_variantId: {
                    variantId,
                    userId: userId ?? -1,
                },
            },
            select: {
                id: true,
                quantity: true,
            }
        })
    },

    async addItem(
       variantId: number,
       userId: number,
       quantity: number,
    ) {
        const variant = await db.productVariant.findUnique({
            where: {
              id: variantId,
            },
            select: {
                isAvailable: true,
            },
        })
        if (!variant || !variant.isAvailable) {
            throw variantException()
        }

        return db.cartItem.upsert({
            where: {
              userId_variantId: {
                  userId,
                  variantId,
              },
            },
            create: {
              userId,
              variantId,
              quantity,
            },
            update: {
                quantity: {increment: quantity},
            },
            select: {
                id: true,
                quantity: true,
            },
        })
    },

    async updateItem(
        cartItemId: number,
        userId: number,
        quantity: number,
    ) {
        const result = await db.cartItem.updateMany({
            where: {
              id: cartItemId,
              userId,
            },
            data: {
                quantity,
            },
        })

        if (result.count === 0) {
            throw cartItemException()
        }
    },

    async deleteItem(
        cartItemId: number,
        userId: number,
    ) {
        const result = await db.cartItem.deleteMany({
            where: {
                id: cartItemId,
                userId,
            },
        })

        if (result.count === 0) {
            throw cartItemException()
        }
    },
}