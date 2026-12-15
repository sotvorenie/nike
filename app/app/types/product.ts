import type {Filter} from "~/types/filter.ts";

export type ProductImagePosition = "CENTER" | "BOTTOM"

export interface ProductVariant {
    id: number
    size: string
    count: number
    isAvailable: boolean
}

export interface ProductPreview {
    id: number
    name: string
    slug: string
    price: number
    isLiked: boolean
    images: {
        id: number
        url: string
        position: ProductImagePosition
    }[]
    category: {
        id: number
        name: string
    }
}

export interface Product {
    id: number
    name: string
    slug: string
    about: string
    price: number
    isLiked: boolean
    images: {
        id: number
        url: string
        position: ProductImagePosition
    }[]
    category: {
        id: number
        name: string
    }
    variants: ProductVariant[]
}

export interface ProductsResponse {
    products: ProductPreview[]
    filters?: {
        categories: Filter[]
        productTypes: Filter[]
        colors: Filter[]
        sizes: number[]
        price: {
            min: number
            max: number
        }
    }
}