import {productException} from "#server/utils/httpExceptions.ts";

import { ProductService } from "#server/services/productService";

import {idSchema} from "#server/schemas/idSchema.ts";

export default defineEventHandler(async (event) => {
    const { id } = await getValidatedRouterParams(event, idSchema.parse)

    const product = await ProductService.getProduct(id)

    if (!product) throw productException

    return {
        data: product,
    }
})