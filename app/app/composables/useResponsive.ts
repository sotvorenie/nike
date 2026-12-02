export const useResponsive = () => {
    const isMobile = useMediaQuery('(max-width: 767px)', {
        ssrWidth: 1920,
    })

    const isTablet = useMediaQuery('(max-width: 1023px)', {
        ssrWidth: 1920,
    })

    const isDesktop = useMediaQuery('(min-width: 1280px)', {
        ssrWidth: 1920,
    })

    return {
        isMobile,
        isTablet,
        isDesktop,
    }
}