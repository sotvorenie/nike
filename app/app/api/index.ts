export const api = $fetch.create({
    baseURL: "/api",
})

export const isCanceledErr = (err: unknown): boolean => {
    return (
        typeof err === "object" &&
        err !== null &&
        "name" in err &&
        err.name === "AbortError"
    )
}