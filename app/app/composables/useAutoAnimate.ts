export const useAutoAnimate = (listRef: MaybeRef<HTMLElement | null>) => {
    onMounted(async () => {
        const el = unref(listRef)
        if (!el) return

        const { default: autoAnimate } = await import('@formkit/auto-animate')
        autoAnimate(el)
    })
}