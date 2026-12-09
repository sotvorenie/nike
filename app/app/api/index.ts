export const api = $fetch.create({
    baseURL: "/api",
    onRequest({ options }) {
        if (import.meta.server) {
            const headers = useRequestHeaders(['cookie'])
            options.headers = { ...options.headers, ...headers }
        }
    }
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
    if (typeof err === 'object' && err !== null && 'message' in err && typeof err.message === 'string') {
        return err.message
    }
    return fallback ?? 'Unknown error'
}