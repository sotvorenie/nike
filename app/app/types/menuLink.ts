export interface MenuLink {
    id: number
    label: string
    href: string
}

export interface MenuLinkWithIcon {
    id: number
    icon: Component
    href: string
}

export interface MenuLinkFull extends MenuLinkWithIcon {
    label: string
}