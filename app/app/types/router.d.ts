export {}

declare module '#app' {
    interface PageMeta {
        headerMembersTheme?: 'dark' | 'light'
    }
}

declare module 'vue-router' {
    interface RouteMeta {
        headerMembersTheme?: 'dark' | 'light'
    }
}