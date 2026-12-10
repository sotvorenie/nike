import bcrypt from "bcryptjs";

import {userSelect} from "#server/selects/userSelect.ts";

export const AuthService = {
    async register(
        login: string,
        password: string,
        name: string,
    ) {
        const existingUser = await db.user.findUnique({
            where: {
                login,
            },
            select: {
                id: true,
            },
        })
        if (existingUser) throw registrationException()

        const hashedPassword = await bcrypt.hash(password, 10)

        return db.user.create({
            data: {
              login,
              password: hashedPassword,
              name: name.trim(),
            },
            select: userSelect,
        })
    },

    async logIn(
        login: string,
        password: string,
    ) {
        const user = await db.user.findUnique({
            where: {
                login,
            },
            select: {
              ...userSelect,
              password: true,
            },
        })
        if (!user) throw authException()

        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) throw authException()

        const {password: _, ...userWithoutPassword} = user

        return userWithoutPassword
    },

    async logOutForAll(
        id: number,
    ) {
        return db.user.update({
            where: {
              id,
            },
            data: {
              tokenVersion: {increment: 1},
            },
        })
    },
}