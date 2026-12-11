export const PROTECTED_PAGES = ['/cart'] as const

export const isProtectedPage = (path: string): boolean =>
    (PROTECTED_PAGES as readonly string[]).includes(path)