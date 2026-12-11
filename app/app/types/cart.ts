export interface CartItem {
    id: number
    quantity: number

    variant: {
       id: number
       size: number
       isAvailable: boolean

        product: ProductPreview[]
    }[]
}

export type CartProduct = ProductPreview & {isChecked: boolean, quantity: number}