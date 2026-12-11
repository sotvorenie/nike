import {isProtectedPage} from "~/constants/routes.ts";

import useUserStore from "~/stores/useUserStore.ts"

export default defineNuxtPlugin(() => {
    const userStore = useUserStore()
    const route = useRoute()

    watch(
        () => userStore.isLogged,
        (val) => {
            if (!val) {
                if (isProtectedPage(route.path)) {
                    navigateTo('/')
                }
            }
        }
    )
})