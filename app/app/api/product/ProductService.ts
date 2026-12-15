import type {Gender} from "#server/generated/prisma/enums.ts";

import type {PaginatedMultiResponse} from "~/types/response.ts";
import type {ProductsResponse} from "~/types/product.ts";

import {api} from "~/api";

export const ProductService = {
    getProducts(
        payload: {
            page?: number,
            limit?: number,
            filters?: {
                includeFilters?: boolean,
                gender?: Gender,
                category?: string,
                productType?: string
                size?: number,
                price?: string,
                color?: string,
                sortBy?: string,
            },
            name?: string,
            signal?: AbortSignal,
        } = {}
    ): Promise<PaginatedMultiResponse<ProductsResponse>> {
        const { page = 1, limit = 21, name, signal } = payload
        const filters = payload.filters

        return api('/products', {
            query: {
                page,
                limit,
                include_filters: filters?.includeFilters,
                gender: filters?.gender,
                category: filters?.category,
                product_type: filters?.productType,
                size: filters?.size,
                price: filters?.price,
                color: filters?.color,
                sort_by: filters?.sortBy,
                name,
            },
            signal,
        })
    },

    getProduct(
        payload: {
            slug: string,
            signal?: AbortSignal,
        }
    ): Promise<Product> {
        const { slug, signal } = payload

        return api(`/products/${slug}`, {
            signal,
        })
    }
}