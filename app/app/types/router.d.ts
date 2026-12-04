export {}

type HeaderMembersTheme = 'dark' | 'light'

declare module '#app' {
    interface PageMeta {
        headerMembersTheme?: HeaderMembersTheme
        pageName?: string
    }
}

declare module 'vue-router' {
    interface RouteMeta {
        headerMembersTheme?: HeaderMembersTheme
        pageName?: string
    }
}