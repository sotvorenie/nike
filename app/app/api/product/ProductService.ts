import {api} from "~/api";

export const ProductService = {
    getProducts(
        page: number = 1,
        limit: number = 21,
        signal?: AbortSignal,
    ): Promise<PaginatedResponse<ProductPreview>> {
        return api('/products', {
            query: {
                page,
                limit,
            },
            signal,
        })
    },

    getProduct(
        id: number,
        signal?: AbortSignal,
    ): Promise<Product> {
        return api(`/products/${id}`, {
            signal,
        })
    }
}