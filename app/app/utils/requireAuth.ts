import useUserStore from "~/stores/useUserStore.ts";
import useAuthModalStore from "~/stores/useAuthModalStore.ts";

export const requireAuth = (action: () => void) => {
    const userStore = useUserStore();
    const authModalStore = useAuthModalStore();

    userStore.isLogged ? action() : authModalStore.open()
}