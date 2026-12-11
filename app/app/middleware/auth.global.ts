import useUserStore from "~/stores/useUserStore.ts";

export default defineNuxtRouteMiddleware((to, from) => {
    const userStore = useUserStore()

    const publicPages = ['/cart']
    const authRequired = publicPages.includes(to.path)

    if (authRequired && !userStore.isLogged) {
        return navigateTo('/')
    }
})