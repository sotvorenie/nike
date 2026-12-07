import type {H3Event} from "h3";

export const setAuthCookie = (
    event: H3Event,
    user: User,
) => {
    const token = createJWTToken(user.id, user.tokenVersion)
    setCookie(event, 'token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
    })
}