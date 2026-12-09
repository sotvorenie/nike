import useUserStore from "~/stores/useUserStore";

export default defineNuxtPlugin(async (nuxtApp) => {
    const userStore = useUserStore(nuxtApp.$pinia)
    await userStore.getMe()
})