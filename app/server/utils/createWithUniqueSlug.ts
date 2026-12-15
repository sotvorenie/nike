import { transliterate } from 'transliteration';
import { Prisma } from '#server/generated/prisma';

type Delegate<T> = {
    create: (args: { data: any }) => Promise<T>
}

export const createWithUniqueSlug = async <T>(
    delegate: Delegate<T>,
    name: string,
    data: Record<string, any>,
    maxAttempts = 10,
): Promise<T> => {
    const toBaseSlug = (name: string): string => {
        return transliterate(name)
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '')
            .slice(0, 60)
    }

    const base = toBaseSlug(name)
    let attempt = 0

    while (attempt < maxAttempts) {
        const slug = attempt === 0 ? base : `${base}-${attempt + 1}`

        try {
            return await delegate.create({ data: { ...data, slug } })
        } catch (e) {
            if (
                e instanceof Prisma.PrismaClientKnownRequestError &&
                e.code === 'P2002'
            ) {
                attempt++
                continue
            }
            throw e
        }
    }

    const random = Math.random().toString(36).slice(2, 8)
    return delegate.create({ data: { ...data, slug: `${base}-${random}` } })
}