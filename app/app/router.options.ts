import type { RouterScrollBehavior } from 'vue-router'
import { START_LOCATION } from 'vue-router'

export default {
    scrollBehavior: ((to, from, savedPosition) => {
        if (from === START_LOCATION) {
            return false
        }

        if (savedPosition) {
            return savedPosition
        }

        if (to.hash) {
            return {
                el: to.hash,
                behavior: 'smooth',
            }
        }

        return { top: 0 }
    }) satisfies RouterScrollBehavior,
}