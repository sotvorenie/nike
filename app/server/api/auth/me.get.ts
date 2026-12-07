export default defineEventHandler(async (event) => {
    const user = await getUser(event)

    setAuthCookie(event, user)

    return user
})