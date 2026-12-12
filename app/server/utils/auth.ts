import type {H3Event} from "h3";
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

export function getUser(event: H3Event): Promise<User | null>
export function getUser(event: H3Event, required: true): Promise<User>
export function getUser(event: H3Event, required: false): Promise<User | null>

export async function getUser(
    event: any,
    required = false,
) {
    const config = useRuntimeConfig(event)
    let token = getCookie(event, 'token')

    const deny = () => {
        deleteCookie(event, 'token', { path: '/' })
        throw jwtException()
    }

    if (!token) {
        const authHeader = getHeader(event, "authorization")
        if (authHeader?.startsWith("Bearer ")) {
            token = authHeader.slice("Bearer ".length)
        }
    }

    if (!token) {
        if (required) deny()
        return null
    }

    let payload: Payload
    try {
        payload = jwt.verify(token, config.secretKey) as Payload
    } catch {
        deleteCookie(event, 'token', { path: '/' })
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