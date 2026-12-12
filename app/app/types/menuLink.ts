export interface MenuLink {
    id: number
    label: string
    href: string
}

export interface MenuLinkWithIcon {
    id: number
    icon: Component
    href: string
    isAuthRequired: boolean
    title?: string
}

export interface MenuLinkFull extends MenuLinkWithIcon {
    label: string
}