import useUserStore from "~/stores/useUserStore.ts";

export const api = $fetch.create({
    baseURL: "/api",

    onRequest({ options }) {
        if (import.meta.server) {
            const headers = useRequestHeaders(['cookie'])
            options.headers = { ...options.headers, ...headers }
        }
    },

    async onResponseError({response}) {
        if (response.status === 401 && response._data?.code === 'JWT_INVALID') {
            const nuxtApp = useNuxtApp()
            nuxtApp.runWithContext(() => {
                useUserStore().clear()
            })
        }
    },
})

export const isCanceledErr = (err: unknown): boolean => {
    return (
        typeof err === "object" &&
        err !== null &&
        "name" in err &&
        err.name === "AbortError"
    )
}

export const getErrMessage = (
    err: unknown,
    fallback?: string,
) => {
    if (
        typeof err === 'object'
        && err !== null
        && 'data' in err
        && typeof err.data === 'object'
        && err.data !== null
        && 'message' in err.data
        && typeof err.data.message === 'string'
    ) {
        return err.data.message
    }
    return fallback ?? 'Unknown error'
}