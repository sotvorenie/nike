import type { RouterConfig } from '@nuxt/schema'
import { START_LOCATION } from 'vue-router'

export default <RouterConfig>{
    scrollBehavior(to, from, savedPosition) {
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
    }
}