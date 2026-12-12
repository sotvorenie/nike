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
        const { login, password, name, signal } = payload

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
        payload: {
            login: string
            password: string
            signal?: AbortSignal
        }
    ): Promise<User> {
        const { login, password, signal } = payload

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

    logOutForAll(
        signal?: AbortSignal,
    ): Promise<void> {
        return api(`/auth/logout-for-all`, {
            method: 'POST',
            signal,
        })
    },
}