export interface CartItem {
    id: number
    quantity: number

    variant: {
       id: number
       size: number
       count: number
       isAvailable: boolean

        product: ProductPreview
    }
}

export interface CartProductVariant {
    id: number
    variantId: number
    size: number
    count: number
    isAvailable: boolean

    product: ProductPreview

    isChecked: boolean
    quantity: number
}

export interface CartHasItem {
    id: number
    quantity: number
}