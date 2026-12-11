import { z } from 'zod';

export const quantitySchema = z.object({
    quantity: z.string().default('1').transform(Number),
})