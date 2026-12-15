import type {Gender} from "#server/generated/prisma/enums.ts";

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