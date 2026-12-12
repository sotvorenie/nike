import {api} from "~/api";

export const FavoritesService = {
    like(
        payload: {
            id: number,
            signal?: AbortSignal,
        }
    ): Promise<void> {
        const { id, signal } = payload

        return api(`/favorites/${id}`, {
            method: 'POST',
            signal,
        })
    },

    dislike(
        payload: {
            id: number,
            signal?: AbortSignal,
        }
    ): Promise<void> {
        const { id, signal } = payload

        return api(`/favorites/${id}`, {
            method: 'DELETE',
            signal,
        })
    },

    getItems(
        payload: {
            page?: number,
            limit?: number,
            signal?: AbortSignal,
        } = {}
    ): Promise<PaginatedResponse<ProductPreview>> {
        const { page = 1, limit = 21, signal } = payload

        return api(`/favorites`, {
            query: {
                page,
                limit,
            },
            signal,
        })
    },
}