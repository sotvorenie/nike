export interface Banner {
    id: number
    imageSrc: string
    altImageText: string
    title: string
    secondTitle: string
    about: string
    btn: {
        label: string
        href: string
    }
    badge: {
        text: string
        bgColor: string
    }
}