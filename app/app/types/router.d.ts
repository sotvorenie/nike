export {}

type HeaderMembersTheme = 'dark' | 'light'

declare module '#app' {
    interface PageMeta {
        headerMembersTheme?: HeaderMembersTheme
    }
}

declare module 'vue-router' {
    interface RouteMeta {
        headerMembersTheme?: HeaderMembersTheme
        pageName?: string
    }
}