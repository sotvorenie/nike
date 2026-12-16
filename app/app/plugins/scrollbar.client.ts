export default defineNuxtPlugin(() => {
    const setScrollbarWidth = () => {
        const width = window.innerWidth - document.documentElement.clientWidth

        document.documentElement.style.setProperty('--scrollbar-compensate', `${width}px`)
    }

    setScrollbarWidth()

    window.addEventListener('resize', setScrollbarWidth)
})