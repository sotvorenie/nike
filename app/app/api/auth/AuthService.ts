import {api} from "~/api";

export const AuthService = {
    register(
        payload: {
            login: string
            password: string
            name: string
            signal?: AbortSignal
        }
    ): Promise<User> {
        return api(`/auth/register`, {
            method: 'POST',
            body: {
              login: payload.login,
              password: payload.password,
              name: payload.name,
            },
            signal: payload.signal,
        })
    },

    logIn(
        payload: {
            login: string
            password: string
            signal?: AbortSignal
        }
    ): Promise<User> {
        return api(`/auth/login`, {
            method: 'POST',
            body: {
                login: payload.login,
                password: payload.password,
            },
            signal: payload.signal,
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

    logOutForAll(
        signal?: AbortSignal,
    ): Promise<void> {
        return api(`/auth/logout-for-all`, {
            method: 'POST',
            signal,
        })
    },
}