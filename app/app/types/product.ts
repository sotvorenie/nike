export type ProductImagePosition = "CENTER" | "BOTTOM"

export interface ProductPreview {
    id: number
    name: string
    price: number
    isLiked: boolean
    images: {
        id: number
        url: string
        position: ProductImagePosition
    }[]
    section: {
        id: number
        name: string
    }
}

export interface Product {
    id: number
    name: string
    about: string
    price: number
    isLiked: boolean
    images: {
        id: number
        url: string
        position: ProductImagePosition
    }[]
    section: {
        id: number
        name: string
    }
    variants: {
        id: number
        size: string
        count: number
        isAvailable: boolean
    }[]
}