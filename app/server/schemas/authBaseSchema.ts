import {z} from "zod";

export const authBaseSchema = z.object({
    login: z.string(),
    password: z.string(),
})