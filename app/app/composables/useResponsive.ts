export const useResponsive = () => {
    const isMobile = useMediaQuery('(max-width: 767px)', {
        ssrWidth: 375,
    })

    const isTablet = useMediaQuery('(max-width: 1023px)', {
        ssrWidth: 375,
    })

    const isDesktop = useMediaQuery('(min-width: 1280px)', {
        ssrWidth: 375,
    })

    return {
        isMobile,
        isTablet,
        isDesktop,
    }
}