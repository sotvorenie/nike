import jwt from "jsonwebtoken";
import { db } from "#server/utils/db";
import {jwtException} from "#server/utils/httpExceptions.ts";

import { userSelect } from "#server/selects/userSelect";

interface Payload {
    sub?: string
    tokenVersion?: number
}

export const createJWTToken = (
    userId: number,
    tokenVersion: number,
) => {
    const config = useRuntimeConfig()
    const expiresIn = 60 * 60 * 24 * 7
    const payload = {
        sub: String(userId),
        tokenVersion,
    }
    return jwt.sign(payload, config.secretKey, { expiresIn })
}

export const getUser = async (
    event: any,
    required = true,
) => {
    const config = useRuntimeConfig(event)
    const authHeader = getHeader(event, "authorization")

    const deny = () => {
        throw jwtException
    }

    if (!authHeader?.startsWith("Bearer ")) {
        if (required) deny()
        return null
    }

    const token = authHeader.slice("Bearer ".length)
    let payload: Payload
    try {
        payload = jwt.verify(token, config.secretKey) as Payload
    } catch {
        if (required) deny()
        return null
    }

    const userId = Number(payload.sub)
    if (!Number.isInteger(userId) || userId <= 0) {
        if (required) deny()
        return null
    }

    const user = await db.user.findUnique({
        where: {
            id: userId,
        },
        select: userSelect,
    })

    if (!user || (payload.tokenVersion ?? 0) !== user.tokenVersion) {
        if (required) deny()
        return null
    }

    return user
}