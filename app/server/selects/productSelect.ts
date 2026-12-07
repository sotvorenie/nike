export const productSelect = {
    id: true,
    name: true,
    price: true,

    images: {
        select: {
            id: true,
            url: true,
        },
    },

    variants: {
        select: {
            id: true,
            size: true,
        },
    },

    section: {
        select: {
            id: true,
            name: true,
        },
    },
}