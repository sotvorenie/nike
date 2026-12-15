import {Gender} from "#server/generated/prisma/enums.ts";

import type {SortBy} from '~~/shared/types/sort'

import {productFullSelect, productPreviewSelect} from "#server/selects/productSelect";

export const ProductService = {
    async getProducts(
        filters: {
            includeFilters: boolean,
            gender: Gender | undefined,
            category: string | undefined,
            productType: string | undefined,
            size: number | undefined,
            price: string | undefined,
            color: string | undefined,
            sortBy: SortBy | undefined,
        },
        page: number,
        limit: number,
        name?: string,
        currentUserId?: number | null,
    ) {
        const skip = getSkip(page, limit)

        let [minPrice, maxPrice]: Array<number | undefined> = [undefined, undefined]
        if (filters.price) {
            if (filters.price.endsWith('+')) {
                minPrice = parseInt(filters.price) ?? 0
                maxPrice = undefined
            } else {
                const [min, max] = filters.price.split('-').map(Number)
                minPrice = Number.isNaN(min) ? undefined : min
                maxPrice = Number.isNaN(max) ? undefined : max
            }
        }

        const where = {
            ...(filters.gender && {
                gender: filters.gender,
            }),
            ...(filters.category && {
                category: {
                    slug: filters.category,
                },
            }),
            ...(filters.productType && {
                productType: {
                    slug: filters.productType,
                },
            }),
            ...(filters.size && {
                variants: {
                    some: {
                        size: filters.size,
                    },
                },
            }),
            ...(minPrice !== undefined || maxPrice !== undefined
                ? {
                    price: {
                        ...(minPrice !== undefined && { gte: minPrice }),
                        ...(maxPrice !== undefined && { lte: maxPrice }),
                    },
                }
                : {}),
            ...(filters.color && {
                colors: {
                    some: {
                        slug: filters.color,
                    },
                },
            }),
            ...(name && {
                name: {
                    contains: name,
                    mode: 'insensitive' as const,
                }
            }),
        }

        const ORDER_BY: Record<SortBy, Prisma.ProductOrderByWithRelationInput> = {
            date: { createdAt: 'desc' },
            cheap: { price: 'asc' },
            expensive: { price: 'desc' },
            popularity: { like: { _count: 'desc' } },
        }
        const orderBy = filters.sortBy ? ORDER_BY[filters.sortBy] : undefined

        const [products, total] = await Promise.all([
            db.product.findMany({
                where,
                select: {
                    ...productPreviewSelect,
                    like: {
                        where: {
                            userId: currentUserId ?? -1,
                        },
                        select: {
                            id: true,
                        },
                    },
                },
                skip,
                take: limit,
                orderBy,
            }),
            db.product.count({where}),
        ])

        let filtersData = null
        if (filters.includeFilters) {
            const [categories, productTypes, colors, sizes, prices] = await Promise.all([
                db.category.findMany({
                    where: filters.category ? {
                        slug: filters.category,
                    } : undefined,
                    select: {
                        name: true,
                        slug: true,
                    },
                }),
                db.productType.findMany({
                    where: filters.category ? {
                        category: {
                            slug: filters.category,
                        },
                    } : undefined,
                    select: {
                        name: true,
                        slug: true,
                    },
                }),
                db.color.findMany({
                    where: filters.category ? {
                        products: {
                            some: {
                                category: {
                                    slug: filters.category,
                                },
                            },
                        },
                    } : undefined,
                    select: {
                        name: true,
                        slug: true,
                    },
                }),
                db.productVariant.findMany({
                    where: filters.category ? {
                        product: {
                            category: {
                                slug: filters.category,
                            },
                        },
                    } : undefined,
                    distinct: ['size'],
                    orderBy: {
                        size: 'asc',
                    },
                    select: {
                        size: true,
                    },
                }),
                db.product.aggregate({
                    where: filters.category ? {
                        category: {
                            slug: filters.category,
                        },
                    } : undefined,
                    _min: {
                        price: true,
                    },
                    _max: {
                        price: true,
                    },
                })
            ])

            filtersData = {
                genders: Object.values(Gender),
                categories,
                productTypes,
                colors,
                sizes: sizes.map((s: any) => s.size),
                price: {
                    min: prices._min.price,
                    max: prices._max.price,
                },
            }
        }

        const result = products.map(product => ({
            ...product,
            isLiked: !!product.like.length,
            like: undefined,
        }))

        return {
            products: result,
            filtersData,
            total,
            skip,
        }
    },

    async getProduct(
        slug: string,
        currentUserId?: number,
    ) {
        const product = await db.product.findUnique({
            where: {
                slug,
            },
            select: {
                ...productFullSelect,
                like: {
                    where: {
                        userId: currentUserId ?? -1,
                    },
                    select: {
                        id: true,
                    },
                },
            },
        })

        return product ? {
                ...product,
                isLiked: !!product.like.length,
                like: undefined,
            } : null
    },
}