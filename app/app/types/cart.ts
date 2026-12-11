export interface CartItem {
    id: number
    quantity: number

    variant: {
       id: number
       size: number
       isAvailable: boolean

        product: ProductPreview
    }
}

export interface CartProductVariant {
    id: number
    size: number
    isAvailable: boolean

    product: ProductPreview

    isChecked: boolean
    quantity: number
}