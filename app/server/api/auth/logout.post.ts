export default defineEventHandler(async (event) => {
    deleteCookie(event, 'token', {
        path: '/',
    })

    setResponseStatus(event, 204)
})