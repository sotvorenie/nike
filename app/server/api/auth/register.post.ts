import {AuthService} from "#server/services/authService.ts";

import {authBaseSchema} from "#server/schemas/authBaseSchema.ts";
import {nameSchema} from "#server/schemas/nameSchema.ts";

export default defineEventHandler(async (event) => {
    const {login, password, name} = await readValidatedBody(event, authBaseSchema.extend(nameSchema.shape).parse)

    const newUser = await AuthService.register(login, password, name)

    setAuthCookie(event, newUser)

    return newUser
})