import { z } from 'zod';

export const quantitySchema = z.object({
    quantity: z.number().default(1),
})