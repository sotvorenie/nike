import type { Prisma } from "#server/generated/prisma/client";

export const productPreviewSelect = {
    id: true,
    name: true,
    slug: true,
    price: true,
    images: {
        take: 1,
        select: {
            id: true,
            url: true,
            position: true,
        },
    },
    category: {
        select: {
            id: true,
            name: true,
        },
    },
} as Prisma.ProductSelect

export const productFullSelect = {
    id: true,
    name: true,
    slug: true,
    price: true,
    images: {
        select: {
            id: true,
            url: true,
            position: true,
        },
    },
    category: {
        select: {
            id: true,
            name: true,
        },
    },
    variants: {
        select: {
            id: true,
            size: true,
            count: true,
            isAvailable: true,
        },
    },
} as Prisma.ProductSelect