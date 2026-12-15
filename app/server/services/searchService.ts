
export const SearchService = {
    async getHints(
      name: string
    ) {
        return db.product.findMany({
            where: {
                name: {
                    contains: name,
                    mode: 'insensitive' as const,
                },
            },
            take: 5,
            select: {
                name: true,
            },
        })
    },
}