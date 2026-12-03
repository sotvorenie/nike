export interface ProductPreview {
    id: number
    detailHref: string
    name: string
    section: {
        id: number
        name: string
    }
    price: number
    previewSrc: string
    previewPosition: 'center' | 'bottom'
    isLiked: boolean
}