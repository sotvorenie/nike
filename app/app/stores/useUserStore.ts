import {AuthService} from "~/api/auth/AuthService.ts";

const useUserStore = defineStore("userStore", () => {
    const user = ref<User>({
        id: -1,
        name: '',
        login: '',
        tokenVersion: 0,
    })

    const isLogged = ref<boolean>(false)

    const clear = () => {
        user.value = {
            id: -1,
            name: '',
            login: '',
            tokenVersion: 0,
        }
        isLogged.value = false
    }

    const getMe = async () => {
        if (isLogged.value) return

        try {
            user.value = await AuthService.me()
            isLogged.value = true
        } catch {
            clear()
        }
    }

    return {
        user,
        isLogged,

        clear,
        getMe,
    }
})

export default useUserStore;