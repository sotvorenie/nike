import {api} from "~/api";

export const SearchService = {
    getHints(
       payload: {
           name: string
           signal?: AbortSignal
       }
    ): Promise<ListResponse<{name: string}>> {
        const { name, signal } = payload

        return api('/search', {
            query: {
                name,
            },
            signal,
        })
    },
}