import {api} from "~/api";

export const AuthService = {
    register(
        login: string,
        password: string,
        name: string,
        signal?: AbortSignal,
    ): Promise<User> {
        return api(`/auth/register`, {
            method: 'POST',
            body: {
              login,
              password,
              name,
            },
            signal,
        })
    },

    logIn(
        login: string,
        password: string,
        signal?: AbortSignal,
    ): Promise<User> {
        return api(`/auth/login`, {
            method: 'POST',
            body: {
                login,
                password,
            },
            signal,
        })
    },

    me(): Promise<User> {
        return api(`/auth/me`)
    },

    logOut(
        signal?: AbortSignal,
    ): Promise<void> {
        return api(`/auth/logout`, {
            method: 'POST',
            signal,
        })
    },
}