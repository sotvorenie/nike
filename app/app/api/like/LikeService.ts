import {api} from "~/api";

export const LikeService = {
    like(
        id: number,
        signal?: AbortSignal,
    ): Promise<void> {
        return api(`/like/${id}`, {
            method: 'POST',
            signal,
        })
    },

    dislike(
        id: number,
        signal?: AbortSignal,
    ): Promise<void> {
        return api(`/dislike/${id}`, {
            method: 'DELETE',
            signal,
        })
    }
}