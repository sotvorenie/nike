import {isProtectedPage} from "~/constants/routes.ts";

import useUserStore from "~/stores/useUserStore.ts";

export default defineNuxtRouteMiddleware((to, from) => {
    const userStore = useUserStore()

    const authRequired = isProtectedPage(to.path)

    if (authRequired && !userStore.isLogged) {
        return navigateTo('/')
    }
})