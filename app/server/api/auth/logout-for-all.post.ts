import {AuthService} from "#server/services/authService.ts";

export default defineEventHandler(async (event) => {
    const user = await getUser(event, true)

    await AuthService.logOutForAll(user.id)

    deleteCookie(event, 'token', {
        path: '/',
    })

    setResponseStatus(event, 204)
})