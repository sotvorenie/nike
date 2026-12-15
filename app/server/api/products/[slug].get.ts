import {productException} from "#server/utils/httpExceptions.ts";

import { ProductService } from "#server/services/productService";

import {slugSchema} from "#server/schemas/slugSchema.ts";

export default defineEventHandler(async (event) => {
    const { slug } = await getValidatedRouterParams(event, slugSchema.parse)
    const user = await getUser(event, false)

    const product = await ProductService.getProduct(slug, user?.id)

    if (!product) throw productException()

    return product
})