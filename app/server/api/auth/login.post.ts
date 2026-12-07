import {AuthService} from "#server/services/authService.ts";

import {authBaseSchema} from "#server/schemas/authBaseSchema.ts";

export default defineEventHandler(async (event) => {
    const {login, password} = await readValidatedBody(event, authBaseSchema.parse)

    const user = await AuthService.logIn(login, password)

    setAuthCookie(event, user)

    return user
})