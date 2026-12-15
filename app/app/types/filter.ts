import type {Gender} from "#server/generated/prisma/enums.ts";

import type {SortBy} from "#shared/types/sort.ts";

export interface Filter {
    name: string
    slug: string
}

export interface Filters {
    genders: Gender[]
    categories: Filter[]
    productTypes: Filter[]
    colors: Filter[]
    sizes: number[]
    price: {
        min: number
        max: number
    }
}

export interface ActiveFilters {
    gender?: Gender
    category?: string
    productType?: string
    color?: string
    size?: string
    price?: [number, number]
    sortBy?: SortBy
}