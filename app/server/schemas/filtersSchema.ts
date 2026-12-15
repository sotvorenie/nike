import { z } from 'zod';

import {Gender} from "#server/generated/prisma/enums.ts";

import {toNum} from "#server/utils/toNum.ts";

import {sortData} from "~/constants/sort.ts";

export const filtersSchema = z.object({
    page: z.string().optional().default('1').transform(Number),
    limit: z.string().optional().default('21').transform(Number),
    include_filters: z
        .string()
        .optional()
        .default('false')
        .transform((v) => v === 'true' || v === '1'),
    gender: z.enum(Object.values(Gender) as [Gender, ...Gender[]]).optional(),
    category: z.string().optional(),
    product_type: z.string().optional(),
    size: z.string().optional().transform(toNum),
    price: z.string().optional(),
    color: z.string().optional(),
    sort_by: z.enum(sortData.map(o => o.value)).optional(),
}).transform((q) => ({
    includeFilters: q.include_filters,
    gender: q.gender,
    category: q.category,
    productType: q.product_type,
    size: q.size,
    price: q.price,
    color: q.color,
    page: q.page,
    limit: q.limit,
    sortBy: q.sort_by,
}))