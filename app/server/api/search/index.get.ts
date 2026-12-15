import {SearchService} from "#server/services/searchService.ts";

import {nameSchema} from "#server/schemas/nameSchema.ts";

export default defineEventHandler(async (event) => {
    const {name} = await getValidatedQuery(event, nameSchema.parse)

    const hints = await SearchService.getHints(name)

    return {
        data: hints,
    }
})