import {api} from "~/api";

export const ProductService = {
    getProducts(
        payload: {
            page?: number,
            limit?: number,
            signal?: AbortSignal,
        } = {}
    ): Promise<PaginatedResponse<ProductPreview>> {
        const { page = 1, limit = 21, signal } = payload

        return api('/products', {
            query: {
                page,
                limit,
            },
            signal,
        })
    },

    getProduct(
        payload: {
            id: number,
            signal?: AbortSignal,
        }
    ): Promise<Product> {
        const { id, signal } = payload

        return api(`/products/${id}`, {
            signal,
        })
    }
}